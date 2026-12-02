---
slug: generate-report
title: Generate and download a report
summary: Pick a report type, vehicles and dates on the Reports page and download it straight to your computer as a PDF or Excel file.
asked_as: [download a trip report for last week, get a trips report, export a report to excel, download a report as pdf, how do I get a report for my vehicles, run a parking report, idling report, night driving report, geofence breach report]
screens:
  - src/features/reports/ReportsPage.tsx
  - src/features/reports/speedLimit.ts
waswa_modules: [Reports]
verified: code
checked_commit: a5889cd
---

The **Reports** page builds a report from your vehicles' recorded history and
downloads it to your computer straight away. Use it for trip lists, parking
and idling, night driving, geofence breaches, fuel and driver reports.

## Before you start

- If you don't see **Reports** in the left-hand menu, your role doesn't
  include it — ask your account administrator.
- Your browser must be allowed to download files from the console.

## Steps

1. Click **Reports** in the left-hand menu.
2. In the **Generate Report** panel on the left, open **Report Type** and
   select the report you want, for example **Trips**, **Parking**,
   **Idling**, **Night Driving**, **Geofence Breach** or **Fuel Level**.
   (Overspeeding, the fuel reports and the driver reports have extra
   options — see the related articles.)
3. Set **Start Date** and **End Date**. They start as the last seven days,
   ending today.
4. Under **Devices**, tick each vehicle to include. Type in **Search
   devices...** to find a vehicle by name or number, or click **Select All**
   to tick every vehicle in the list (click **Deselect All** to clear them).
   With a search typed, **Select All** ticks only the matching vehicles and
   clears any others you ticked earlier, and **Deselect All** clears every
   tick, including vehicles hidden by the search. Check the **Devices (…
   selected)** count before you generate.
5. Under **Export Format**, click **PDF** or **Excel**. (**Summary** makes a
   customisable Excel workbook — see "Build a Summary report workbook".)
6. Click the button at the bottom of the panel, which names the report, for
   example **Generate Trips Report**. The button stays greyed out until at least one vehicle is
   ticked.

## What happens next

- The button shows **Generating...** while the data is collected, then the
  file downloads to your computer and a message says, for example, "Trips
  report downloaded successfully!".
- The PDF lists each vehicle under its own heading. The Excel file puts each
  vehicle on its own sheet.
- The report is also added to **Previous Reports** on the right, marked
  **Downloaded**.
- The report is not shown on screen inside the console; open the downloaded
  file to read it.

## If something goes wrong

- **A yellow "No … Data Available" box appears** under the button: nothing
  was recorded for those vehicles in those dates. The box suggests what to
  try, usually a wider date range or other vehicles. Click **Dismiss** to
  close it.
- **"No devices found for your account."** in the vehicle list: no vehicles
  are linked to your account. Contact support.
- **A red bar at the top of the page with Try again**: your vehicles or
  your previous reports could not be loaded; the bar says which. Click
  **Try again**.
- **The file downloaded but the report isn't in Previous Reports**: click
  **Refresh**. If it still isn't listed, it wasn't recorded; the downloaded
  file is fine.
- **"Date format error. Please check the selected date range and try
  again."**: choose the dates again and retry.
- **A red message saying the report is not available on the server, or the
  server needs to be updated**: that report type is not working on the
  server. Contact support.
- **Nothing downloads, but the success message appears**: check whether your
  browser blocked the download.

## What the web console can't do

- It can't schedule reports or email them automatically; each report is made
  when you click the generate button.
- It doesn't offer CSV or Word files — only **PDF**, **Excel** and the Excel
  **Summary** workbook.
- It doesn't show the report on screen; you read it in the downloaded file.

## Related

- See overspeeding by vehicle
- Build a Summary report workbook
- Generate a driver report
- Generate a fuel report
- Find or re-download a previous report
- Delete a report
