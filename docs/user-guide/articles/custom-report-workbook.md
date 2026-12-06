---
slug: custom-report-workbook
title: Build a Summary report workbook
summary: Choose the Summary format to download an Excel workbook with a cover sheet, per-vehicle totals and the columns you pick.
asked_as: [summary report, customise report columns, choose which columns are in the report, report with totals per vehicle, total distance per vehicle, excel workbook with statistics]
screens:
  - src/features/reports/ReportsPage.tsx
waswa_modules: [Reports]
verified: code
checked_commit: a5889cd
---

The **Summary** format makes an Excel workbook instead of a plain list. You
choose which sheets it has and which columns appear, so you can get totals
per vehicle (such as total distance or number of events) alongside the
detailed rows.

Summary is offered for vehicle reports such as **Trips**, **Overspeeding**,
**Parking**, **Idling**, **Night Driving**, **Geofence Breach**, **Fuel
Level** and the fuel reports. It is not offered for the driver reports.

## Before you start

- If you don't see **Reports** in the left-hand menu, your role doesn't
  include it — ask your account administrator.

## Steps

1. Click **Reports** in the left-hand menu.
2. In **Generate Report**, select the **Report Type**, set **Start Date**
   and **End Date**, and tick the vehicles under **Devices**.
3. Under **Export Format**, click **Summary**. A **Customize Summary Report**
   box opens below.
4. Under **Sheets to Include**, tick the sheets you want:
   - **Cover** — report metadata & info
   - **Statistics** — per-device aggregates
   - **Detail** — detailed data rows
5. Under **Statistics Columns**, tick the totals to include. The usual ones
   are already ticked; click **Select All** or **Deselect All** to change
   them all at once.
6. Under **Detail Columns**, tick the columns for the detailed rows in the
   same way.
7. Click the generate button, for example **Generate Trips Report**.

The columns on offer change with the report type. For example, a **Trips**
summary offers **Trip Count**, **Total Distance (km)**, **Average Speed
(km/h)** and **Top Speed (km/h)**; an **Overspeeding** summary offers
**Event Count**, **Max Speed Recorded** and **Avg Overspeed**.

## What happens next

The workbook downloads to your computer, a message says, for example, "Trips
summary report downloaded!", and the report is added to **Previous
Reports**.

- A sheet is only made if at least one of its columns is ticked. If you
  tick **Statistics** but untick every **Statistics Columns** box, the
  workbook has no Statistics sheet, even though the **Cover** still lists
  it.
- The **Cover** sheet's **Group** line always says "All Devices", even when
  you picked only some vehicles.
- Re-downloading a Summary report from **Previous Reports** gives the same
  workbook again, with the same sheets and columns.

## If something goes wrong

- **"Please select at least one column for the summary report."**: tick at
  least one column.
- **"Please enable at least one data sheet (Statistics or Detail)."**: a
  workbook with only the **Cover** sheet can't be made; tick **Statistics**
  or **Detail**.
- **"Failed to generate the summary report. Please try again."**: none of
  the ticked sheets had a ticked column. Tick at least one column under
  each sheet you include.
- **A "No … Summary Data Available" box** appears: nothing was recorded for
  those vehicles in those dates. Try a wider date range.

## Related

- Generate and download a report
- See overspeeding by vehicle
- Find or re-download a previous report
- Delete a report
