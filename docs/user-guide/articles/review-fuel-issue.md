---
slug: review-fuel-issue
title: Review a flagged fuel issue
summary: Find fuel refills that need review, see what the checks found, close the review as explained or a confirmed loss, or void a wrong entry.
asked_as: [fuel theft, suspicious fuel, fuel needs review, void a fuel entry, delete fuel record, fuel spending this month, fuel per driver, fuel consumption per vehicle, view fuel records]
screens:
  - src/features/fuel/FuelPage.tsx
  - src/features/fuel/FuelPanels.tsx
waswa_modules: [Fuel Refill]
verified: code
checked_commit: a5889cd
---

When a refill doesn't match what the tracker saw — for example the vehicle
was somewhere else at the receipt's time, or it used more fuel than its
profile expects — the issue is marked **Needs review**. Someone then finds
out what happened and closes the review.

## Before you start

- If you don't see **Fuel Refill** in the left-hand menu, your role doesn't
  include it — ask your account administrator.
- Anyone who can see Fuel Refill can look at the records. Closing a review,
  voiding an issue or adding a receipt photo needs a role that can manage
  fuel.

## Find the issues to review

1. In the left-hand menu, click **Fuel Refill**.
2. Set the period with **From** and **To** at the top. It starts as this
   month. Click **Refresh** to load it again.
3. Read the totals: **Spent**, **Issued** and **To review**. A notice below
   them shows how much fuel was above what the distance driven needs, when
   there is any.
4. On the **Issues** tab (it shows how many are to review), choose **Needs
   review** in the list next to the search box. The other choices are **All
   issues** (every issue except voided ones), **Reviewed** and **Voided**.
5. Optional: type in **Search vehicle, driver, location, receipt or
   voucher…** to narrow the list.
6. Click an issue's row. The **Fuel issue** panel opens on the right.

## Close a review

1. In the **Fuel issue** panel, read **What the checks found**: warnings
   (⚠) are what made it need review; notes (ℹ) are for information.
2. Check **Receipt**, **Tracker** (where the vehicle was at that time) and,
   if shown, **Consumption since the last full tank**.
3. Click **Review**.
4. In the **Close the review** dialog, choose **Explained** (there is a good
   reason, such as fuel for a generator or a receipt typed wrongly) or
   **Confirmed loss** (the fuel was not used for this vehicle).
5. Type **What was found** (at least 3 characters).
6. Click **Close review**.

## Void a wrong entry

Use this for a receipt entered by mistake. Fuel issues can't be edited or
deleted; a voided issue is kept for the record but left out of totals and
checks.

1. Open the issue.
2. Click **Void issue** at the bottom of the panel.
3. Type the **Reason** (at least 3 characters).
4. Click **Void issue** in the dialog.

## Add or replace the receipt photo

1. Open the issue.
2. Under **Receipt photo**, click **Add photo** (or **Replace photo**) and
   choose a JPEG, PNG or WebP picture up to 5 MB.

## Other views

- **Vehicles** tab — each vehicle's fuel this period, its consumption in km
  per litre against what is expected, fuel above expected, and its fuel
  profile.
- **Drivers** tab — each driver's issues, litres, cost and how many were
  **Flagged**.

## What happens next

- A closed review shows **Explained** or **Confirmed loss** with the date and
  your note, and the **To review** count goes down.
- A voided issue shows **Voided** and the reason, and is only listed under
  **Voided**.

## Limits

- The **Issues** tab lists at most the 200 newest issues in the period
  (voided ones included). If the period has more, the older ones are not
  listed and the console does not say so. The **Needs review**, **Reviewed**
  and **Voided** choices, the search and the "to review" count on the tab
  only cover those 200; the **Spent**, **Issued** and **To review** totals
  still count every issue. To see older issues, set a shorter period with
  **From** and **To**.

## If something goes wrong

- **There is no Review button** — the issue doesn't need review, it is
  already reviewed, or your role can only view fuel records.
- **"Enter the what was found (at least 3 characters)."** or **"Enter the
  reason (at least 3 characters)."** — type a longer note.
- **"The tracker had no position near that time."** — the tracker sent no
  position around the receipt's time, so the place could not be checked.

## Related

- Record a fuel refill
- Set a vehicle's fuel profile
- See driver scorecards and set scoring rules
