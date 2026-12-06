---
slug: previous-reports
title: Find or re-download a previous report
summary: Use Previous Reports on the Reports page to see the reports you made, open their details, and download them or run them again.
asked_as: [where are my old reports, download a report again, report history, I lost the report I downloaded, report still processing, why did my report fail, check report status]
screens:
  - src/features/reports/ReportsPage.tsx
waswa_modules: [Reports]
verified: code
checked_commit: a5889cd
---

Every report you make is listed under **Previous Reports** on the right of
the **Reports** page. You only see the reports you made yourself, newest
first.

## Before you start

- If you don't see **Reports** in the left-hand menu, your role doesn't
  include it — ask your account administrator.

## Steps

1. Click **Reports** in the left-hand menu.
2. Look at **Previous Reports** on the right. Each row shows the report
   **Type**, the **Date** it was made and its **Status**. Click **Refresh**
   to update the list.
3. To see one kind of report only, click its filter above the list, for
   example **Trips (4)**. Click **All** to see every report again. (The
   filters appear when you have more than one kind of report.)
4. Failed reports are hidden at first. If there are any, a line such as "2
   failed reports hidden" appears; click **Show all** to list them. Once
   they are shown, the console offers no button to hide them again; reload
   the page to hide them.
5. In the **Actions** column, click the download arrow to get the report
   again, or the magnifying glass (**View details**) to open **Report
   Details**.

## What the status means

- **Downloaded** — the report was made and downloaded to your computer.
  Clicking the arrow makes the same report again (see below).
- **Completed** — the file is ready; clicking the arrow downloads it.
- **Processing** — the report is still being made. Only older reports can
  show this status. The round-arrow button (**Check status**) refreshes the
  list, but its message always says "Report status: unknown": it can't
  tell you the actual status. Click **Refresh** and read the **Status**
  column instead. The list also refreshes itself every 30 seconds while a
  report is processing.
- **Failed** or **No Data** — the report couldn't be made, or nothing was
  recorded for the chosen vehicles and dates. The download arrow is greyed
  out. Generate a new report with different dates or vehicles.

## Downloading a report again

For a report marked **Downloaded**, the console doesn't keep the file
itself, but it keeps what the report was made with. Clicking the arrow (or
**Re-download Report** in **Report Details**) makes the same report again:
the same vehicles, dates and format (PDF, Excel or Summary workbook), and
the same speed limit, drivers and Summary columns where you chose them. The
message says the report was "downloaded again", and no second row is added
to the list.

The report is built again from the data as it is now, so a change made since
— for example a fuel entry corrected afterwards — shows in the new copy.

Reports made before the console started keeping these settings can't be
made again exactly. For those, the arrow is greyed out, and **Report
Details** says "This report was made before its settings were saved, so it
can't be downloaded again exactly. Make a new one with the form above."

## Report Details

**Report Details** shows the **Report Type**, **Status**, **Date
Generated**, **Request ID** and **File**. For a report whose settings were
kept it also shows the **Period**, the number of **Vehicles** (or
**Drivers**) and any **Speed limit**. It has the button that fits the
status: **Re-download Report**, **Download Report** or **Check Status**. For
a failed report it shows **Report Generation Failed** and the reason. Click
✕ or outside the panel to close it.

## If something goes wrong

- **"No Reports Yet"**: you haven't made a report yet, or none match the
  filter you picked.
- **"Couldn't load your reports"** (and a red bar at the top of the page):
  the list didn't load. Click **Try again** or **Refresh**.
- **"No Reports Yet" and the filters have disappeared**: you had a filter
  picked and the last report of that kind was deleted or hidden. Reload the
  page to see all your reports again.
- **A report you just downloaded isn't in the list**: click **Refresh**. If
  it still isn't there, it wasn't recorded; the file you downloaded is fine,
  but it won't appear in **Previous Reports**.
- **"Report file is not available for download."**: the file for that
  report can't be found. Generate the report again.
- **"This report has no data any more for the vehicles and dates it was
  made with."**: the data the report was made from is no longer there, for
  example because a vehicle was removed. Make a new report with the
  **Generate Report** form.
- **"Could not check report status."**: try again in a moment, or click
  **Refresh**.

## Related

- Generate and download a report
- Delete a report
