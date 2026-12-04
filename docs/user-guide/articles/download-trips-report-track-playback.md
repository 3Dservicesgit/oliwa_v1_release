---
slug: download-trips-report-track-playback
title: Download a trips report from Track Playback
summary: Download the Trips report as PDF or Excel for the vehicle and day (or replay dates) you are looking at in Track Playback.
asked_as: [export trip history, download trips as excel, print trip history, trip report pdf, save the playback]
screens:
  - src/features/gatehouse/GatehousePage.tsx
waswa_modules: [Track Report, Reports]
verified: code
checked_commit: a5889cd
---

While you look at a vehicle's day in **Track Playback**, you can download the
**Trips report** for that vehicle and those dates without going to
**Reports**.

## Before you start

- You need both **Track Playback** and **Reports** in your role. If the
  **Trips report** button doesn't appear above the map, your role doesn't
  include reports — ask your account administrator.
- The button only appears once a vehicle is selected and the day has trips or
  stops (or a replay is open).

## Steps

1. In the left-hand menu, click **Track Playback**.
2. Under **Vehicle**, select the vehicle and choose the day.
3. Above the map, click **Trips report**.
4. Click **PDF** or **Excel**. The file downloads to your computer.

## What happens next

- The report covers the day you are looking at. If a replay is open (a trip,
  the whole day or a time range), it covers the dates of that replay, as
  whole days: the times of a time range are not used, so the report can't
  cover only part of a day.
- A message above the map confirms the download, for example "Trips report
  downloaded (PDF)." Click **×** to close it.

## If something goes wrong

- **"No trips recorded for these dates."** — there are no trips to report for
  that vehicle on those dates.
- **"Could not build the trips report. Try again."** — click **Trips report**
  and choose the format again.

## Related

- See where a vehicle went and parked on a day
- Replay a trip or a whole day
