---
slug: record-fuel-refill
title: Record a fuel refill
summary: Enter a fuel receipt for a vehicle so the console can check it against where the tracker says the vehicle was and how far it drove.
asked_as: [record fuel, add fuel, log fuel, enter fuel receipt, record refuel, fuel issue, add a fuel purchase, upload fuel receipt, fuel entry]
screens:
  - src/features/fuel/FuelPage.tsx
  - src/features/fuel/FuelPanels.tsx
waswa_modules: [Fuel Refill]
verified: code
checked_commit: a5889cd
---

Each time fuel is bought for a vehicle, record it on the **Fuel Refill**
page from the receipt. The console checks every refill against the tracker —
where the vehicle was at that time and how far it has driven since the last
refill — and flags anything that doesn't add up for review.

## Before you start

- If you don't see **Fuel Refill** in the left-hand menu, your role doesn't
  include it — ask your account administrator.
- If there is no **+ Record fuel** button, your role can only view fuel
  records — ask your account administrator.
- For consumption to be checked, the vehicle needs a fuel profile (see "Set a
  vehicle's fuel profile"). You can record fuel without one.

## Steps

1. In the left-hand menu, click **Fuel Refill**.
2. Click **+ Record fuel** at the top right. The **Record fuel** panel opens
   on the right. Fields marked * are required.
   (Or, on the **Vehicles** tab, click **Record fuel** on the vehicle's row:
   the vehicle is then already chosen.)
3. Under **Vehicle**, choose the vehicle. Vehicles without a fuel profile
   show "— no fuel profile". Once chosen, the vehicle's profile is shown
   below, with a link to **Change** it or **Set profile**.
4. Under **Driver (optional)**, check the driver. If a driver is assigned to
   the vehicle, they are filled in for you. Leave it as **Not known** if you
   don't know: the driver assigned to the vehicle at that time is used, if
   any.
5. Under **Date and time on the receipt**, enter when the fuel was bought.
6. Under **Fuel**, click **Diesel** or **Petrol**. It is set from the
   vehicle's profile when there is one.
7. Type the **Vol** (litres) and the **Price per litre**. The **Total** is
   worked out for you.
8. Optional: type the **Odometer reading**.
9. Type the **Location** — the fuel station. Locations already recorded are
   suggested as you type.
10. Under **Paid by**, click **Fuel card**, **Cash**, **Credit account** or
    **Mobile money**.
11. Optional: type the **Receipt number** and **Voucher number**.
12. Optional: under **Receipt photo**, choose a photo of the receipt (JPEG,
    PNG or WebP, up to 5 MB).
13. Optional: add **Notes**.
14. Click **Record fuel**. While the refill is checked, the button shows
    "Checking against the tracker…".

## What happens next

- The new fuel issue opens, with a message confirming the volume and total.
- **What the checks found** shows the result: "Everything matched.", or
  warnings that need a look. A refill with a problem is marked **Needs
  review** (see "Review a flagged fuel issue").
- **Tracker** shows where the vehicle was at the receipt's time.
- When there is an earlier refill, **Consumption since the last full tank**
  shows the distance, litres and km per litre. Every refill counts as a full
  tank, so consumption is measured from one refill to the next.
- The issue appears on the **Issues** tab, and the **Spent**, **Issued** and
  **To review** totals update.

## If something goes wrong

- **"Check the highlighted fields."** — a field outlined in red has a problem;
  the message under it says what (for example "Choose the vehicle.", "Enter
  the volume.", "Enter the location.", "That time is in the future.").
- **A message under Price per litre shows a range** — the price is outside
  the range the console accepts; check the figure on the receipt.
- **"More than this vehicle's … tank holds."** — the volume is more than the
  tank size in the vehicle's fuel profile. Check the receipt; you can still
  record it.
- **"Issue recorded, but the receipt photo was not: …"** — the refill was
  saved; open it and click **Add photo** under **Receipt photo** to try again.
- **"Couldn't load your drivers"** under **Driver (optional)** — only
  **Not known** is listed. Click **Try again**, or leave it as **Not known**
  (the driver assigned to the vehicle at that time is used).
- **"Couldn't load your earlier locations"** under **Location** — no
  suggestions appear, but you can type the location. Click **Try again** to
  reload them.
- **The Record fuel panel closed and what you typed is gone** — pressing
  **Esc** while the fuel profile panel is open on top of it closes both
  panels. Close the fuel profile panel with **Cancel** or **✕** instead.
- **A refill was entered wrongly** — fuel issues can't be edited. Void the
  wrong one (see "Review a flagged fuel issue") and record it again.
- **"Fuel Refill is not available on the server yet."** — the Fuel Refill
  feature is not available for your account; contact support.

## Related

- Review a flagged fuel issue
- Set a vehicle's fuel profile
- Assign a driver to a vehicle
