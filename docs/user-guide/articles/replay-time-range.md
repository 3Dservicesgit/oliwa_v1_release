---
slug: replay-time-range
title: Replay a vehicle's route for a time range
summary: Play back where a vehicle went between any two dates and times, up to 31 days, in Track Playback.
asked_as: [playback between two times, replay last hour, route for working hours, history for several days, replay from monday to friday, custom date range playback]
screens:
  - src/features/gatehouse/GatehousePage.tsx
  - src/features/gatehouse/components/DayHistory.tsx
  - src/features/gatehouse/components/Playback.tsx
waswa_modules: [Track Report]
verified: code
checked_commit: a5889cd
---

Besides whole days and single trips, **Track Playback** can replay any time
range you choose — the last hour, working hours, or several days in a row.

## Before you start

- If you don't see **Track Playback** in the left-hand menu, your role doesn't
  include it — ask your account administrator.

## Steps

1. In the left-hand menu, click **Track Playback**.
2. Under **Vehicle**, select the vehicle.
3. Click **Time range** at the left of the row of days. The **Play a time
   range** form opens.
4. Under **Start**, choose the start date and time. The dates start as
   today, not the day shown in the row of days.
5. Under **End**, choose the end date and time. Dates after today can't be
   chosen.
6. Or click a shortcut to fill in the times:
   - **Whole day** — sets the start time to 00:00 and the end time to 23:59.
   - **Last hour** — the last 60 minutes up to now.
   - **Working hours** — sets the start time to 08:00 and the end time to
     17:00.

   **Whole day** and **Working hours** only change the times, not the dates.
   A range over several days is always one continuous stretch: with
   **Working hours** from Monday to Friday, the replay runs from 08:00 on
   Monday to 17:00 on Friday, nights included. The console can't replay only
   the working hours of each day; replay each day separately instead.
7. Click **Play this range**. The replay starts on the map, with the same
   figures and controls as a trip replay (see "Replay a trip or a whole day").
8. To close the form, click **Time range** again, or click a day.

## Limits

- A range can be at most 31 days.
- Very long histories are cut down to the most recent part; a notice above
  the map says from when the replay is shown. Choose a shorter range to see
  the start.

## If something goes wrong

- **"Choose a start and an end date."** — fill in both dates.
- **"The end date and time must be after the start."** — correct the end, or
  the start.
- **"Pick a window of 31 days or less to play back a trip."** — shorten the
  range.
- **"Nothing recorded in this time range."** — the tracker sent no usable
  positions in that time. Try a wider range.
- **"Trip history could not be loaded. Check your connection and try
  again."** — check your connection and click **Play this range** again.
- **Play this range is greyed out** — select a vehicle first.

## Related

- Replay a trip or a whole day
- See where a vehicle went and parked on a day
- Download a trips report from Track Playback
