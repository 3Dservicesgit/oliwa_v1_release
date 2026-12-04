---
slug: find-a-vehicle-on-the-live-map
title: Find a vehicle on the live map
summary: Search for a vehicle by name, IMEI or location in Live Monitoring, centre the map on it and read its live details.
asked_as: [find my car on the map, search for a vehicle, locate a truck, where is my vehicle now, vehicle details, current speed of a vehicle, see a vehicle's coordinates, open vehicle in Google Maps, check ignition or fuel level, see today's trips for a vehicle]
screens:
  - src/features/noc-bridge/NocBridgePage.tsx
waswa_modules: [Live Monitoring]
verified: code
checked_commit: a5889cd
---

In **Live Monitoring** you can search for one vehicle, zoom the map to it and open a details panel with its live position, speed, vehicle and device information. The vehicle you select updates in real time while it stays selected.

## Before you start

If you don't see **Live Monitoring** in the left-hand menu, your role doesn't include it — ask your account administrator.

## Steps

1. Click **Live Monitoring** in the left-hand menu.
2. Click the search box above the device list (**Search name, IMEI, location…**).
3. Type part of the vehicle's name, its IMEI, or a place it is in. The list narrows as you type.
4. Click the vehicle in the list. The map zooms to it and opens a box with its **Speed**, **Motion**, **Location** and **Last Sync**, and a details panel opens beside the map.
5. Read the details panel (see below).
6. To open the vehicle's position in Google Maps, click **Open in Google Maps** in the details panel. It opens in a new browser tab.
7. To see where the vehicle has been today, click **Trip history**. This opens **Track Playback** for that vehicle.
8. To close the details panel, click **×** at its top right.

You can also click a vehicle's marker on the map instead of searching. The box with its details opens and the vehicle is selected, without the map zooming in.

## The details panel

The top of the panel shows the vehicle's name, its IMEI, its status (**Moving**, **Parked**, **Idling**, **Offline** or **No data**) and its speed when moving. Below that:

- **Location**: **Address**, **Coordinates**, **Last Update**, **Speed** and **Motion State**.
- **Vehicle**: **Make / Model**, **Vehicle Type** and **VIN**.
- **Device**: **Hardware**, **SIM Card**, **Satellites** and **HDOP (Accuracy)**.
- **Telemetry**: **Ignition**, **Mileage** and **Fuel Level**, as the tracker reports them.
- **Subscription**: **Billing Status** and **Subscription**.

A field shows "—" when the tracker or the vehicle record has nothing for it.

## What happens next

While the vehicle stays selected, its marker, the box on the map and the details panel follow its live position. Select another vehicle, or close the panel, to stop following it.

## If something goes wrong

- **The box on the map says "Waiting for live GPS fix…"** and **Address** says "Waiting for GPS…". The vehicle has not sent a position yet. The map moves to it as soon as a position comes in. If it has reported in the last 30 days, its last known position appears.
- **The map does not move when you click a vehicle marked EXPIRED.** Its subscription has expired, so it is not tracked on the map. Its details panel still opens. Check the **Subscriptions** tab in **Token Subscription**, or ask your account administrator.
- **"No devices match your filter."** Check the spelling, and click **All** above the list in case a status counter is still selected.
- **There is no Trip history button.** Your role doesn't include **Track Playback**. Ask your account administrator.
- **There is no Open in Google Maps button.** The vehicle has no position yet.

## Related

- See where your vehicles are now
- See where a vehicle went and parked on a day
- Find your way around the web console
