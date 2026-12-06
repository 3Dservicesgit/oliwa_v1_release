---
slug: set-fuel-profile
title: Set a vehicle's fuel profile
summary: Tell the console a vehicle's fuel type, tank size and expected km per litre, so its refills are checked for over-consumption.
asked_as: [set fuel consumption, expected fuel consumption, tank capacity, km per litre, fuel tolerance, no fuel profile, fuel settings for a vehicle]
screens:
  - src/features/fuel/FuelPage.tsx
  - src/features/fuel/FuelPanels.tsx
waswa_modules: [Fuel Refill]
verified: code
checked_commit: a5889cd
---

A vehicle's fuel profile is the yardstick its refills are checked against:
what fuel it takes, how big its tank is, and how far it should go on a litre.
Without one, refills are still recorded, but consumption is not checked.

## Before you start

- If you don't see **Fuel Refill** in the left-hand menu, your role doesn't
  include it — ask your account administrator.
- If there are no **Set profile** / **Edit profile** buttons, your role can
  only view fuel records — ask your account administrator.

## Steps

1. In the left-hand menu, click **Fuel Refill**.
2. Click the **Vehicles** tab. Every vehicle is listed; those without one
   show **No fuel profile**.
3. On the vehicle's row, click **Set profile** (or **Edit profile**).
   (You can also click **Set profile** or **Change** under the vehicle in the
   **Record fuel** panel.)
4. Under **Fuel**, click **Diesel** or **Petrol**.
5. Type the **Tank size (litres)** — 1 to 2,000.
6. Type the **Expected km per litre** — from the maker, or measured over a
   few full tanks (above 0, up to 50).
7. Drag **Tolerance** to choose how far consumption may be worse than
   expected before a refill is flagged, from ±5% to ±50% (it starts at ±20%).
8. Click **Save profile**.

## What happens next

- A message confirms "Fuel profile saved for …", and the **Fuel profile**
  column shows the fuel, tank size and tolerance.
- New refills for this vehicle are checked against the profile, and the
  **Vehicles** tab compares its consumption with the expected figure. The
  **Consumption** column doesn't update straight away: click **Refresh** at
  the top to see the new expected figure.
- The panel also says whether the vehicle has a fuel sensor: **Fuel sensor
  ready**, **Fuel sensor needs calibration** or **No fuel sensor**.

## If something goes wrong

- **"Enter the tank size in litres (1 to 2,000)."** — fix the tank size.
- **"Enter a number above 0, up to 50."** — fix the expected km per litre.
- A profile can be changed at any time, but it can't be removed from the
  console.
- If you opened the profile from the **Record fuel** panel, pressing **Esc**
  closes both panels and what you typed in **Record fuel** is lost. Use
  **Cancel** or **✕** instead.

## Related

- Record a fuel refill
- Review a flagged fuel issue
