---
slug: view-vehicle-day-history
title: See where a vehicle went and parked on a day
summary: Open Track Playback to see a vehicle's trips and parked stops for any day, with the day's driving time, distance and parked time.
asked_as: [where was my car yesterday, trip history, vehicle history for a day, where did my vehicle park, how far did my truck drive today, track report, engine on while parked]
screens:
  - src/features/gatehouse/GatehousePage.tsx
  - src/features/gatehouse/components/DayHistory.tsx
waswa_modules: [Track Report]
verified: code
checked_commit: a5889cd
---

**Track Playback** shows one vehicle's history a day at a time: where it was
parked, the trips it made in between, and the day's totals. From here you can
also replay any trip (see "Replay a trip or a whole day").

## Before you start

- If you don't see **Track Playback** in the left-hand menu, your role doesn't
  include it — ask your account administrator.

## Steps

1. In the left-hand menu, click **Track Playback**.
2. Under **Vehicle**, open the list and select the vehicle. Each vehicle shows
   its name and the last six digits of its IMEI. If your account has more than
   five vehicles, you can type in **Filter vehicles…** above the list to
   narrow it down. (If you only have one vehicle, it is selected for you.)
3. Choose the day. The row of days above the history shows the last seven
   days, with **Today** on the right; click a day to show it.
4. For an older day, click the calendar button at the right end of the row of
   days (**Show another day**) and pick the date. Days in the future can't be
   chosen.
5. Read the day's totals at the top of the history: time spent **driving**,
   **distance** in km, and time **parked**.
6. Scroll the timeline below the totals. It lists, in time order:
   - **Parked** rows (P icon): how long the vehicle stood, and where — the
     name of your geofence if it was inside one, otherwise its coordinates.
   - **Trip** rows (car icon): the trip's duration, distance and top speed
     (for example "max 72 km/h"), and its start and end times.
7. Click a row to show it on the map: a trip is drawn in green over the day's
   route, and a parked row zooms the map to where the vehicle stood.
8. On the map, click a **P** marker to see how long the vehicle was parked
   there, from when to when, and the place.
9. To see the whole day on the map again, click **Show the whole day** above
   the map.

## What the tags on a row mean

- **overnight** — the vehicle was already parked there at midnight.
- **parked now** / **driving now** — this is still going on today.
- **from before 00:00** — the trip started the day before.
- A key badge with a time (for example "12 min") on a parked row is how long
  the engine was on while the vehicle was parked. It is highlighted when the
  engine ran for 5 minutes or more. The badge only appears for vehicles whose
  tracker reports the ignition.

## Opening a vehicle's history from elsewhere

- In **Live Monitoring**, a vehicle's details have a **Trip history** button
  that opens Track Playback on that vehicle for today.
- In **Events & Alerts**, an alert has a **Trip history →** link that opens
  Track Playback on that vehicle for the alert's day.

## If something goes wrong

- **"Nothing recorded on … The unit sent no positions that day."** — the
  tracker sent no positions on that day (for example the vehicle was off, or
  the unit was disconnected). Try another day.
- **"This vehicle's trip history isn't set up yet. Contact support to have it
  added."** — contact support.
- **"Trip history is paused because tracking for this vehicle is blocked. Top
  up or contact support."** — the vehicle's tracking is blocked on your
  account; renew the subscription or contact support.
- **"Trip history could not be loaded. Check your connection and try
  again."** — check your connection and choose the day again.
- **"Couldn't load your vehicles"** (or "Loading your vehicles took too
  long") with **Try again** — the vehicle list didn't load. Click **Try
  again**; if it keeps failing, contact support.
- **"No vehicles on your account yet."** — there are no vehicles to show.
- **The Vehicle list shows "— Select a vehicle —" but the history still shows
  a vehicle** — the text in **Filter vehicles…** hides the vehicle you
  selected. The page still shows that vehicle; clear the filter to see it in
  the list again.
- **A parked place shows coordinates instead of a name** — the vehicle was
  not inside any of your geofences. Places are named from your geofences only.

## Related

- Replay a trip or a whole day
- Replay a vehicle's route for a time range
- Download a trips report from Track Playback
