---
slug: fuel-report
title: Generate a fuel report
summary: Download a fuel report — Fuel Issuance & Expenditure, Fuel Consumption & Performance, Fuel Exceptions or Fuel Level — for the vehicles and dates you choose.
asked_as: [fuel report, how much fuel did we buy, fuel consumption report, km per litre report, fuel expenditure report, suspicious fuel receipts, fuel level report, fuel sensor report]
screens:
  - src/features/reports/ReportsPage.tsx
waswa_modules: [Reports]
verified: code
checked_commit: a5889cd
---

There are four fuel reports on the **Reports** page:

- **Fuel Issuance & Expenditure** — every fuel receipt recorded for the
  vehicles in **Fuel Refill**: date, driver, volume, price, cost, how it was
  paid, receipt and voucher, and location.
- **Fuel Consumption & Performance** — kilometres per litre measured between
  full tanks, compared with the expected figure, and any excess fuel.
- **Fuel Exceptions** — receipts the checks flagged, what was found, and how
  each was reviewed.
- **Fuel Level** — fuel level at the start and end of each trip, from the
  vehicle's fuel sensor.

The first three are built from fuel recorded in **Fuel Refill**, so they
work for vehicles without a fuel sensor. **Fuel Level** needs a fuel sensor.

## Before you start

- If you don't see **Reports** in the left-hand menu, your role doesn't
  include it — ask your account administrator.
- For **Fuel Consumption & Performance**, each vehicle needs at least two
  full-tank receipts in the period.

## Steps

1. Click **Reports** in the left-hand menu.
2. In **Generate Report**, open **Report Type** and select the fuel report
   you want.
3. Set **Start Date** and **End Date**.
4. Under **Devices**, tick the vehicles to include (or click **Select
   All**).
5. Under **Export Format**, click **PDF**, **Excel** or **Summary** (see
   "Build a Summary report workbook").
6. Click the generate button, for example **Generate Fuel Exceptions
   Report**.

## What happens next

The file downloads to your computer and the report is added to **Previous
Reports**. In the Issuance, Consumption and Exceptions reports, each vehicle
has its own section, and the Excel file starts with a **Totals** sheet.

## If something goes wrong

A **"No … Data Available"** box explains what is missing:

- Fuel Issuance & Expenditure: "No fuel was recorded in Fuel Refill for these
  vehicles in this period. Record refills under Fuel Refill first."
- Fuel Consumption & Performance: "Consumption is measured between two full
  tanks: these vehicles need at least two full-tank receipts in this
  period."
- Fuel Exceptions: "The checks flagged nothing for these vehicles in this
  period."
- Fuel Level: "This could mean no fuel level changes were recorded for these
  devices. Try a wider date range or check that fuel sensors are active."

If you see **"Fuel reports are not available on the server yet."**, these
reports aren't switched on for your service — contact support.

## Related

- Generate and download a report
- Build a Summary report workbook
- Find or re-download a previous report
- Delete a report
