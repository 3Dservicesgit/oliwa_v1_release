---
slug: driver-scorecards
title: See driver scorecards and set scoring rules
summary: Rank your drivers by score over the last 7, 30 or 90 days, see each driver's violations, and choose how many points each violation costs.
asked_as: [driver score, driver ranking, best driver, worst driver, driver behaviour report, driver violations, change scoring points, how is the driver score calculated]
screens:
  - src/features/drivers/DriversPage.tsx
  - src/features/drivers/DriverScoring.tsx
  - src/features/drivers/DriverPanels.tsx
waswa_modules: [Drivers]
verified: code
checked_commit: a5889cd
---

Every driver starts each period at **100** points. Each violation — for
example speeding, a geofence breach, driving with an expired permit, or
flagged fuel — takes off the points set for it in the scoring rules. The
**Scorecards** tab ranks your drivers; the **Scoring rules** tab sets the
points.

## Before you start

- If you don't see **Drivers** in the left-hand menu, your role doesn't
  include it — ask your account administrator.
- Speeding and geofence breaches only count on vehicles that have those alert
  rules set up in **Events & Alerts**.
- Anyone who can see Drivers can see scorecards and rules. Changing the rules
  needs a role that can manage drivers.

## See the ranking

1. In the left-hand menu, click **Drivers**.
2. Click the **Scorecards** tab.
3. Choose the period: **Last 7 days**, **Last 30 days** or **Last 90 days**.
4. Read the totals: **Drivers scored**, **Average score**, **Poor (below
   60)** and **Violations**.
5. Read the table: each driver's rank (**#**), **Score**, **Grade** and
   **Violations** (how many of each, and the points taken off). Drivers who
   did not drive in the period show **Did not drive**.
6. Click a driver to open their details.

## See one driver's scorecard

1. On the **Drivers** tab, click the driver's row (or click them on the
   **Scorecards** tab).
2. In their details, find **Scorecard** and choose the period from the list
   next to it.
3. Read their score, grade and rank (for example "Rank 3 of 12"), the points
   taken off for each kind of violation, and the latest violations with when
   and in which vehicle they happened. Click **Show all …** to see every
   violation.

## Change the scoring rules

1. Click the **Scoring rules** tab.
2. Find the violation in the **Violation** column.
3. In **Points each**, type how many points one violation takes off (a whole
   number from 0 to 100). 0 stops counting that violation.
4. Optional: in **Most per period**, type the most points that violation can
   take off in one period (1 to 100). Leave it empty for **No limit**.
5. Click **Save** on that row.
6. To go back to the standard points for a rule you changed, click **Use
   default** on its row.

## What the badges mean

- **Default** — the rule uses the standard points. **Yours** — you changed it.
- **Not measured yet** — this violation is not counted yet. You can still
  type points for it and click **Save**, but that makes no difference to any
  score: these violations are never taken off.
- **Off** — the rule is set to 0 points.

## If something goes wrong

- **"Points: a whole number from 0 to 100."** — fix the points.
- **"Most per period: 1 to 100, or empty."** — fix the limit, or clear it.
- **"Most per period cannot be less than one violation."** — the limit must
  be at least the points for one violation.
- **Save is greyed out** — you haven't changed anything on that row.
- **"Driver scoring is not available on the server yet."** — scoring is not
  available for your account; contact support.

## Related

- Register or edit a driver
- Record a fuel refill
