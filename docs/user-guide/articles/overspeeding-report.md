---
slug: overspeeding-report
title: See overspeeding by vehicle
summary: Generate an Overspeeding report that lists every stretch of driving above a speed you choose, vehicle by vehicle, for up to 31 days.
asked_as: [overspeeding report, which vehicles were speeding, speeding report for last month, show me who drove over 80, speed violations report, change the speed limit on the report]
screens:
  - src/features/reports/ReportsPage.tsx
  - src/features/reports/speedLimit.ts
waswa_modules: [Reports]
verified: code
checked_commit: a5889cd
---

The **Overspeeding** report lists every stretch of driving above a speed you
choose, grouped by vehicle. You can pick any speed — it does not have to
match your speed alert settings.

## Before you start

- If you don't see **Reports** in the left-hand menu, your role doesn't
  include it — ask your account administrator.
- An overspeeding report can cover **31 days or fewer** at a time.

## Steps

1. Click **Reports** in the left-hand menu.
2. In **Generate Report**, open **Report Type** and select **Overspeeding**.
3. Set **Start Date** and **End Date** (31 days or fewer).
4. Under **Speed Limit**, click one of the ready-made speeds — **30 km/h**,
   **40 km/h**, **50 km/h**, **60 km/h**, **80 km/h**, **100 km/h** or
   **120 km/h** — or type any speed from 1 to 300 in the box next to them.
   It starts at 80 km/h. The line underneath confirms the speed you chose.
5. Under **Devices**, tick the vehicles to include (or click **Select
   All**).
6. Under **Export Format**, click **PDF**, **Excel** or **Summary**.
7. Click **Generate Overspeeding Report**.

## What happens next

The file downloads to your computer and the report is added to **Previous
Reports**.

- In the PDF, each vehicle has its own heading, followed by a table with
  **Date**, **Start**, **End**, **Duration**, **Top Speed**, **Speed
  Limit**, **Location** and **GPS Coordinates**.
- In the Excel file, each vehicle is on its own sheet, with an extra **Over
  By** column showing how far above the limit it went.
- With **Summary**, you get a workbook with an overall **Statistics** sheet
  (for example **Event Count**, **Max Speed Recorded**, **Avg Overspeed** per
  vehicle) and a detail sheet — see "Build a Summary report workbook".

Re-downloading an Overspeeding report from **Previous Reports** makes it
again with the same speed limit, vehicles and dates.

## If something goes wrong

- **"Enter a speed from 1 to 300 km/h."**: the speed box is empty or out of
  range. Type a number from 1 to 300.
- **"Pick 31 days or fewer for an overspeeding report."**: shorten the date
  range, or run one report per month.
- **"No Overspeeding Data Available"** with "No vehicle went over … km/h
  during this period. Try a lower speed or a wider date range.": none of the
  selected vehicles went above that speed in those dates.

## Related

- Generate and download a report
- Build a Summary report workbook
- Find or re-download a previous report
- Delete a report
