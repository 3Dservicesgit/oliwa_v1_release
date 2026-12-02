---
slug: change-driver-status
title: Suspend, deactivate or delete a driver
summary: Mark a driver suspended, blacklisted or inactive, reactivate them, or delete a driver who has never driven.
asked_as: [remove a driver, delete driver, suspend driver, blacklist driver, deactivate driver, driver left the company, reactivate driver, why can't I delete a driver]
screens:
  - src/features/drivers/DriversPage.tsx
  - src/features/drivers/DriverPanels.tsx
waswa_modules: [Drivers]
verified: code
checked_commit: a5889cd
---

A driver's status says whether they may drive for you. Drivers who have
driven or been issued fuel stay on record, so instead of deleting them you
change their status.

| Status | Meaning |
|---|---|
| **Active** | Can be put in a vehicle. |
| **Suspended** | Temporarily off the road. |
| **Blacklisted** | Must not drive for you again. |
| **Inactive** | No longer driving for you. |

## Before you start

- If you don't see **Drivers** in the left-hand menu, your role doesn't
  include it — ask your account administrator.
- If a driver's details have no **Status** section, your role can only view
  drivers — ask your account administrator.

## Change a driver's status

1. In the left-hand menu, click **Drivers**.
2. Click the driver's row. Their details open on the right.
3. Under **Status**, click the new status: **Active**, **Suspended**,
   **Blacklisted** or **Inactive**. (The current status is highlighted.)
4. In the dialog, optionally type a **Reason**.
5. Click the button to confirm (**Suspended**, **Blacklisted**, **Inactive**,
   or **Reactivate**).

## Delete a driver

Only drivers who have never been in a vehicle and never been issued fuel can
be deleted.

1. Open the driver's details as above.
2. Under **Status**, click **Delete**.
3. In the dialog, click **Delete**. The driver is removed completely; this
   cannot be undone.

## What happens next

- A message confirms it, for example "Jane Nakato is now suspended."
- A driver who is suspended, blacklisted or made inactive also leaves the
  vehicle they were in.
- The reason you typed shows in their details as "Reason: …".
- You can filter the driver list by status with the **All statuses** list
  next to the search box.

## If something goes wrong

- **There is no Delete button** — the driver has driven a vehicle or been
  issued fuel. The console says: "Drivers who have driven a vehicle or been
  issued fuel stay in the record and cannot be deleted. Mark them inactive
  instead."
- **The driver's details closed while the dialog was open** — pressing
  **Esc** closes the dialog and the details together, and the reason you
  typed is lost. Use **Cancel** in the dialog instead.
- **The dialog shows an error and stays open** — read the message, then try
  again or click **Cancel**.

## Related

- Register or edit a driver
- Assign a driver to a vehicle
