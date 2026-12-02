---
slug: driver-report
title: Generate a driver report
summary: Download a Driver Registry, Driver Assignments, Driver Compliance, Driver Fuel or Driver Scorecard report for all or some of your drivers.
asked_as: [driver report, driver scorecard, which driver had which vehicle, list of my drivers, drivers with expired permits, driver compliance report, fuel issued per driver, rank my drivers]
screens:
  - src/features/reports/ReportsPage.tsx
waswa_modules: [Reports]
verified: code
checked_commit: a5889cd
---

Driver reports are chosen by driver instead of by vehicle. There are five:

- **Driver Registry** — every registered driver and their details (phone,
  permit, branch, current vehicle, status). Shows drivers as they are today.
- **Driver Assignments** — which vehicles each driver held in the period,
  from when to when, and why it ended.
- **Driver Compliance** — permit expiry, missing details and status for each
  driver, grouped by verdict. Shows drivers as they are today.
- **Driver Fuel** — fuel issued to each driver in the period, with any
  flags.
- **Driver Scorecard** — each driver's score for the period, ranked, with
  their violations.

## Before you start

- If you don't see **Reports** in the left-hand menu, your role doesn't
  include it — ask your account administrator.
- Drivers must be registered in the console first.

## Steps

1. Click **Reports** in the left-hand menu.
2. In **Generate Report**, open **Report Type** and select the driver report
   you want.
3. For **Driver Assignments**, **Driver Fuel** and **Driver Scorecard**, set
   **Start Date** and **End Date**. **Driver Registry** and **Driver
   Compliance** have no dates — the form says "This report shows your
   drivers as they are today, so it needs no dates."
4. Under **Drivers**, leave every driver unticked to include all of them, or
   tick the drivers you want. Type in the search box to find a driver by
   name, phone or employee number. Click **Use all drivers** to clear your
   ticks.
5. Under **Export Format**, click **PDF** or **Excel**. (**Summary** is not
   offered for driver reports.)
6. Click the generate button, for example **Generate Driver Scorecard
   Report**.

## What happens next

The file downloads to your computer and the report is added to **Previous
Reports**. The Excel file has a **Totals** sheet followed by the detailed
sheets.

Re-downloading a driver report from **Previous Reports** makes it again for
the same drivers and dates you chose.

## If something goes wrong

- **"Could not load drivers."** in the driver list: the list didn't load.
  Reload the page and try again.
- **"No drivers registered yet."**: register drivers first.
- **A "No … Data Available" box** appears, for example "None of these
  drivers held a vehicle in this period." or "No fuel was issued to these
  drivers in this period.": there is nothing to report for those drivers and
  dates. Try other drivers or a wider date range.
- **"Driver reports are not available on the server yet."**: driver reports
  aren't switched on for your service. Contact support.

## Related

- Generate and download a report
- Find or re-download a previous report
- Delete a report
