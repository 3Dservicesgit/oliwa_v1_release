---
slug: register-driver
title: Register or edit a driver
summary: Add a driver with their phone, driving permit and optional iButton tag and photo, or change a driver's details later.
asked_as: [add a driver, create driver, new driver, edit driver details, update driver permit, add driver photo, add ibutton tag, change driver phone number]
screens:
  - src/features/drivers/DriversPage.tsx
  - src/features/drivers/DriverPanels.tsx
waswa_modules: [Drivers]
verified: code
checked_commit: a5889cd
---

The **Drivers** page keeps the people who drive your vehicles: their contact
details, driving permit, status and which vehicle they are in. Register a
driver once, then assign them to a vehicle.

## Before you start

- If you don't see **Drivers** in the left-hand menu, your role doesn't
  include it — ask your account administrator.
- If you can see the drivers but there is no **+ Register driver** button,
  your role can only view drivers. Ask your account administrator for a role
  that can manage them.
- Have the driver's permit to hand: you need the permit number, expiry date
  and class(es).

## Register a driver

1. In the left-hand menu, click **Drivers**.
2. Click **+ Register driver** at the top right. The **Register driver** panel
   opens on the right. Fields marked * are required.
3. Optional: click **Add photo** and choose a JPEG, PNG or WebP picture of the
   driver (up to 5 MB).
4. Type the **Full name**.
5. Type the **Phone** number, for example 0772 123 456.
6. Type the **Permit number** as printed on the permit.
7. Choose the **Permit expiry date**.
8. Under **Permit class(es)**, tick every class on the permit (for example
   **B** Cars and light vehicles, **CM** Medium goods vehicles).
9. Optional: type the **iButton tag ID** printed on the driver's tag. When a
   vehicle reads the tag, its trips are put down to this driver.
10. Optional: fill in **National ID (NIN)**, **Employee number**, **Home
    branch**, **Emergency contact name**, **Emergency contact phone** and
    **Notes**.
11. Click **Register driver** at the bottom of the panel.

## Edit a driver

1. In the left-hand menu, click **Drivers**.
2. Click the driver's row in the list. Their details open on the right.
3. Click **Edit details** at the bottom of the panel.
4. Change the fields you need. To change the photo, click **Change photo**
   (or **Add photo**).
5. Click **Save changes**.

You can also change only the photo from the driver's details: click **Change
photo** (or **Add photo**) under their status.

## What happens next

- A message confirms it, for example "Jane Nakato registered." or "Jane
  Nakato updated.", and the driver's details open.
- The new driver starts as **Active** and not in any vehicle. To put them in
  one, see "Assign a driver to a vehicle".
- Drivers whose permit is about to run out or has run out show **Permit
  expiring** or **Permit expired**, and are counted in the **Permits
  expiring or expired** total at the top of the page.

## If something goes wrong

- **"Check the highlighted fields."** — a field outlined in red has a problem;
  the message under it says what:
  - **"Enter the full name."** — at least two letters.
  - **"Enter a valid phone number."** — check the number (Phone or
    Emergency contact phone).
  - **"Enter the permit number as printed."**
  - **"Choose the expiry date."**
  - **"Choose at least one class."**
  - **"6 to 16 letters A–F and digits."** — the iButton tag ID is not valid.
  - **"A NIN is 14 letters and digits."**
- **"This permit has expired: the driver cannot be put in a vehicle until it
  is renewed."** — you can still save the driver, but you can't assign them
  to a vehicle until the expiry date is in the future.
- **"Choose a JPEG, PNG or WebP photo."** or **"The photo is larger than 5
  MB."** — choose another picture.
- **"Driver saved, but the photo was not: …"** — the driver was saved; open
  them and add the photo again.
- **"Drivers are not available on the server yet."** — the Drivers feature
  is not available for your account; contact support.

## Related

- Assign a driver to a vehicle
- Suspend, deactivate or delete a driver
- See driver scorecards and set scoring rules
