/**
 * reports.service.ts — Reports generation & history API service.
 *
 * Generate endpoints (POST):
 *   /data-house/reports/trips/{pdf|excel}
 *   /data-house/reports/overspeeding/{pdf|excel}
 *   /data-house/reports/fuel/{pdf|excel}
 *   /data-house/reports/geozone/{pdf|excel}
 *   /data-house/reports/night-driving/{pdf|excel}
 *   /data-house/reports/state/{pdf|excel}          (with report_state field)
 *
 * Listing endpoints (GET):
 *   /data-stream/reports/{owner}/trips
 *   /data-stream/reports/{owner}/{type}/list
 *   /data-stream/reports/{owner}/state/list
 *
 * Status:  GET  /data-stream/reports/{request_uid}/status
 * CDN:     GET  /reports-cdn/{filename}
 */

import { post, get, del } from "../client";
import { ENDPOINTS } from "../endpoints";
import type { ApiResponse, RequestOptions } from "../types";
import { ApiError } from "../types";
import { isDriverReport, isFuelReport } from "../types/reports.types";
import type { DriverReportType } from "../types/reports.types";
import type {
  ReportType,
  ReportFormat,
  GenerateReportRequest,
  GenerateReportResponse,
  PreviousReport,
  ReportParams,
  ReportStatus,
  AvailableReportType,
} from "../types";
import { isStateReport } from "../types";

// ── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Maps our ReportType to the URL segment the backend expects.
 * State-based types (IDILING, PARKING) all go to /state/.
 */
function reportEndpointSegment(type: ReportType): string {
  if (isStateReport(type)) return "state";
  if (type === "night_driving") return "night-driving";
  return type; // trips, overspeeding, fuel, geozone
}

/**
 * Convert a JS Date to DD-MM-YYYY string for the backend.
 */
export function formatDateForApi(date: Date): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

// ── History ────────────────────────────────────────────────────────────────

/** What a report was made with — kept with its history row so Re-download
 *  repeats exactly that report (vehicles, dates, speed limit, drivers,
 *  Summary columns), not a guess. */
export function reportParamsOf(format: ReportFormat, payload: GenerateReportRequest): ReportParams {
  const params: ReportParams = {
    format,
    start_date: payload.start_date,
    end_date: payload.end_date,
    report_devices: payload.report_devices ?? [],
  };
  if (payload.report_state) params.report_state = payload.report_state;
  if (payload.speed_limit != null) params.speed_limit = payload.speed_limit;
  if (payload.report_drivers) params.report_drivers = payload.report_drivers;
  if (payload.summary_config) params.summary_config = payload.summary_config;
  return params;
}

/** Add the report to Previous Reports, with its settings. Never blocks the
 *  download that already happened; a re-download passes log=false so it
 *  doesn't add a second row for the same report. */
async function logDownload(
  type: string,
  format: ReportFormat,
  logFormat: string,
  payload: GenerateReportRequest,
  log: boolean,
): Promise<void> {
  if (!log) return;
  try {
    await post(ENDPOINTS.REPORTS.LOG_DOWNLOAD, {
      data: {
        report_caller: payload.origin_user,
        report_type: type,
        format: logFormat,
        params: reportParamsOf(format, payload),
      },
    });
  } catch (logErr) {
    console.warn("[Reports] Failed to log report download (non-blocking):", logErr);
  }
}

// ── Generate report ─────────────────────────────────────────────────────────

/**
 * Fetch trip data from the lightweight endpoint in data_stream blueprint,
 * then generate PDF or Excel client-side.
 *
 * Falls back to the legacy /data-house/ endpoint if the new one isn't
 * available, but that endpoint requires server-side deps (WeasyPrint etc.)
 * that may not be installed on all deployments.
 */
export async function generateReport(
  type: ReportType,
  format: ReportFormat,
  payload: GenerateReportRequest,
  opts?: RequestOptions,
  /** false for a re-download: the report is already in Previous Reports. */
  log = true,
): Promise<ApiResponse<GenerateReportResponse>> {
  // ── FuelMath reports: their own route and generator ─────────────────────
  if (isFuelReport(type)) return generateFuelReport(type, format, payload, opts, log);
  // ── Driver reports: chosen by driver, their own route and generator ─────
  if (isDriverReport(type)) return generateDriverReport(type, format, payload, opts, log);

  // ── Client-side report types ─────────────────────────────────────────────
  // These fetch data from lightweight JSON endpoints, then generate PDF/Excel
  // in the browser — no server-side WeasyPrint / GTK3 dependencies needed.

  // ── Summary format — multi-sheet Excel with customizable columns ────────
  if (format === "summary") {
    const reportGen = await import("../../utils/reportGenerator");
    const config = payload.summary_config;
    const sections = config?.sections ?? { cover: true, statistics: true, detail: true };
    const columns = config?.columns ?? reportGen.getSummaryColumns(type).filter((c) => c.default).map((c) => c.key);
    const groupName = config?.groupName;
    const isState = type === "PARKING" || type === "IDILING";

    // Pick the right backend endpoint for this report type
    const summaryEndpointMap: Record<string, string> = {
      trips: ENDPOINTS.REPORTS.TRIPS_DATA,
      fuel: ENDPOINTS.REPORTS.TRIPS_DATA,
      night_driving: ENDPOINTS.REPORTS.NIGHT_DRIVING_DATA,
      overspeeding: ENDPOINTS.REPORTS.OVERSPEEDING_DATA,
      geozone: ENDPOINTS.REPORTS.GEOZONE_DATA,
      PARKING: ENDPOINTS.REPORTS.STATE_DATA,
      IDILING: ENDPOINTS.REPORTS.STATE_DATA,
    };
    const endpointUrl = summaryEndpointMap[type] ?? ENDPOINTS.REPORTS.TRIPS_DATA;

    const labelMap: Record<string, string> = {
      trips: "Trip", fuel: "Fuel", night_driving: "Night Driving",
      overspeeding: "Overspeeding", geozone: "Geozone",
      PARKING: "Parking", IDILING: "Idling",
    };
    const typeLabel = labelMap[type] ?? type;

    console.log("[Reports] Generating summary report:", { type, devices: payload.report_devices.length, columns: columns.length });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let resp: any;
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const body: any = {
        data: {
          report_devices: payload.report_devices,
          start_date: payload.start_date,
          end_date: payload.end_date,
        },
      };
      if (isState) body.data.report_state = type;
      if (type === "overspeeding" && payload.speed_limit != null) {
        body.data.speed_limit = payload.speed_limit;
      }

      resp = await post<unknown>(endpointUrl, body, opts);
    } catch (e) {
      console.error("[Reports] Summary data fetch failed:", e);
      const msg = e instanceof Error ? e.message : `Failed to fetch ${typeLabel.toLowerCase()} data for summary.`;
      if (msg.includes("No ") && (msg.includes("Found") || msg.includes("Data"))) {
        throw new Error(`NO_DATA::${typeLabel} Summary::No data found for the selected devices and date range. Try expanding your date range.`);
      }
      throw new Error(msg);
    }

    const reportData = resp?.data;
    if (!Array.isArray(reportData) || reportData.length === 0) {
      throw new Error(`NO_DATA::${typeLabel} Summary::No data found for the selected devices and date range. Try expanding your date range.`);
    }

    try {
      reportGen.generateSummaryExcel(reportData, payload.start_date, payload.end_date, type, sections, columns, groupName);
    } catch (genErr) {
      console.error("[Reports] Summary generation failed:", genErr);
      throw new Error("Failed to generate the summary report. Please try again.");
    }

    await logDownload(type, format, "summary", payload, log);

    return { data: { file_url: "client-generated" } } as ApiResponse<GenerateReportResponse>;
  }

  // All report types now use client-side generation via lightweight JSON endpoints
  const CLIENT_SIDE_TYPES = ["trips", "fuel", "night_driving", "PARKING", "IDILING", "overspeeding", "geozone"];
  if (CLIENT_SIDE_TYPES.includes(type)) {
    const reportGen = await import("../../utils/reportGenerator");
    const isState = type === "PARKING" || type === "IDILING";

    // Pick the right backend endpoint based on report type
    const endpointMap: Record<string, string> = {
      trips: ENDPOINTS.REPORTS.TRIPS_DATA,
      fuel: ENDPOINTS.REPORTS.TRIPS_DATA,
      night_driving: ENDPOINTS.REPORTS.NIGHT_DRIVING_DATA,
      overspeeding: ENDPOINTS.REPORTS.OVERSPEEDING_DATA,
      geozone: ENDPOINTS.REPORTS.GEOZONE_DATA,
      PARKING: ENDPOINTS.REPORTS.STATE_DATA,
      IDILING: ENDPOINTS.REPORTS.STATE_DATA,
    };
    const endpointUrl = endpointMap[type] ?? ENDPOINTS.REPORTS.TRIPS_DATA;

    const labelMap: Record<string, string> = {
      trips: "Trip", fuel: "Fuel", night_driving: "Night Driving",
      overspeeding: "Overspeeding", geozone: "Geozone",
      PARKING: "Parking", IDILING: "Idling",
    };
    const typeLabel = labelMap[type] ?? type;

    // Friendly tips per report type for when no data is found
    const noDataHints: Record<string, string> = {
      trips: "This could mean no trips were recorded for these devices during the selected period. Try expanding your date range.",
      fuel: "This could mean no fuel level changes were recorded for these devices. Try a wider date range or check that fuel sensors are active.",
      night_driving: "No night driving events were detected. This is actually good news — your drivers may not have driven at night during this period!",
      overspeeding: payload.speed_limit != null
        ? `No vehicle went over ${payload.speed_limit} km/h during this period. Try a lower speed or a wider date range.`
        : "No overspeeding events were detected — great news! Your drivers stayed within speed limits during this period.",
      geozone: "No geozone breach events found. Make sure the selected devices have geozones assigned, or try a wider date range.",
      PARKING: "No parking records found. Try expanding the date range or verify the devices were active during this period.",
      IDILING: "No idling records found. Try expanding the date range or verify the devices were active during this period.",
    };

    console.log(`[Reports] Fetching ${typeLabel} data:`, { devices: payload.report_devices, start: payload.start_date, end: payload.end_date });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let resp: any;
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const body: any = {
        data: {
          report_devices: payload.report_devices,
          start_date: payload.start_date,
          end_date: payload.end_date,
        },
      };
      // State reports need the report_state field
      if (isState) {
        body.data.report_state = type; // "PARKING" or "IDILING"
      }
      // Overspeeding against a chosen speed, read from the GPS history.
      if (type === "overspeeding" && payload.speed_limit != null) {
        body.data.speed_limit = payload.speed_limit;
      }

      resp = await post<unknown>(endpointUrl, body, opts);
    } catch (e) {
      console.error(`[Reports] ${typeLabel} data fetch failed:`, e);
      const msg = e instanceof Error ? e.message : `Failed to fetch ${typeLabel.toLowerCase()} data.`;
      if (msg.includes("No ") && (msg.includes("Found") || msg.includes("Data"))) {
        const hint = noDataHints[type] || "Try selecting a different date range or different devices.";
        throw new Error(`NO_DATA::${typeLabel}::${hint}`);
      }
      if (msg.includes("datestyle") || msg.includes("date/time")) {
        throw new Error("Date format error. Please check the selected date range and try again.");
      }
      throw new Error(msg);
    }

    console.log(`[Reports] ${typeLabel} data response:`, resp);

    const reportData = resp?.data;
    if (!Array.isArray(reportData) || reportData.length === 0) {
      const hint = noDataHints[type] || "Try selecting a different date range or different devices.";
      throw new Error(`NO_DATA::${typeLabel}::${hint}`);
    }

    try {
      if (isState) {
        if (format === "pdf") {
          reportGen.generateStatePDF(reportData, payload.start_date, payload.end_date, typeLabel);
        } else {
          reportGen.generateStateExcel(reportData, payload.start_date, payload.end_date, typeLabel);
        }
      } else if (type === "night_driving") {
        if (format === "pdf") {
          reportGen.generateNightDrivingPDF(reportData, payload.start_date, payload.end_date);
        } else {
          reportGen.generateNightDrivingExcel(reportData, payload.start_date, payload.end_date);
        }
      } else if (type === "overspeeding") {
        if (format === "pdf") {
          reportGen.generateOverspeedingPDF(reportData, payload.start_date, payload.end_date);
        } else {
          reportGen.generateOverspeedingExcel(reportData, payload.start_date, payload.end_date);
        }
      } else if (type === "geozone") {
        if (format === "pdf") {
          reportGen.generateGeozonePDF(reportData, payload.start_date, payload.end_date);
        } else {
          reportGen.generateGeozoneExcel(reportData, payload.start_date, payload.end_date);
        }
      } else if (type === "fuel") {
        if (format === "pdf") {
          reportGen.generateFuelPDF(reportData, payload.start_date, payload.end_date);
        } else {
          reportGen.generateFuelExcel(reportData, payload.start_date, payload.end_date);
        }
      } else {
        if (format === "pdf") {
          reportGen.generateTripsPDF(reportData, payload.start_date, payload.end_date);
        } else {
          reportGen.generateTripsExcel(reportData, payload.start_date, payload.end_date);
        }
      }
    } catch (genErr) {
      console.error("[Reports] Client-side generation failed:", genErr);
      throw new Error("Failed to generate the report file. Please try again.");
    }

    // Log the client-side report to the backend so it appears in Previous
    // Reports, with its settings. Never blocks the download.
    await logDownload(type, format, format, payload, log);

    // Return a synthetic success response
    return { data: { file_url: "client-generated" } } as ApiResponse<GenerateReportResponse>;
  }

  // For other report types, fall back to legacy server-side generation
  const segment = reportEndpointSegment(type);
  const url = `${ENDPOINTS.REPORTS.GENERATE}/${segment}/${format}`;

  const body: { data: GenerateReportRequest } = { data: { ...payload } };
  if (isStateReport(type)) {
    body.data.report_state = type;
  }

  return post<GenerateReportResponse>(url, body, opts);
}

// ── FuelMath reports ────────────────────────────────────────────────────────

const FUEL_NO_DATA_HINTS: Record<string, string> = {
  fuel_issuance: "No fuel was recorded in Fuel Refill for these vehicles in this period. Record refills under Fuel Refill first.",
  fuel_consumption: "Consumption is measured between two full tanks: these vehicles need at least two full-tank receipts in this period.",
  fuel_exceptions: "The checks flagged nothing for these vehicles in this period.",
};

/**
 * The three FuelMath reports (issuance, consumption, exceptions): rows from
 * POST /data-stream/reports/fuel/{kind}/generate-data, made into a PDF,
 * Excel or Summary workbook in the browser, then logged like the others.
 */
async function generateFuelReport(
  type: "fuel_issuance" | "fuel_consumption" | "fuel_exceptions",
  format: ReportFormat,
  payload: GenerateReportRequest,
  opts?: RequestOptions,
  log = true,
): Promise<ApiResponse<GenerateReportResponse>> {
  const fuelGen = await import("../../utils/fuelReportGenerator");
  const label = fuelGen.FUEL_REPORTS[type].title;
  const noData = `NO_DATA::${label}::${FUEL_NO_DATA_HINTS[type]}`;

  let rows: unknown;
  try {
    const resp = await post<unknown>(
      `/data-stream/reports/fuel/${fuelGen.fuelReportKind(type)}/generate-data`,
      { data: { report_devices: payload.report_devices, start_date: payload.start_date, end_date: payload.end_date } },
      opts,
    );
    rows = resp?.data;
  } catch (e) {
    // A server without FuelMath answers 404 "No such endpoint", which must
    // not read as "no data".
    if (e instanceof ApiError && e.status === 404) {
      throw new Error("Fuel reports are not available on the server yet.");
    }
    const msg = e instanceof Error ? e.message : `Failed to fetch the ${label} report.`;
    if (msg.includes("No ") && msg.includes("Found")) throw new Error(noData);
    throw new Error(msg);
  }
  if (!Array.isArray(rows) || rows.length === 0) throw new Error(noData);

  try {
    if (format === "summary") {
      const reportGen = await import("../../utils/reportGenerator");
      const config = payload.summary_config;
      reportGen.generateSummaryExcel(
        rows, payload.start_date, payload.end_date, type,
        config?.sections ?? { cover: true, statistics: true, detail: true },
        config?.columns ?? reportGen.getSummaryColumns(type).filter((c) => c.default).map((c) => c.key),
        config?.groupName,
      );
    } else if (format === "pdf") {
      fuelGen.generateFuelReportPDF(type, rows as never, payload.start_date, payload.end_date);
    } else {
      fuelGen.generateFuelReportExcel(type, rows as never, payload.start_date, payload.end_date);
    }
  } catch (genErr) {
    console.error("[Reports] Fuel report generation failed:", genErr);
    throw new Error("Failed to generate the report file. Please try again.");
  }

  // Logged so it appears in Previous Reports; never blocks the download.
  await logDownload(type, format, format, payload, log);
  return { data: { file_url: "client-generated" } } as ApiResponse<GenerateReportResponse>;
}

// ── Driver reports ──────────────────────────────────────────────────────────

const DRIVER_NO_DATA_HINTS: Record<DriverReportType, string> = {
  driver_registry: "No drivers are registered yet. Register drivers under Drivers first.",
  driver_assignments: "None of these drivers held a vehicle in this period.",
  driver_compliance: "No drivers are registered yet. Register drivers under Drivers first.",
  driver_fuel: "No fuel was issued to these drivers in this period.",
  driver_scorecard: "No drivers are registered yet. Register drivers under Drivers first.",
};

/**
 * The driver reports (registry, assignments, compliance, fuel): rows from
 * POST /data-stream/reports/drivers/{kind}/generate-data, made into a PDF or
 * Excel workbook in the browser, then logged like the others. Drivers come
 * from payload.report_drivers (all of them when empty); report_devices is
 * not used.
 */
async function generateDriverReport(
  type: DriverReportType,
  format: ReportFormat,
  payload: GenerateReportRequest,
  opts?: RequestOptions,
  log = true,
): Promise<ApiResponse<GenerateReportResponse>> {
  const gen = await import("../../utils/driverReportGenerator");
  const label = gen.DRIVER_REPORTS[type].title;
  const noData = `NO_DATA::${label}::${DRIVER_NO_DATA_HINTS[type]}`;

  let rows: unknown;
  try {
    const resp = await post<unknown>(
      `/data-stream/reports/drivers/${gen.driverReportKind(type)}/generate-data`,
      { data: { report_drivers: payload.report_drivers ?? [], start_date: payload.start_date, end_date: payload.end_date } },
      opts,
    );
    rows = resp?.data;
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) {
      throw new Error("Driver reports are not available on the server yet.");
    }
    const msg = e instanceof Error ? e.message : `Failed to fetch the ${label} report.`;
    if (msg.includes("No ") && msg.includes("Found")) throw new Error(noData);
    throw new Error(msg);
  }
  if (!Array.isArray(rows) || rows.length === 0) throw new Error(noData);

  try {
    // Driver reports have no Summary workbook; Summary falls back to Excel.
    if (format === "pdf") {
      gen.generateDriverReportPDF(type, rows as never, payload.start_date, payload.end_date);
    } else {
      gen.generateDriverReportExcel(type, rows as never, payload.start_date, payload.end_date);
    }
  } catch (genErr) {
    console.error("[Reports] Driver report generation failed:", genErr);
    throw new Error("Failed to generate the report file. Please try again.");
  }

  // Driver reports have no Summary: a summary request is built as Excel, and
  // is kept as Excel so a re-download gives the same file.
  const madeAs: ReportFormat = format === "pdf" ? "pdf" : "excel";
  await logDownload(type, madeAs, madeAs, payload, log);
  return { data: { file_url: "client-generated" } } as ApiResponse<GenerateReportResponse>;
}

// ── List previous reports ───────────────────────────────────────────────────

/**
 * Fetch previously generated reports for a specific type.
 * State types (IDILING, PARKING) use the /state/list endpoint.
 * Trips uses /trips (no /list suffix).
 * Everything else uses /{type}/list.
 */
export function getReportsByType(
  ownerUid: string,
  type: ReportType,
  opts?: RequestOptions,
): Promise<ApiResponse<PreviousReport[]>> {
  let url: string;

  if (isStateReport(type)) {
    url = `${ENDPOINTS.REPORTS.LIST_STATE}/${ownerUid}/state/list`;
  } else if (type === "trips") {
    url = `${ENDPOINTS.REPORTS.LIST_BY_TYPE}/${ownerUid}/trips`;
  } else {
    url = `${ENDPOINTS.REPORTS.LIST_BY_TYPE}/${ownerUid}/${type}/list`;
  }

  return get<PreviousReport[]>(url, opts);
}

/**
 * Fetch ALL previous reports for the logged-in customer.
 *
 * Uses the single /reports/{ownerUid}/trips endpoint which returns
 * every report type for that owner (the backend query has no type filter).
 * This avoids duplicate results that would occur from calling multiple
 * type-specific endpoints, and reduces network requests from 4 to 1.
 *
 * SECURITY: ownerUid MUST be the logged-in user's account UID from
 * AuthContext / _nvxs_account_uid cookie — never from URL params or
 * user input. Each customer can only see reports where report_caller
 * matches their own UID. The backend enforces this via:
 *   WHERE report_caller = ownerUid
 */
export async function getAllPreviousReports(
  ownerUid: string,
  opts?: RequestOptions,
): Promise<PreviousReport[]> {
  if (!ownerUid || ownerUid.length < 6) {
    return [];
  }

  let reports: PreviousReport[];
  try {
    // The /trips endpoint returns ALL report types for this owner
    // (trips, fuel, overspeeding, idling, parking, ignition_on, etc.)
    const res = await getReportsByType(ownerUid, "trips", opts);
    reports = Array.isArray(res?.data) ? res.data : [];
  } catch (err) {
    // The server answers 400 "No Reports Data Found" when there are none:
    // that is an empty list. Anything else is a failure the page must show —
    // it used to be returned as an empty list too, so a list that couldn't
    // load read "No Reports Yet".
    if (err instanceof ApiError && err.status === 400 && /no reports data found/i.test(err.apiMessage ?? "")) {
      return [];
    }
    throw err;
  }

  // Deduplicate by file_request_uid as a safety net
  const seen = new Set<string>();
  // Newest first: the server already orders by id, descending. (Re-sorting
  // here compared "DD-MM-YYYY_hh:mm:ssAM" as text, which ordered by day of
  // the month: 30 January came before 1 December.)
  return reports.filter((r) => {
    if (!r.file_request_uid || seen.has(r.file_request_uid)) return false;
    seen.add(r.file_request_uid);
    return true;
  });
}

// ── Report status ───────────────────────────────────────────────────────────

/** Check the generation status of a specific report request. */
export function getReportStatus(
  requestUid: string,
  opts?: RequestOptions,
): Promise<ApiResponse<ReportStatus>> {
  return get<ReportStatus>(
    `${ENDPOINTS.REPORTS.STATUS}/${requestUid}/status`,
    opts,
  );
}

// ── Download URL builder ────────────────────────────────────────────────────

/**
 * Build the full download URL for a completed report.
 * The file_link from the listing response may be a full URL or just a filename.
 * Relative paths are prefixed with the API base URL so the browser fetches
 * from the backend server, not the frontend origin.
 */
export function getReportDownloadUrl(fileLink: string): string {
  if (!fileLink) return "";
  // If it's already a full URL, return as-is
  if (fileLink.startsWith("http://") || fileLink.startsWith("https://")) {
    return fileLink;
  }
  // Prepend the API base URL so the request goes to the backend CDN
  const apiBase = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");
  return `${apiBase}${ENDPOINTS.REPORTS.CDN}/${fileLink}`;
}

// ── Delete report ──────────────────────────────────────────────────────────

/**
 * Delete a report record.
 * SECURITY: ownerUid is sent in the body so the backend verifies
 * report_caller matches — customers can only delete their own reports.
 */
export function deleteReport(
  requestUid: string,
  ownerUid: string,
  opts?: RequestOptions,
): Promise<ApiResponse<void>> {
  return del<void>(
    `${ENDPOINTS.REPORTS.DELETE}/${requestUid}/delete`,
    { owner_uid: ownerUid },
    opts,
  );
}

// ── Available report types ─────────────────────────────────────────────────

/**
 * Fetch the list of report types the system supports.
 * Used to dynamically render report type options in the Generate form
 * so new types can be added on the backend without frontend code changes.
 */
export function getAvailableReportTypes(
  opts?: RequestOptions,
): Promise<ApiResponse<AvailableReportType[]>> {
  return get<AvailableReportType[]>(ENDPOINTS.REPORTS.TYPES, opts);
}
