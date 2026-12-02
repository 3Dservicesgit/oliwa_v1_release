/**
 * EventsPage — Events & Alerts management for clients.
 *
 * Lets users create event rules that monitor their devices for conditions
 * (speed, geofence breach, ignition, low battery, device offline) and fire
 * alerts via email, SMS, WhatsApp, or push channels.
 *
 * Layout: Header + KPIs → Tabs (Event Rules | Alert History) →
 *         Create/Edit drawers with zone selectors for geofence breach.
 */
import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useAuth } from "../../auth/AuthContext";
import { useGuardedMutation } from "../../auth/guards";
import { GuardedButton } from "../../auth/guards";
import {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  attachDevicesToEvent,
  removeDeviceFromEvent,
} from "../../api/services/events.service";
import { getGeozones } from "../../api/services/geozones.service";
import { getClientDevices } from "../../api/services/clients.service";
import { alertOwnerIds, getNotificationsForOwners } from "../../api/services/notifications.service";
import { EVENT_CONDITION_LABELS } from "../../api/types/events.types";
import type {
  DeviceEvent,
  EventCondition,
  CreateEventRequest,
  UpdateEventRequest,
  EventNotification,
  Geozone,
  ClientDevice,
} from "../../api/types";
import { ApiError } from "../../api/types";
import { getCookie } from "../../utils/cookies";
import { Link, useSearchParams } from "react-router-dom";
import { useCan } from "../../auth/guards";

// ── Alert channels ──────────────────────────────────────────────────────────
// Stored as-is in the event's alert_channels list. SMS and WhatsApp both use
// the event's phone numbers.
const ALERT_CHANNELS = ["email", "sms", "whatsapp", "push"] as const;

function channelLabel(ch: string): string {
  switch (ch) {
    case "email": return "Email";
    case "sms": return "SMS";
    case "whatsapp": return "WhatsApp";
    case "push": return "Push";
    default: return ch;
  }
}

import { ConditionFields } from "./ConditionFields";
import {
  defaultValue, isAvailable, isClientWide, valueError, valueForForm, valueText, valueToSend,
} from "./eventConditions";

// ── Breach type for geofence_breach condition ──────────────────────────────

type BreachType = "enter" | "exit" | "both";

interface GeofenceConditionValue {
  zones: string[];       // geozone_uid[]
  breach_type: BreachType;
}

function parseGeofenceConditionValue(raw: string): GeofenceConditionValue {
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && Array.isArray(parsed.zones)) {
      return {
        zones: parsed.zones,
        breach_type: parsed.breach_type || "both",
      };
    }
  } catch { /* legacy free-text value */ }
  return { zones: [], breach_type: "both" };
}

function serializeGeofenceConditionValue(val: GeofenceConditionValue): string {
  return JSON.stringify({ zones: val.zones, breach_type: val.breach_type });
}

// ── Condition icon map ──────────────────────────────────────────────────────

const CONDITION_ICONS: Record<EventCondition, string> = {
  speed_threshold:  "⚡",
  geofence_breach:  "📍",
  ignition_change:  "🔑",
  low_battery:      "🔋",
  device_offline:   "📡",
  fuel_issue_flagged:    "🧾",
  high_fuel_consumption: "⛽",
  driver_permit_expiry:  "🪪",
  driver_unauthorised:   "🚫",
};

const CONDITION_COLORS: Record<EventCondition, string> = {
  speed_threshold:  "bg-[#F97316]/15 text-[#F97316] border-[#F97316]/30",
  geofence_breach:  "bg-[#8B5CF6]/15 text-[#8B5CF6] border-[#8B5CF6]/30",
  ignition_change:  "bg-[#34B7F1]/15 text-[#34B7F1] border-[#34B7F1]/30",
  low_battery:      "bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/30",
  device_offline:   "bg-[#667781]/15 text-[#667781] border-[#667781]/30",
  fuel_issue_flagged:    "bg-[#C0392B]/15 text-[#C0392B] border-[#C0392B]/30",
  high_fuel_consumption: "bg-[#C0392B]/15 text-[#C0392B] border-[#C0392B]/30",
  driver_permit_expiry:  "bg-[#0B7A4B]/15 text-[#0B7A4B] border-[#0B7A4B]/30",
  driver_unauthorised:   "bg-[#B91C1C]/15 text-[#B91C1C] border-[#B91C1C]/30",
};

// ── Geofence Zone Selector ──────────────────────────────────────────────────

function GeofenceZoneSelector({
  selectedZones,
  onZonesChange,
  breachType,
  onBreachTypeChange,
  ownerUid,
}: {
  selectedZones: string[];
  onZonesChange: (zones: string[]) => void;
  breachType: BreachType;
  onBreachTypeChange: (bt: BreachType) => void;
  ownerUid: string;
}) {
  const [zones, setZones] = useState<Geozone[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!ownerUid) return;
    let cancelled = false;
    setLoading(true);
    getGeozones(ownerUid, "client")
      .then((res) => {
        if (!cancelled) setZones(res.data ?? []);
      })
      .catch(() => { if (!cancelled) setZones([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [ownerUid]);

  const toggleZone = (uid: string) => {
    onZonesChange(
      selectedZones.includes(uid)
        ? selectedZones.filter((z) => z !== uid)
        : [...selectedZones, uid],
    );
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Breach type */}
      <div>
        <label className="block text-[12px] font-black text-[#111B21] mb-1.5">Breach Type</label>
        <div className="flex gap-2">
          {(["enter", "exit", "both"] as BreachType[]).map((bt) => (
            <button
              key={bt}
              type="button"
              onClick={() => onBreachTypeChange(bt)}
              className={`h-8 px-4 rounded-full text-[12px] font-black border cursor-pointer transition-all ${
                breachType === bt
                  ? "bg-[#8B5CF6]/10 border-[#8B5CF6]/30 text-[#8B5CF6]"
                  : "bg-white border-[#E9EDEF] text-[#667781]"
              }`}
            >
              {bt === "enter" ? "Zone Entry" : bt === "exit" ? "Zone Exit" : "Both"}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-[#667781] mt-1">
          {breachType === "enter" && "Alert fires when a device enters a selected zone."}
          {breachType === "exit" && "Alert fires when a device leaves a selected zone."}
          {breachType === "both" && "Alert fires on both entry and exit."}
        </p>
      </div>

      {/* Zone selection */}
      <div>
        <label className="block text-[12px] font-black text-[#111B21] mb-1.5">
          Select Geofence Zones *
        </label>
        {loading ? (
          <div className="flex items-center gap-2 py-3">
            <div className="w-4 h-4 border-2 border-[var(--brand)] border-t-transparent rounded-full animate-spin" />
            <span className="text-[12px] text-[#667781]">Loading zones...</span>
          </div>
        ) : zones.length === 0 ? (
          <div className="bg-[#F0F2F5] rounded-lg px-3 py-3 text-[12px] text-[#667781]">
            No geofence zones found. Create zones in the Geofences module first.
          </div>
        ) : (
          <div className="flex flex-col gap-1.5 max-h-[200px] overflow-y-auto rounded-lg border border-[#E9EDEF] p-2 [scrollbar-width:thin]">
            {zones.map((z) => (
              <label
                key={z.geozone_uid}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 cursor-pointer transition-all ${
                  selectedZones.includes(z.geozone_uid)
                    ? "bg-[#8B5CF6]/8 border border-[#8B5CF6]/30"
                    : "border border-transparent hover:bg-[#F0F2F5]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedZones.includes(z.geozone_uid)}
                  onChange={() => toggleZone(z.geozone_uid)}
                  className="accent-[#8B5CF6] w-3.5 h-3.5"
                />
                <span className="w-6 h-6 rounded bg-[#8B5CF6]/15 text-[#8B5CF6] text-[12px] grid place-items-center shrink-0">
                  📍
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-black text-[#111B21] truncate">
                    {z.geozone_name}
                  </div>
                  {z.geozone_description && (
                    <div className="text-[10px] text-[#667781] truncate">
                      {z.geozone_description}
                    </div>
                  )}
                </div>
              </label>
            ))}
          </div>
        )}
        {selectedZones.length > 0 && (
          <p className="text-[11px] text-[#8B5CF6] mt-1 font-black">
            {selectedZones.length} zone{selectedZones.length !== 1 ? "s" : ""} selected
          </p>
        )}
      </div>
    </div>
  );
}

// ── Attaching vehicles to a rule ───────────────────────────────────────────

/** Attach vehicles to a rule; returns those now attached, or throws. The
 *  server answers success even when some vehicles were not registered, and a
 *  rule left with fewer vehicles than chosen — or none, which means every
 *  vehicle — must not look saved. */
async function attachOrThrow(eventUid: string, imeis: string[]): Promise<string[]> {
  const res = await attachDevicesToEvent(eventUid, imeis);
  const outcome = res.data;
  const missed = outcome?.not_found ?? [];
  if (missed.length > 0) {
    const error = new Error(
      `${missed.length} of the ${imeis.length} devices could not be tagged.`,
    ) as Error & { done?: string[] };
    error.done = [...(outcome?.attached ?? []), ...(outcome?.already_attached ?? [])];
    throw error;
  }
  return imeis;
}

function messageOf(e: unknown, fallback: string): string {
  return e instanceof Error && e.message ? e.message : fallback;
}

// ── Device Selector for Events ─────────────────────────────────────────────

function EventDeviceSelector({
  selectedImeis,
  onSelectionChange,
  onAttachedLoaded,
  accountRoot,
  eventUid,
  geofence = false,
}: {
  selectedImeis: string[];
  onSelectionChange: (imeis: string[]) => void;
  /** Editing: the vehicles the rule is attached to now, once loaded — also
   *  when there are none. The edit form diffs against this. */
  onAttachedLoaded?: (imeis: string[]) => void;
  accountRoot: string;
  /** A Geofence Entry/Exit rule: it also watches the devices attached to
   *  each of its geofences (alert engine), so the hint says so. */
  geofence?: boolean;
  /** When editing, pass the event UID to auto-select devices that already have this event attached. */
  eventUid?: string;
}) {
  const [devices, setDevices] = useState<ClientDevice[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!accountRoot) return;
    let cancelled = false;
    setLoading(true);
    getClientDevices(accountRoot)
      .then((res) => {
        if (cancelled) return;
        const devs = res.data ?? [];
        setDevices(devs);
        // Auto-select devices already attached to this event
        if (eventUid) {
          const attached = devs
            .filter((d) => {
              try {
                const arr = JSON.parse(d.events_attached || "[]");
                return Array.isArray(arr) && arr.includes(eventUid);
              } catch { return false; }
            })
            .map((d) => d.device_imei);
          onAttachedLoaded?.(attached);
          if (attached.length > 0) onSelectionChange(attached);
        }
      })
      .catch(() => { if (!cancelled) setDevices([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [accountRoot, eventUid]);

  const filtered = useMemo(() => {
    if (!search.trim()) return devices;
    const q = search.toLowerCase();
    return devices.filter(
      (d) =>
        d.device_name.toLowerCase().includes(q) ||
        d.device_imei.toLowerCase().includes(q) ||
        d.car_make.toLowerCase().includes(q) ||
        d.car_model.toLowerCase().includes(q),
    );
  }, [devices, search]);

  const toggle = (imei: string) => {
    onSelectionChange(
      selectedImeis.includes(imei)
        ? selectedImeis.filter((i) => i !== imei)
        : [...selectedImeis, imei],
    );
  };

  const selectAll = () => onSelectionChange(filtered.map((d) => d.device_imei));
  const clearAll = () => onSelectionChange([]);

  return (
    <div>
      <label className="block text-[12px] font-black text-[#111B21] mb-1.5">
        Tag Devices (Units)
      </label>
      {geofence ? (
        <p className="text-[11px] text-[#667781] mb-2">
          Devices attached to a geofence (Geofences &amp; Zones) are always watched at that geofence.
          Tick devices here to watch them at every geofence in this rule as well. Leave empty and a
          geofence with no attached devices watches all your devices.
        </p>
      ) : (
        <p className="text-[11px] text-[#667781] mb-2">
          Select which devices this event rule should monitor. Leave empty to apply to all devices,
          including devices added later.
        </p>
      )}
      {!loading && devices.length > 0 && selectedImeis.length === 0 && (
        <p className="text-[11px] font-bold text-[#0B5E3A] mb-2">
          {geofence
            ? "No devices ticked: each geofence watches its attached devices, or all your devices if it has none."
            : `No devices ticked: this rule will watch all ${devices.length} devices on your account.`}
        </p>
      )}

      {loading ? (
        <div className="flex items-center gap-2 py-3">
          <div className="w-4 h-4 border-2 border-[var(--brand)] border-t-transparent rounded-full animate-spin" />
          <span className="text-[12px] text-[#667781]">Loading devices...</span>
        </div>
      ) : devices.length === 0 ? (
        <div className="bg-[#F0F2F5] rounded-lg px-3 py-3 text-[12px] text-[#667781]">
          No devices found for this account.
        </div>
      ) : (
        <>
          {/* Search + bulk actions */}
          <div className="flex items-center gap-2 mb-2">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search devices..."
              className="flex-1 h-8 rounded-lg border border-[#E9EDEF] px-3 text-[12px] text-[#111B21] placeholder:text-[#667781] outline-none focus:border-[var(--brand)]"
            />
            <button
              type="button"
              onClick={selectedImeis.length === filtered.length ? clearAll : selectAll}
              className="h-8 px-3 rounded-lg border border-[#E9EDEF] bg-white text-[11px] font-black text-[#667781] cursor-pointer hover:bg-[#F0F2F5]"
            >
              {selectedImeis.length === filtered.length ? "Clear" : "All"}
            </button>
          </div>

          {/* Device list */}
          <div className="flex flex-col gap-1 max-h-[180px] overflow-y-auto rounded-lg border border-[#E9EDEF] p-2 [scrollbar-width:thin]">
            {filtered.map((d) => (
              <label
                key={d.device_imei}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 cursor-pointer transition-all ${
                  selectedImeis.includes(d.device_imei)
                    ? "bg-[var(--brand)]/8 border border-[var(--brand)]/30"
                    : "border border-transparent hover:bg-[#F0F2F5]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedImeis.includes(d.device_imei)}
                  onChange={() => toggle(d.device_imei)}
                  className="accent-[var(--brand)] w-3.5 h-3.5"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-black text-[#111B21] truncate">
                    {d.device_name || d.device_imei}
                  </div>
                  <div className="text-[10px] text-[#667781] truncate">
                    {d.device_imei}
                    {d.car_make ? ` · ${d.car_make} ${d.car_model}` : ""}
                  </div>
                </div>
              </label>
            ))}
          </div>

          {selectedImeis.length > 0 && (
            <p className="text-[11px] text-[var(--brand)] mt-1 font-black">
              {selectedImeis.length} device{selectedImeis.length !== 1 ? "s" : ""} selected
            </p>
          )}
        </>
      )}
    </div>
  );
}

// ── Drawer: Create Event ────────────────────────────────────────────────────

function CreateEventDrawer({
  open,
  onClose,
  onCreated,
}: {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}) {
  const { state: authState } = useAuth();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [condition, setCondition] = useState<EventCondition>("speed_threshold");
  const [conditionValue, setConditionValue] = useState("");
  const [alertEmail, setAlertEmail] = useState("");
  const [alertPhone, setAlertPhone] = useState("");
  const [alertChannels, setAlertChannels] = useState<string[]>(["email"]);
  const [error, setError] = useState("");

  // Geofence breach-specific state
  const [selectedZones, setSelectedZones] = useState<string[]>([]);
  const [breachType, setBreachType] = useState<BreachType>("both");

  // Device tagging state
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);

  const ownerUid =
    authState.accountUid || getCookie("_nvxs_account_uid") || "";
  const accountRoot =
    authState.accountRoot || getCookie("_nvxs_account_root") || ownerUid;

  const create = useGuardedMutation("events.create", createEvent);

  const handleSubmit = async () => {
    if (!name.trim() || !description.trim()) {
      setError("Please fill in all required fields.");
      return;
    }
    // Validate geofence_breach has zones selected
    if (condition === "geofence_breach" && selectedZones.length === 0) {
      setError("Please select at least one geofence zone.");
      return;
    }
    // The server refuses a value its alert engine cannot read (and new
    // low-battery rules); say so before sending.
    const conditionProblem = condition === "geofence_breach" ? null : valueError(condition, conditionValue);
    if (conditionProblem) {
      setError(conditionProblem);
      return;
    }
    if (alertChannels.includes("whatsapp") && !alertPhone.trim()) {
      setError("Add at least one phone number for WhatsApp alerts.");
      return;
    }
    setError("");
    try {
      // Build condition_value based on condition type
      const finalConditionValue =
        condition === "geofence_breach"
          ? serializeGeofenceConditionValue({ zones: selectedZones, breach_type: breachType })
          : valueToSend(condition, conditionValue);

      const payload: CreateEventRequest = {
        event_name: name.trim(),
        event_description: description.trim(),
        event_condition: condition,
        event_condition_value: finalConditionValue,
        alert_email: alertEmail.trim(),
        alert_phone_numbers: alertPhone.trim(),
        alert_channels: alertChannels,
        event_owner_uid: ownerUid,
      };
      const res = await create.mutate(payload);

      // Attach selected devices to the newly created event.
      // Backend returns the new event_uid in res.data.
      if (!isClientWide(condition) && selectedDevices.length > 0 && res.data) {
        try {
          await attachOrThrow(res.data, selectedDevices);
        } catch (attachError) {
          // A rule with no devices watches every device, so it must not be
          // left behind looking like the one the user asked for.
          const why = messageOf(attachError, "The devices could not be tagged.");
          try {
            await deleteEvent(res.data);
            setError(`${why} The rule was not saved, so nothing changed. Please try again.`);
          } catch {
            setError(
              `${why} The rule was saved without them, so it now watches every device on your ` +
              "account. Open it with ✎ to tick the devices again, or delete it.",
            );
            onCreated();
          }
          return;
        }
      }

      // Reset form
      setName("");
      setDescription("");
      setCondition("speed_threshold");
      setConditionValue("");
      setSelectedZones([]);
      setBreachType("both");
      setSelectedDevices([]);
      setAlertEmail("");
      setAlertPhone("");
      setAlertChannels(["email"]);
      onCreated();
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create event.");
    }
  };

  const toggleChannel = (ch: string) => {
    setAlertChannels((prev) =>
      prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch],
    );
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/35 z-[150] flex justify-end" onClick={onClose}>
      <div
        className="w-[480px] max-w-full h-full bg-white flex flex-col shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E9EDEF] shrink-0">
          <h2 className="font-black text-[16px] text-[#111B21]">Create Event Rule</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[#F0F2F5] border border-[#E9EDEF] text-[#667781] font-black text-[14px] cursor-pointer grid place-items-center"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {error && (
            <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded-lg px-3 py-2 text-[12px] text-[#EF4444]">
              {error}
            </div>
          )}

          {/* Name */}
          <div>
            <label className="block text-[12px] font-black text-[#111B21] mb-1">Event Name *</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Over Speed Alert"
              className="w-full h-10 rounded-lg border border-[#E9EDEF] px-3 text-[13px] text-[#111B21] placeholder:text-[#667781] outline-none focus:border-[var(--brand)]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-[12px] font-black text-[#111B21] mb-1">Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what this event rule monitors..."
              rows={3}
              className="w-full rounded-lg border border-[#E9EDEF] px-3 py-2 text-[13px] text-[#111B21] placeholder:text-[#667781] outline-none focus:border-[var(--brand)] resize-none"
            />
          </div>

          {/* Condition: grouped dropdown, then what that condition needs */}
          <ConditionFields
            condition={condition}
            onCondition={(c) => { setCondition(c); setConditionValue(defaultValue(c)); }}
            value={conditionValue}
            onValue={setConditionValue}
            icons={CONDITION_ICONS}
            geofence={
              <GeofenceZoneSelector
                selectedZones={selectedZones}
                onZonesChange={setSelectedZones}
                breachType={breachType}
                onBreachTypeChange={setBreachType}
                ownerUid={accountRoot}
              />
            }
          />

          {/* Alert Channels */}
          <div>
            <label className="block text-[12px] font-black text-[#111B21] mb-2">Alert Channels</label>
            <div className="flex gap-2 flex-wrap">
              {ALERT_CHANNELS.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => toggleChannel(ch)}
                  className={`h-8 px-4 rounded-full text-[12px] font-black border cursor-pointer transition-all ${
                    alertChannels.includes(ch)
                      ? "bg-[var(--brand)]/10 border-[var(--brand)]/30 text-[var(--brand)]"
                      : "bg-white border-[#E9EDEF] text-[#667781]"
                  }`}
                >
                  {channelLabel(ch)}
                </button>
              ))}
            </div>
          </div>

          {/* Alert Email */}
          {alertChannels.includes("email") && (
            <div>
              <label className="block text-[12px] font-black text-[#111B21] mb-1">Alert Email</label>
              <input
                value={alertEmail}
                onChange={(e) => setAlertEmail(e.target.value)}
                placeholder="alert@company.com"
                type="email"
                className="w-full h-10 rounded-lg border border-[#E9EDEF] px-3 text-[13px] text-[#111B21] placeholder:text-[#667781] outline-none focus:border-[var(--brand)]"
              />
            </div>
          )}

          {/* Alert Phone */}
          {(alertChannels.includes("sms") || alertChannels.includes("whatsapp")) && (
            <div>
              <label className="block text-[12px] font-black text-[#111B21] mb-1">Phone Numbers</label>
              <input
                value={alertPhone}
                onChange={(e) => setAlertPhone(e.target.value)}
                placeholder="+256700123456, +254712345678"
                className="w-full h-10 rounded-lg border border-[#E9EDEF] px-3 text-[13px] text-[#111B21] placeholder:text-[#667781] outline-none focus:border-[var(--brand)]"
              />
              <p className="text-[11px] text-[#667781] mt-1">Comma-separated phone numbers with country code. Used for SMS and WhatsApp alerts.</p>
            </div>
          )}

          {/* Device Tagging */}
          {isClientWide(condition) ? (
            <div className="text-[12px] rounded-lg px-3 py-2 bg-[#0B7A4B]/5 border border-[#0B7A4B]/20 text-[#0B5E3A]">
              This rule covers all your drivers, so it is not attached to vehicles.
            </div>
          ) : (
          <EventDeviceSelector
            selectedImeis={selectedDevices}
            onSelectionChange={setSelectedDevices}
            accountRoot={accountRoot}
            geofence={condition === "geofence_breach"}
          />
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-5 py-3 border-t border-[#E9EDEF] shrink-0">
          <button
            onClick={onClose}
            className="h-10 px-5 rounded-lg bg-white border border-[#E9EDEF] text-[13px] font-black text-[#111B21] cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={create.isRunning}
            className="h-10 px-5 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-[13px] font-black border-none cursor-pointer hover:brightness-105 disabled:opacity-50"
          >
            {create.isRunning ? "Creating..." : "Create Event"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Drawer: Edit Event ──────────────────────────────────────────────────────

function EditEventDrawer({
  open,
  event,
  onClose,
  onUpdated,
}: {
  open: boolean;
  event: DeviceEvent | null;
  onClose: () => void;
  onUpdated: () => void;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [condition, setCondition] = useState<EventCondition>("speed_threshold");
  const [conditionValue, setConditionValue] = useState("");
  const [alertEmail, setAlertEmail] = useState("");
  const [alertPhone, setAlertPhone] = useState("");
  const [alertChannels, setAlertChannels] = useState<string[]>(["email"]);
  const [error, setError] = useState("");

  // Geofence breach-specific state
  const [selectedZones, setSelectedZones] = useState<string[]>([]);
  const [breachType, setBreachType] = useState<BreachType>("both");

  // Device tagging state
  const [selectedDevices, setSelectedDevices] = useState<string[]>([]);
  const initialDevicesRef = React.useRef<string[]>([]);
  const deviceInitDone = React.useRef(false);

  const { state: authState } = useAuth();
  const accountRoot =
    authState.accountRoot || getCookie("_nvxs_account_root") || getCookie("_nvxs_account_uid") || "";

  const update = useGuardedMutation(
    "events.update",
    (uid: string, payload: UpdateEventRequest) => updateEvent(uid, payload),
  );

  // The vehicles the rule is attached to now, reported by the selector once
  // loaded — also when there are none. It used to be "the first selection
  // change", which on a rule with no vehicles was the user's first tick: that
  // vehicle was then never attached.
  const handleAttachedLoaded = useCallback((imeis: string[]) => {
    initialDevicesRef.current = imeis;
    deviceInitDone.current = true;
  }, []);

  // Populate form when event changes
  useEffect(() => {
    if (event) {
      setName(event.event_name);
      setDescription(event.description);
      setCondition(event.condition);
      setAlertEmail(event.alert_email || "");
      setAlertPhone(event.alert_phone_numbers || "");
      try {
        const methods = JSON.parse(event.alert_methods || "[]");
        setAlertChannels(Array.isArray(methods) ? methods : ["email"]);
      } catch {
        setAlertChannels(["email"]);
      }
      // Parse condition value for geofence_breach
      if (event.condition === "geofence_breach") {
        const gfVal = parseGeofenceConditionValue(event.condition_value);
        setSelectedZones(gfVal.zones);
        setBreachType(gfVal.breach_type);
        setConditionValue("");
      } else {
        setConditionValue(valueForForm(event.condition, event.condition_value));
        setSelectedZones([]);
        setBreachType("both");
      }
      // Reset device state — EventDeviceSelector will re-populate via eventUid
      setSelectedDevices([]);
      initialDevicesRef.current = [];
      deviceInitDone.current = false;
      setError("");
    }
  }, [event]);

  const handleSubmit = async () => {
    if (!event) return;
    if (!name.trim() || !description.trim()) {
      setError("Please fill in all required fields.");
      return;
    }
    if (condition === "geofence_breach" && selectedZones.length === 0) {
      setError("Please select at least one geofence zone.");
      return;
    }
    // The server refuses a value its alert engine cannot read (and new
    // low-battery rules); say so before sending.
    const conditionProblem = condition === "geofence_breach" ? null : valueError(condition, conditionValue);
    if (conditionProblem) {
      setError(conditionProblem);
      return;
    }
    if (alertChannels.includes("whatsapp") && !alertPhone.trim()) {
      setError("Add at least one phone number for WhatsApp alerts.");
      return;
    }
    setError("");
    try {
      const finalConditionValue =
        condition === "geofence_breach"
          ? serializeGeofenceConditionValue({ zones: selectedZones, breach_type: breachType })
          : valueToSend(condition, conditionValue);

      const payload: UpdateEventRequest = {
        event_name: name.trim(),
        event_description: description.trim(),
        event_condition: condition,
        event_condition_value: finalConditionValue,
        alert_email: alertEmail.trim(),
        alert_phone_numbers: alertPhone.trim(),
        alert_channels: alertChannels,
      };
      await update.mutate(event.event_uid, payload);

      // Diff device selections and apply changes — only once the rule's
      // current devices are known; until then nothing is changed.
      // A rule moved to a client-wide condition keeps no vehicles.
      if (deviceInitDone.current) {
        const baseline = initialDevicesRef.current;
        const wanted = isClientWide(condition) ? [] : selectedDevices;
        const toAttach = wanted.filter((d) => !baseline.includes(d));
        const toRemove = baseline.filter((d) => !wanted.includes(d));
        const now = new Set(baseline);
        const problems: string[] = [];

        if (toAttach.length > 0) {
          try {
            (await attachOrThrow(event.event_uid, toAttach)).forEach((d) => now.add(d));
          } catch (e) {
            ((e as { done?: string[] }).done ?? []).forEach((d) => now.add(d));
            problems.push(messageOf(e, "Some devices could not be tagged."));
          }
        }
        const removed = await Promise.allSettled(
          toRemove.map((imei) => removeDeviceFromEvent(imei, event.event_uid)),
        );
        removed.forEach((r, i) => { if (r.status === "fulfilled") now.delete(toRemove[i]); });
        const notRemoved = removed.filter((r) => r.status === "rejected").length;
        if (notRemoved > 0) problems.push(`${notRemoved} device(s) could not be untagged.`);

        // What is really attached now, so trying again sends only what is left.
        initialDevicesRef.current = [...now];
        if (problems.length > 0) {
          onUpdated();
          setError(
            `The rule was saved, but its devices were not all updated: ${problems.join(" ")} ` +
            (now.size === 0
              ? "It has no devices now, so it watches every device on your account. "
              : "") +
            "Check the ticked devices and save again.",
          );
          return;
        }
      }

      onUpdated();
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update event.");
    }
  };

  const toggleChannel = (ch: string) => {
    setAlertChannels((prev) =>
      prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch],
    );
  };

  if (!open || !event) return null;

  return (
    <div className="fixed inset-0 bg-black/35 z-[150] flex justify-end" onClick={onClose}>
      <div
        className="w-[480px] max-w-full h-full bg-white flex flex-col shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E9EDEF] shrink-0">
          <h2 className="font-black text-[16px] text-[#111B21]">Edit Event Rule</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[#F0F2F5] border border-[#E9EDEF] text-[#667781] font-black text-[14px] cursor-pointer grid place-items-center"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {error && (
            <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded-lg px-3 py-2 text-[12px] text-[#EF4444]">
              {error}
            </div>
          )}

          {/* Name */}
          <div>
            <label className="block text-[12px] font-black text-[#111B21] mb-1">Event Name *</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-10 rounded-lg border border-[#E9EDEF] px-3 text-[13px] text-[#111B21] outline-none focus:border-[var(--brand)]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-[12px] font-black text-[#111B21] mb-1">Description *</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-[#E9EDEF] px-3 py-2 text-[13px] text-[#111B21] outline-none focus:border-[var(--brand)] resize-none"
            />
          </div>

          {/* Condition: grouped dropdown, then what that condition needs */}
          <ConditionFields
            condition={condition}
            onCondition={(c) => {
              setCondition(c);
              // Back to the rule's own condition: its saved value again.
              setConditionValue(event && c === event.condition ? valueForForm(c, event.condition_value) : defaultValue(c));
            }}
            value={conditionValue}
            onValue={setConditionValue}
            icons={CONDITION_ICONS}
            savedUnavailable={!!event && !isAvailable(event.condition)}
            geofence={
              <GeofenceZoneSelector
                selectedZones={selectedZones}
                onZonesChange={setSelectedZones}
                breachType={breachType}
                onBreachTypeChange={setBreachType}
                ownerUid={accountRoot}
              />
            }
          />

          {/* Alert Channels */}
          <div>
            <label className="block text-[12px] font-black text-[#111B21] mb-2">Alert Channels</label>
            <div className="flex gap-2 flex-wrap">
              {ALERT_CHANNELS.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => toggleChannel(ch)}
                  className={`h-8 px-4 rounded-full text-[12px] font-black border cursor-pointer transition-all ${
                    alertChannels.includes(ch)
                      ? "bg-[var(--brand)]/10 border-[var(--brand)]/30 text-[var(--brand)]"
                      : "bg-white border-[#E9EDEF] text-[#667781]"
                  }`}
                >
                  {channelLabel(ch)}
                </button>
              ))}
            </div>
          </div>

          {/* Alert Email */}
          {alertChannels.includes("email") && (
            <div>
              <label className="block text-[12px] font-black text-[#111B21] mb-1">Alert Email</label>
              <input
                value={alertEmail}
                onChange={(e) => setAlertEmail(e.target.value)}
                type="email"
                className="w-full h-10 rounded-lg border border-[#E9EDEF] px-3 text-[13px] text-[#111B21] outline-none focus:border-[var(--brand)]"
              />
            </div>
          )}

          {/* Alert Phone */}
          {(alertChannels.includes("sms") || alertChannels.includes("whatsapp")) && (
            <div>
              <label className="block text-[12px] font-black text-[#111B21] mb-1">Phone Numbers</label>
              <input
                value={alertPhone}
                onChange={(e) => setAlertPhone(e.target.value)}
                className="w-full h-10 rounded-lg border border-[#E9EDEF] px-3 text-[13px] text-[#111B21] outline-none focus:border-[var(--brand)]"
              />
            </div>
          )}

          {/* Device Tagging */}
          {isClientWide(condition) ? (
            <div className="text-[12px] rounded-lg px-3 py-2 bg-[#0B7A4B]/5 border border-[#0B7A4B]/20 text-[#0B5E3A]">
              This rule covers all your drivers, so it is not attached to vehicles.
            </div>
          ) : (
          <EventDeviceSelector
            selectedImeis={selectedDevices}
            onSelectionChange={setSelectedDevices}
            onAttachedLoaded={handleAttachedLoaded}
            accountRoot={accountRoot}
            eventUid={event.event_uid}
            geofence={condition === "geofence_breach"}
          />
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-5 py-3 border-t border-[#E9EDEF] shrink-0">
          <button
            onClick={onClose}
            className="h-10 px-5 rounded-lg bg-white border border-[#E9EDEF] text-[13px] font-black text-[#111B21] cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={update.isRunning}
            className="h-10 px-5 rounded-lg bg-[var(--brand)] text-white text-[13px] font-black border-none cursor-pointer hover:brightness-105 disabled:opacity-50"
          >
            {update.isRunning ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Delete confirmation modal ───────────────────────────────────────────────

function DeleteConfirmModal({
  open,
  event,
  onClose,
  onDeleted,
}: {
  open: boolean;
  event: DeviceEvent | null;
  onClose: () => void;
  onDeleted: () => void;
}) {
  const del = useGuardedMutation(
    "events.delete",
    (uid: string) => deleteEvent(uid),
  );
  // Why the delete failed, for which rule. It used to be caught and dropped
  // ("handled by guard"), so the dialog just stayed open with no message.
  const [failed, setFailed] = useState<{ uid: string; message: string } | null>(null);
  const deleteError = failed && event && failed.uid === event.event_uid ? failed.message : null;

  const handleDelete = async () => {
    if (!event) return;
    setFailed(null);
    try {
      await del.mutate(event.event_uid);
      onDeleted();
      onClose();
    } catch (e) {
      setFailed({
        uid: event.event_uid,
        message: e instanceof ApiError && e.apiMessage
          ? `The rule was not deleted: ${e.apiMessage}`
          : messageOf(e, "The rule was not deleted. Please try again."),
      });
    }
  };

  if (!open || !event) return null;

  return (
    <div className="fixed inset-0 bg-black/35 z-[150] grid place-items-center" onClick={onClose}>
      <div
        className="w-[420px] max-w-[calc(100vw-24px)] bg-white rounded-xl overflow-hidden shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 text-center">
          <div className="text-[36px] mb-3">&#x26A0;&#xFE0F;</div>
          <h3 className="font-black text-[16px] text-[#111B21] mb-2">Delete Event Rule</h3>
          <p className="text-[13px] text-[#667781] mb-1">
            Are you sure you want to delete <strong>{event.event_name}</strong>?
          </p>
          <p className="text-[12px] text-[#667781]">
            This action cannot be undone. All associated alert configurations will be removed.
          </p>
          {deleteError && (
            <p className="mt-3 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[12px] text-[#B91C1C]">
              {deleteError}
            </p>
          )}
        </div>
        <div className="flex items-center justify-end gap-3 px-5 py-3 border-t border-[#E9EDEF]">
          <button
            onClick={onClose}
            className="h-10 px-5 rounded-lg bg-white border border-[#E9EDEF] text-[13px] font-black text-[#111B21] cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={del.isRunning}
            className="h-10 px-5 rounded-lg bg-[#EF4444] text-white text-[13px] font-black border-none cursor-pointer hover:brightness-105 disabled:opacity-50"
          >
            {del.isRunning ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Event Card ──────────────────────────────────────────────────────────────

function EventCard({
  event,
  onEdit,
  onDelete,
}: {
  event: DeviceEvent;
  onEdit: (e: DeviceEvent) => void;
  onDelete: (e: DeviceEvent) => void;
}) {
  const condKey = event.condition as EventCondition;
  const label = EVENT_CONDITION_LABELS[condKey] ?? event.condition;
  const icon = CONDITION_ICONS[condKey] ?? "?";
  const colorClass = CONDITION_COLORS[condKey] ?? "bg-[#667781]/15 text-[#667781] border-[#667781]/30";

  // Parse alert channels
  let channels: string[] = [];
  try {
    const parsed = JSON.parse(event.alert_methods || "[]");
    channels = Array.isArray(parsed) ? parsed : [];
  } catch {
    channels = [];
  }

  return (
    <div className="bg-white border border-[#E9EDEF] rounded-xl p-4 hover:border-[var(--brand)]/40 transition-all">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className={`w-10 h-10 rounded-xl border flex items-center justify-center text-[18px] shrink-0 ${colorClass}`}>
            {icon}
          </span>
          <div className="min-w-0">
            <h3 className="font-black text-[14px] text-[#111B21] truncate">{event.event_name}</h3>
            <p className="text-[12px] text-[#667781] truncate">{event.description}</p>
          </div>
        </div>
        <div className="flex gap-1 shrink-0">
          <GuardedButton
            permission="events.update"
            onClick={() => onEdit(event)}
            className="w-8 h-8 rounded-lg bg-[#F0F2F5] border border-[#E9EDEF] text-[#667781] text-[12px] cursor-pointer grid place-items-center hover:bg-[var(--brand)]/10 hover:text-[var(--brand)]"
          >
            &#9998;
          </GuardedButton>
          <GuardedButton
            permission="events.delete"
            onClick={() => onDelete(event)}
            className="w-8 h-8 rounded-lg bg-[#F0F2F5] border border-[#E9EDEF] text-[#667781] text-[12px] cursor-pointer grid place-items-center hover:bg-[#EF4444]/10 hover:text-[#EF4444]"
          >
            &#128465;
          </GuardedButton>
        </div>
      </div>

      {/* Condition & Value */}
      <div className="flex flex-wrap gap-2 mb-3">
        <span className={`text-[11px] font-black px-2 py-0.5 rounded-full border ${colorClass}`}>
          {label}
        </span>
        {condKey === "geofence_breach" ? (
          (() => {
            const gfVal = parseGeofenceConditionValue(event.condition_value);
            return (
              <>
                <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-[#8B5CF6]/10 text-[#8B5CF6] border border-[#8B5CF6]/30">
                  {gfVal.breach_type === "enter" ? "Entry" : gfVal.breach_type === "exit" ? "Exit" : "Entry & Exit"}
                </span>
                <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-[#F0F2F5] text-[#111B21] border border-[#E9EDEF]">
                  {gfVal.zones.length} zone{gfVal.zones.length !== 1 ? "s" : ""}
                </span>
              </>
            );
          })()
        ) : (
          <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-[#F0F2F5] text-[#111B21] border border-[#E9EDEF]">
            {valueText(condKey, event.condition_value)}
          </span>
        )}
      </div>

      {/* Alert info row */}
      <div className="flex items-center gap-4 text-[11px] text-[#667781]">
        {channels.length > 0 && (
          <span className="flex items-center gap-1">
            <span className="font-black">Channels:</span>
            {channels.map((ch) => (
              <span key={ch} className="bg-[var(--brand)]/10 text-[var(--brand)] px-1.5 py-0.5 rounded text-[10px] font-black">
                {channelLabel(ch)}
              </span>
            ))}
          </span>
        )}
        {isClientWide(condKey) && (
          <span className="bg-[#0B7A4B]/10 text-[#0B7A4B] px-1.5 py-0.5 rounded text-[10px] font-black">
            All drivers
          </span>
        )}
        {!isClientWide(condKey) && (
          <span className="flex items-center gap-1">
            <span className="font-black">Devices:</span>
            <span className="bg-[#34B7F1]/10 text-[#34B7F1] px-1.5 py-0.5 rounded text-[10px] font-black">
              {/* No devices tagged = every device on the account; for a
                  geofence rule, each geofence's attached devices (or every
                  device when it has none) — alert engine. */}
              {Number(event.device_count || 0) > 0
                ? condKey === "geofence_breach"
                  ? `${event.device_count} + attached`
                  : event.device_count
                : condKey === "geofence_breach"
                  ? "Attached, or all"
                  : "All devices"}
            </span>
          </span>
        )}
        {event.alert_email && (
          <span className="truncate max-w-[160px]" title={event.alert_email}>
            {event.alert_email}
          </span>
        )}
        {event.date_created && (
          <span className="ml-auto shrink-0">
            Created: {event.date_created}
          </span>
        )}
      </div>
    </div>
  );
}

// ── Notification History Tab ────────────────────────────────────────────────

/** `owners`: comma-separated ids the alerts are filed under (client root,
 *  account uid) — see alertOwnerIds. */
function NotificationHistoryTab({ owners }: { owners: string }) {
  const [notifications, setNotifications] = useState<EventNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [filterCondition, setFilterCondition] = useState<string>("all");
  const canPlayback = useCan("track.playback.view");

  const fetchNotifications = useCallback(async () => {
    if (!owners) return;
    setLoading(true);
    setLoadError(null);
    try {
      setNotifications(await getNotificationsForOwners(owners.split(",")));
    } catch (err) {
      // "No alerts yet" and "we couldn't ask" are different things.
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes("No") && msg.toLowerCase().includes("found")) {
        setNotifications([]);
      } else {
        setLoadError(msg || "Couldn't load your alerts.");
      }
    } finally {
      setLoading(false);
    }
  }, [owners]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const filtered = useMemo(() => {
    if (filterCondition === "all") return notifications;
    return notifications.filter((n) => n.condition === filterCondition);
  }, [notifications, filterCondition]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-[var(--brand)] border-t-transparent rounded-full animate-spin" />
          <span className="text-[13px] text-[#667781]">Loading alerts...</span>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="bg-white border border-[#E9EDEF] rounded-xl p-8 text-center">
        <h3 className="font-black text-[15px] text-[#111B21] mb-1">Couldn't load your alerts</h3>
        <p className="text-[12px] text-[#B00020] mb-3">{loadError}</p>
        <button
          type="button"
          onClick={() => void fetchNotifications()}
          className="h-8 px-4 rounded-lg bg-[var(--brand)] text-white text-[12px] font-extrabold border-none cursor-pointer"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Filter bar */}
      <div className="flex items-center gap-2 flex-wrap">
        {["all", "speed_threshold", "geofence_breach", "ignition_change", "device_offline",
          "fuel_issue_flagged", "high_fuel_consumption", "driver_permit_expiry",
          "driver_unauthorised", "low_battery"].map(
          (f) => (
            <button
              key={f}
              onClick={() => setFilterCondition(f)}
              className={`h-7 px-3 rounded-full text-[11px] font-black border cursor-pointer transition-all ${
                filterCondition === f
                  ? "bg-[var(--brand)]/10 border-[var(--brand)]/30 text-[var(--brand)]"
                  : "bg-white border-[#E9EDEF] text-[#667781]"
              }`}
            >
              {f === "all" ? "All" : EVENT_CONDITION_LABELS[f as EventCondition]}
            </button>
          ),
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E9EDEF] rounded-xl p-8 text-center">
          <div className="text-[36px] mb-3">&#128276;</div>
          <h3 className="font-black text-[16px] text-[#111B21] mb-2">No Alerts Yet</h3>
          <p className="text-[13px] text-[#667781]">
            Alerts will appear here when your event rules are triggered by device activity.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((n) => {
            const condKey = n.condition as EventCondition;
            // Built in on the server (permit_reminders.py), not an event rule:
            // about a driver, so no playback, and the value is a full sentence.
            const isPermit = (n.condition as string) === "permit_expiring";
            // Driver rules: the subject is the driver and the value a sentence.
            const isDriverRule = isClientWide(n.condition);
            const driverName = (n.driver_name ?? "").trim();
            const icon = CONDITION_ICONS[condKey] ?? (isPermit ? "\u{1FAAA}" : "?");
            const colorClass = CONDITION_COLORS[condKey] ?? (isPermit
              ? "bg-[#B45309]/15 text-[#B45309] border-[#B45309]/30"
              : "bg-[#667781]/15 text-[#667781] border-[#667781]/30");
            const condLabel = EVENT_CONDITION_LABELS[condKey] ?? (isPermit ? "Driver Permit" : n.condition);

            return (
              <div
                key={n.notification_uid}
                className={`bg-white border rounded-xl px-4 py-3 flex items-start gap-3 transition-all ${
                  n.is_read ? "border-[#E9EDEF]" : "border-[var(--brand)]/40 bg-[var(--brand)]/3"
                }`}
              >
                <span className={`w-8 h-8 rounded-lg border flex items-center justify-center text-[14px] shrink-0 mt-0.5 ${colorClass}`}>
                  {icon}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-black text-[13px] text-[#111B21] truncate">{n.event_name}</span>
                    {!n.is_read && (
                      <span className="w-2 h-2 rounded-full bg-[var(--brand)] shrink-0" />
                    )}
                  </div>
                  <p className="text-[12px] text-[#667781] mb-1">
                    <span className="font-black">{n.device_name || n.device_imei}</span>
                    {n.geozone_name && (
                      <span>
                        {" — "}
                        {n.breach_type === "enter" ? "entered" : "exited"}{" "}
                        <span className="font-black text-[#8B5CF6]">{n.geozone_name}</span>
                      </span>
                    )}
                    {!n.geozone_name && n.trigger_value && (
                      <span> — {isPermit || isDriverRule ? "" : "value: "}{n.trigger_value}</span>
                    )}
                  </p>
                  {driverName && !isPermit && !isDriverRule && (
                    <p className="text-[11px] text-[#0B5E3A] mb-1">
                      Driver: <span className="font-black">{driverName}</span>
                    </p>
                  )}
                  <div className="flex items-center gap-3 text-[10px] text-[#667781]">
                    <span>{n.date_triggered}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-black ${colorClass}`}>
                      {condLabel}
                    </span>
                    {canPlayback && n.device_imei && !isPermit && (
                      <Link
                        to={`/gatehouse?imei=${encodeURIComponent(n.device_imei)}${
                          /^\d{4}-\d{2}-\d{2}/.test(n.date_triggered ?? "") ? `&date=${n.date_triggered.slice(0, 10)}` : ""}`}
                        className="font-black text-[var(--brand)] no-underline hover:underline"
                        title="This vehicle's trips and stops on the alert's day"
                      >
                        Trip history →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── Main Page ───────────────────────────────────────────────────────────────

type EventsTab = "rules" | "history";

export function EventsPage() {
  const { state: authState } = useAuth();
  const [events, setEvents] = useState<DeviceEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [editEvent, setEditEvent] = useState<DeviceEvent | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeviceEvent | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  // ?tab=history opens Alert History (the dashboard's "View all").
  const [params] = useSearchParams();
  const [activeTab, setActiveTab] = useState<EventsTab>(params.get("tab") === "history" ? "history" : "rules");

  const ownerUid =
    authState.accountUid || getCookie("_nvxs_account_uid") || "";
  const accountRoot =
    authState.accountRoot || getCookie("_nvxs_account_root") || ownerUid;
  const accountType =
    authState.accountType || getCookie("_nvxs_account_type") || "";

  const fetchEvents = useCallback(async () => {
    if (!ownerUid) return;
    setLoading(true);
    setError("");
    try {
      const loadLevel = accountType === "service_provider" ? "ussrx" as const : "usri" as const;
      const res = await getEvents(ownerUid, loadLevel);
      setEvents(res.data ?? []);
    } catch (e) {
      // 400 "No Events Found" is expected for empty state
      const msg = e instanceof Error ? e.message : String(e);
      if (msg.includes("No Events Found") || msg.includes("400")) {
        setEvents([]);
      } else {
        setError("Failed to load events.");
      }
    } finally {
      setLoading(false);
    }
  }, [ownerUid, accountType]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  // Filter events by search
  const filteredEvents = events.filter((ev) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      ev.event_name.toLowerCase().includes(q) ||
      ev.description.toLowerCase().includes(q) ||
      ev.condition.toLowerCase().includes(q)
    );
  });

  // KPI stats
  const totalEvents = events.length;
  const conditionCounts = events.reduce<Record<string, number>>((acc, ev) => {
    acc[ev.condition] = (acc[ev.condition] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden">
      <main className="flex-1 min-h-0 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex flex-col gap-3 p-3">

          {/* Header */}
          <div className="bg-white border border-[#E9EDEF] rounded-xl px-4 py-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <span className="font-black text-[18px] text-[#111B21] tracking-wide">
                  EVENTS & ALERTS
                </span>
                <span className="text-[13px] text-[#667781]">
                  — Device monitoring rules & alert configuration
                </span>
              </div>
              {activeTab === "rules" && (
                <GuardedButton
                  permission="events.create"
                  onClick={() => setCreateOpen(true)}
                  className="h-8 px-4 rounded-full bg-[var(--accent)] text-[var(--on-accent)] text-[12px] font-black border-none cursor-pointer hover:brightness-105 whitespace-nowrap"
                >
                  + New Event Rule
                </GuardedButton>
              )}
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-4 gap-3">
            <div className="bg-white border border-[#E9EDEF] rounded-xl p-3">
              <div className="text-[11px] text-[#667781]">Total Rules</div>
              <div className="text-[22px] font-black text-[#111B21] mt-1 leading-tight">{totalEvents}</div>
              <div className="text-[10px] text-[#667781] mt-1">Active event rules</div>
            </div>
            <div className="bg-white border border-[#E9EDEF] rounded-xl p-3">
              <div className="text-[11px] text-[#667781]">Speed Alerts</div>
              <div className="text-[22px] font-black text-[#F97316] mt-1 leading-tight">{conditionCounts["speed_threshold"] ?? 0}</div>
              <div className="text-[10px] text-[#667781] mt-1">Speed threshold rules</div>
            </div>
            <div className="bg-white border border-[#E9EDEF] rounded-xl p-3">
              <div className="text-[11px] text-[#667781]">Geofence Alerts</div>
              <div className="text-[22px] font-black text-[#8B5CF6] mt-1 leading-tight">{conditionCounts["geofence_breach"] ?? 0}</div>
              <div className="text-[10px] text-[#667781] mt-1">Zone breach rules</div>
            </div>
            <div className="bg-white border border-[#E9EDEF] rounded-xl p-3">
              <div className="text-[11px] text-[#667781]">Other Alerts</div>
              <div className="text-[22px] font-black text-[var(--brand)] mt-1 leading-tight">
                {(conditionCounts["ignition_change"] ?? 0) +
                  (conditionCounts["low_battery"] ?? 0) +
                  (conditionCounts["device_offline"] ?? 0)}
              </div>
              <div className="text-[10px] text-[#667781] mt-1">Ignition / Battery / Offline</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white border border-[#E9EDEF] rounded-xl px-1 py-1 flex gap-1">
            <button
              onClick={() => setActiveTab("rules")}
              className={`flex-1 h-9 rounded-lg text-[13px] font-black border-none cursor-pointer transition-all ${
                activeTab === "rules"
                  ? "bg-[var(--brand)] text-white"
                  : "bg-transparent text-[#667781] hover:bg-[#F0F2F5]"
              }`}
            >
              Event Rules
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`flex-1 h-9 rounded-lg text-[13px] font-black border-none cursor-pointer transition-all ${
                activeTab === "history"
                  ? "bg-[var(--brand)] text-white"
                  : "bg-transparent text-[#667781] hover:bg-[#F0F2F5]"
              }`}
            >
              Alert History
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === "rules" ? (
            <>
              {/* Search bar */}
              <div className="bg-white border border-[#E9EDEF] rounded-xl px-4 py-2.5 flex items-center gap-3">
                <span className="text-[14px] text-[#667781]">&#128269;</span>
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search event rules by name, description, or condition..."
                  className="flex-1 h-8 text-[13px] text-[#111B21] placeholder:text-[#667781] outline-none border-none bg-transparent"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-[12px] text-[#667781] cursor-pointer border-none bg-transparent"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Event List */}
              {loading ? (
                <div className="flex-1 flex items-center justify-center py-12">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-3 border-[var(--brand)] border-t-transparent rounded-full animate-spin" />
                    <span className="text-[13px] text-[#667781]">Loading events...</span>
                  </div>
                </div>
              ) : error ? (
                <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 rounded-xl px-4 py-3 text-[13px] text-[#EF4444]">
                  {error}
                  <button
                    onClick={fetchEvents}
                    className="ml-3 text-[12px] font-black underline cursor-pointer border-none bg-transparent text-[#EF4444]"
                  >
                    Retry
                  </button>
                </div>
              ) : filteredEvents.length === 0 ? (
                <div className="bg-white border border-[#E9EDEF] rounded-xl p-8 text-center">
                  <div className="text-[36px] mb-3">&#9889;</div>
                  <h3 className="font-black text-[16px] text-[#111B21] mb-2">
                    {searchQuery ? "No matching events" : "No Event Rules Yet"}
                  </h3>
                  <p className="text-[13px] text-[#667781] mb-4">
                    {searchQuery
                      ? "Try adjusting your search query."
                      : "Create your first event rule to start monitoring your devices for important conditions like speed, geofence breaches, and more."}
                  </p>
                  {!searchQuery && (
                    <GuardedButton
                      permission="events.create"
                      onClick={() => setCreateOpen(true)}
                      className="h-10 px-6 rounded-lg bg-[var(--accent)] text-[var(--on-accent)] text-[13px] font-black border-none cursor-pointer hover:brightness-105"
                    >
                      Create First Event Rule
                    </GuardedButton>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  {filteredEvents.map((ev) => (
                    <EventCard
                      key={ev.event_uid}
                      event={ev}
                      onEdit={setEditEvent}
                      onDelete={setDeleteTarget}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <NotificationHistoryTab owners={alertOwnerIds(accountRoot, ownerUid).join(",")} />
          )}
        </div>
      </main>

      {/* Drawers & Modals */}
      <CreateEventDrawer
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={fetchEvents}
      />
      <EditEventDrawer
        open={!!editEvent}
        event={editEvent}
        onClose={() => setEditEvent(null)}
        onUpdated={fetchEvents}
      />
      <DeleteConfirmModal
        open={!!deleteTarget}
        event={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onDeleted={fetchEvents}
      />
    </div>
  );
}
