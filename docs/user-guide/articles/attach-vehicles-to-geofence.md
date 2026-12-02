---
slug: attach-vehicles-to-geofence
title: Attach vehicles to a geofence
summary: Link vehicles to a geofence, see which vehicles are linked to which zones, and detach them.
asked_as: [assign a vehicle to a geofence, add a car to a zone, link devices to a geofence, which zones is my truck in, remove a vehicle from a geofence, detach a device from a zone]
screens:
  - src/features/geofences/GeofencesPage.tsx
  - src/features/geofences/components/GeofenceList.tsx
  - src/features/geofences/components/AttachDevicesModal.tsx
  - src/features/geofences/components/DeviceZones.tsx
  - src/features/geofences/components/GeofenceMap.tsx
waswa_modules: [Geofences & Zones]
verified: code
checked_commit: a5889cd
---

Attaching vehicles (devices) to a geofence links them to that zone. You can
attach several vehicles to one geofence from the geofence's card, or attach
one vehicle to several geofences from the **Device Zones** tab — which is
also where you see every vehicle's zones and detach them.

An attached vehicle is watched at that geofence by every **Geofence
Entry/Exit** alert rule that includes the geofence: you are alerted when it
enters or leaves, as the rule's **Breach Type** says. To be alerted you still
need such a rule (see "Get an alert when a vehicle enters or leaves a
geofence"). Attaching also shows the vehicle on that geofence's map and lists
the zone against the vehicle on the **Device Zones** tab.

## Before you start

- If you don't see **Geofences & Zones** in the left-hand menu, your role
  doesn't include it — ask your account administrator.
- If the **Devices**, **+ Add to Geofence**, **+ Attach** or **Detach**
  buttons are missing, your role can view geofences but not change them.
- The geofence must already exist (see Create a geofence).

## Steps — attach several vehicles to one geofence

1. In the left-hand menu, click **Geofences & Zones**.
2. On the **My Geofences** tab, find the geofence and click **Devices** on its
   card. An **Attach Devices** dialog opens with your vehicles listed by
   **IMEI**, **Name** and **Vehicle**.
3. Optionally, type in **Search devices by IMEI, name, or vehicle…** to
   narrow the list.
4. Tick each vehicle to attach, or tick the box in the header row to select
   every vehicle shown. The footer shows how many are selected, for example
   "3 devices selected".
5. Click **Attach**.

The dialog closes when the vehicles are attached. Ticking a vehicle that is
already attached does no harm: it stays attached, and the others are still
attached. The dialog does not show which vehicles are already attached
(every box starts unticked) — use the **Device Zones** tab for that.

## Steps — attach one vehicle to geofences

1. In **Geofences & Zones**, click the **Device Zones** tab. **All Devices &
   Their Geofences** lists every vehicle with its number of zones (for
   example "2 zones") and the zone names. The badge at the top shows how many
   vehicles have at least one zone, for example "4/10 with zones".
2. Optionally, type in **Search devices or zones…** — it matches vehicle
   names, IMEIs, makes and models, and zone names.
3. Click the vehicle. A panel opens on the right with its **Attached
   Geofences**.
4. Click **+ Add to Geofence**. The **Add to Geofence** list shows the
   geofences this vehicle is not yet attached to.
5. Click **+ Attach** beside each geofence you want. Each one moves up into
   **Attached Geofences**.
6. Click **Close** to hide the list, and **×** at the top of the panel to
   close it.

## Steps — detach a vehicle from a geofence

1. In **Geofences & Zones**, click the **Device Zones** tab.
2. Click the vehicle.
3. Under **Attached Geofences**, click **Detach** beside the geofence.

Detaching is only possible from the **Device Zones** tab; the **Attach
Devices** dialog on a geofence's card can only add vehicles.

## See attached vehicles on the map

On the **My Geofences** tab, click a geofence's card. The map highlights the
geofence and shows its attached vehicles at their live positions as arrows.
Click an arrow to see the vehicle's name, IMEI, status, speed and **Last
sync** time. Vehicles that have not reported a position yet are not drawn.

## If something goes wrong

- "No devices found" in the **Attach Devices** dialog — no vehicles could be
  loaded for your account. Close the dialog and open it again.
- "Couldn't load your devices: …" with **Try again** on the **Device
  Zones** tab — the vehicle list didn't load. Click **Try again**.
- **Couldn't load** on a vehicle's row in **Device Zones** — its geofences
  didn't load, so its number of zones isn't known. Click the vehicle to try
  again.
- "Failed to attach devices: …" — nothing was attached; the message says
  why (for example "Geozone Not Found" if the geofence was deleted
  meanwhile). Try again, or refresh the page.
- "No geofences created yet." in **Add to Geofence** — create a geofence
  first. "Device is already attached to all geofences." means there is
  nothing left to add.
- A red message in the vehicle's panel after **Detach** or **+ Attach** —
  the change was not saved; the message says why. Click ✕ to close it and
  try again.
- Deleting a geofence detaches it from all its vehicles, so their other
  zones keep showing as before.

## Related

- Create a geofence
- Get an alert when a vehicle enters or leaves a geofence
- Organise geofences into groups
