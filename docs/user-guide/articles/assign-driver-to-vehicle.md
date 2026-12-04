---
slug: assign-driver-to-vehicle
title: Assign a driver to a vehicle
summary: Put a driver in a vehicle, move them to another vehicle, or take them out, and see which vehicles they have driven.
asked_as: [link driver to vehicle, attach driver to car, change a driver's vehicle, remove driver from vehicle, unassign driver, who is driving this vehicle, driver vehicle history]
screens:
  - src/features/drivers/DriversPage.tsx
  - src/features/drivers/DriverPanels.tsx
waswa_modules: [Drivers]
verified: code
checked_commit: a5889cd
---

Each driver can be in one vehicle at a time, and each vehicle has one driver
at a time. You set this from the driver's details on the **Drivers** page.

## Before you start

- If you don't see **Drivers** in the left-hand menu, your role doesn't
  include it — ask your account administrator.
- If the **Assign vehicle** button doesn't appear in a driver's details, your
  role can only view drivers — ask your account administrator.
- The driver must be **Active** and their permit must not have expired.

## Assign a driver

1. In the left-hand menu, click **Drivers**.
2. Click the driver's row. Their details open on the right.
3. Under **Vehicle**, click **Assign vehicle** (or **Change vehicle** if they
   are already in one).
4. Type part of the vehicle's name or IMEI in **Choose a vehicle — search
   name or IMEI…** to narrow the list.
5. Click the vehicle.
6. In the dialog, check what will happen and click **Assign**. If the driver
   was in another vehicle, they leave it. If another driver was in this
   vehicle, that driver is taken out of it.

## Take a driver out of their vehicle

1. In the driver's details, under **Vehicle**, click **Unassign**.
2. In the dialog, click **Unassign**. The vehicle has no driver until you
   assign another.

## What happens next

- A message confirms the change, for example "Jane Nakato is now driving
  UBA 123X." or "Jane Nakato is no longer assigned to a vehicle."
- The driver list shows the vehicle in the **Vehicle** column (or **Not
  assigned**), and the **In a vehicle** count at the top updates.
- **Vehicle history** at the bottom of the driver's details lists every
  vehicle they have been in, from when to when, and why it ended (for example
  **Moved to another vehicle**, **Another driver took over**, **Unassigned**).
  The current vehicle is marked **Now**.

## If something goes wrong

- **Assign vehicle is greyed out** — the message under it says why: "This
  driver is suspended." (or blacklisted, or inactive), or "This driver's
  permit has expired." Reactivate the driver, or update the permit expiry
  date with **Edit details**.
- **The vehicle is greyed out in the list** — it is the driver's current
  vehicle.
- **"No vehicles found."** — nothing matches what you typed; clear the search.

## Related

- Register or edit a driver
- Suspend, deactivate or delete a driver
