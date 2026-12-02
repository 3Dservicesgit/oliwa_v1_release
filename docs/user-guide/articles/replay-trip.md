---
slug: replay-trip
title: Replay a trip or a whole day
summary: Play back a vehicle's trip, or its whole day, on the map with speed, distance and stops, and control the playback.
asked_as: [replay yesterday's trip, replay a trip, play back a trip, track playback, replay route, watch where the car went, history playback, playback speed, speed during a trip]
screens:
  - src/features/gatehouse/GatehousePage.tsx
  - src/features/gatehouse/components/DayHistory.tsx
  - src/features/gatehouse/components/Playback.tsx
waswa_modules: [Track Report]
verified: code
checked_commit: a5889cd
---

In **Track Playback** you can replay one trip, or everything the vehicle did
in a day, as a moving vehicle on the map. The route is coloured by speed, and
a panel under the map shows the speed, distance and place at each moment.

## Before you start

- If you don't see **Track Playback** in the left-hand menu, your role doesn't
  include it — ask your account administrator.

## Steps

1. In the left-hand menu, click **Track Playback**.
2. Under **Vehicle**, select the vehicle.
3. Click the day in the row of days (or use the calendar button at the right
   end of the row for an older day).
4. Start the replay:
   - **One trip:** in the timeline, click the round play button on the
     trip's row (**Play this trip**).
   - **The whole day:** click **Play the whole day** above the map.
5. The replay starts on its own. The map shows the route coloured by speed,
   arrows for the direction of travel, a green dot at the start and a red dot
   at the end, and the vehicle moving along it.
6. Read the figures under the map: **DISTANCE**, **MAX SPEED**, **STOPS** and
   **DURATION** for what is playing; **SPEED NOW** and **DRIVEN** (distance
   so far, of the total) for the moment shown; and the place — the name of
   your geofence if the vehicle is inside one, otherwise the coordinates.
7. To pause or continue, click the play/pause button (**Pause** / **Play**).
8. To jump to the previous or next stop, click **Previous stop** or **Next
   stop** on either side of the play button.
9. To go faster or slower, choose from the **Playback speed** list: **×60**,
   **×120 (normal)**, **×480** or **×1000**.
10. To move to any moment, click or drag along the speed chart (**Speed ·
    drag to move through the trip**). Playback pauses there; click play to
    continue. You can also click the chart and use the left and right arrow
    keys (hold Shift for bigger steps).
11. When you are done, click **Back to the day** above the map.

## Moving around the map while it plays

- The map follows the vehicle. If you drag the map, it stops following; click
  **Follow vehicle** to follow it again.
- Click **Fit route** to see the whole route that is playing.

## Speed colours

The legend under the speed chart shows what the route colours mean, in km/h:
**under 40**, **40–60**, **60–80**, **80–100** and **100+**.

## If something goes wrong

- **There is no play button on a row** — only trips can be played, not
  parked rows. To see a parked stop, click the row instead.
- **Play the whole day is greyed out** — the vehicle has too few positions
  that day to replay.
- **"This trip is long, so it is shown from … Pick a shorter window to see
  the start."** — very long histories are cut down to the most recent part.
  Use a time range instead (see "Replay a vehicle's route for a time range").
- **"Part of this trip could not be loaded, so its start may be missing. Try
  again, or pick a shorter window."** — choose the day again, or replay a
  shorter time range.
- **SPEED NOW shows "—"** — the tracker reported a speed that can't be right
  at that moment, so it is not shown.

## Related

- See where a vehicle went and parked on a day
- Replay a vehicle's route for a time range
- Download a trips report from Track Playback
