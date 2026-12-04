---
slug: see-where-your-vehicles-are-now
title: See where your vehicles are now
summary: Open Live Monitoring to see every vehicle on a live map, filter by moving, parked, idle or offline, and show your geofences.
asked_as: [see my vehicles live on the map, live tracking, where are my vehicles, live map, track my fleet in real time, show only moving vehicles, which vehicles are offline, show geofences on the map, why is my vehicle not on the map, what do the marker colours mean]
screens:
  - src/features/noc-bridge/NocBridgePage.tsx
waswa_modules: [Live Monitoring]
verified: code
checked_commit: a5889cd
---

**Live Monitoring** shows all your vehicles on a map as they report, with a list of your devices beside it. Use it to see where your fleet is right now, which vehicles are moving, parked, idling or offline, and which are inside your geofences.

## Before you start

If you don't see **Live Monitoring** in the left-hand menu, your role doesn't include it — ask your account administrator.

## Steps

1. Click **Live Monitoring** in the left-hand menu. The page opens with your device list on the left and the **Fleet Map** beside it. The number next to **LIVE** at the top right is how many devices you have.
2. Wait for **Loading devices…** to finish. Vehicles appear on the map as their positions come in.
3. To show only some vehicles in the list, click one of the counters above it: **All**, **Moving**, **Parked**, **Idle**, **Offline** or **No data**. Each shows how many of your devices are in that state. Click **All** to see every device again.
4. To see a vehicle's details on the map, click its marker. A box opens with its **Speed**, **Motion**, **Location** and **Last Sync**, and an **Open in Google Maps** link.
5. To show or hide your geofences, click **Geofences ON** / **Geofences OFF** above the map.

## What you see

- **Device list.** Each device shows its name, its location, its speed when moving, and a status badge: **Moving**, **Parked**, **Idling**, **Offline** or **No data**. The list shows 30 devices at a time; use **‹** and **›** at the bottom to move between pages.
- **Map markers.** Each vehicle's marker shows its status. The legend above the map lists the colours for **Moving**, **Parked**, **Idling**, **Offline** and **No data**.
- **Offline vehicles.** A vehicle that is not reporting is placed where it was last seen (today, or within the last 30 days), and its motion reads "Not reporting · last known position".
- **No data.** The device has never reported, so it has no position to show.
- **Expired subscriptions.** A device whose subscription has expired is greyed out in the list with an **EXPIRED** badge, and is not shown on the map.
- **Geofences.** With **Geofences ON** (the default), the map outlines each geofence that has at least one vehicle attached, labelled with its name and the number of attached vehicles. Click a geofence to see its name, description and **Attached Devices**.
- **Entry and exit notes.** While the page is open and geofences are on, a note appears at the lower left of the map when a vehicle enters or exits a geofence, for example "Truck 12 entered Depot". These notes only cover what happened while you were watching; they are not saved. Alerts you set up in **Events & Alerts** are sent whether or not this page is open.

The vehicle you have selected updates in real time. The rest of the fleet is refreshed in turn, a few vehicles at a time, so on a large fleet a vehicle's position can take a little while to update.

## If something goes wrong

- **"Could not reach the tracking server. Your devices may appear offline. Please try refreshing."** or **"Failed to load devices. Please try again."** Reload the page.
- **"No devices configured."** There are no tracking devices on your account yet. Contact your account administrator or your provider.
- **"No devices match your filter."** No device matches the counter you clicked or the text in the search box. Click **All** or clear the search box.
- **Every device shows Offline just after the page opens.** Devices show **Offline** until their first position comes in. Give the page a little time; they change as the fleet is read.
- **A vehicle is in the list but not on the map.** It has not reported a position in the last 30 days, it has never reported (**No data**), or its subscription has expired (**EXPIRED**).
- **A geofence is missing from the map.** Only geofences with at least one vehicle attached are drawn. Attach a vehicle to it in **Geofences & Zones**, and check that the button above the map says **Geofences ON**.

## Related

- Find a vehicle on the live map
- Create a geofence
- Understand the dashboard
- Find your way around the web console
