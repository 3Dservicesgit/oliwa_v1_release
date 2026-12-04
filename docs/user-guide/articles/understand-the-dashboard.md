---
slug: understand-the-dashboard
title: Understand the dashboard
summary: Read your fleet's status, device health and geofence presence on the dashboard, which refreshes on its own.
asked_as: [what does the dashboard show, how many vehicles are online, how many units are moving, fleet status, device health, offline vehicles, which vehicles are in a geofence, what does No data mean, how often does the dashboard refresh, battery level of my trackers]
screens:
  - src/features/aegis/AegisDashboardPage.tsx
  - src/features/fleet-dashboard/FleetDashboard.tsx
  - src/features/fleet-dashboard/views.tsx
  - src/features/fleet-dashboard/fleet.tsx
  - src/features/fleet-dashboard/ui.tsx
waswa_modules: [Dashboard]
verified: code
checked_commit: a5889cd
---

The dashboard is the first page you see after signing in. It is one long page with four sections: **Fleet status**, **Tokens**, **Alerts** and **Geofence presence**. Every figure is your own fleet's, and the page refreshes on its own while it is open.

This article covers **Fleet status** and **Geofence presence**. The **Alerts** and **Tokens** sections have their own articles (see Related).

## Steps: open the dashboard and move between sections

1. Click **Dashboard** in the left-hand menu.
2. To jump to a section, click its name at the top of the page: **Fleet status**, **Tokens**, **Alerts** or **Geofence presence**. You can also scroll down the page.

## Fleet status

The header of this section shows how many units you have and when the figures were last updated, for example "Live · updated 12 s ago". The figures refresh every 30 seconds. A **Live** badge means they are current; **Reconnecting** means the last refresh failed and you are seeing the previous figures.

- **The ring chart** shows how many units are reporting now, "of" your total units "online".
- **The list beside it** counts units by state: **Moving**, **Parked**, **Idling** and **Offline**. **No data** (units that have never reported), **No position** and **Not checked** are listed too when any unit is in that state.
- **Device health** gives the share of your fleet with no device problem ("% healthy") and flags units with **No GPS fix**, **Stale > 24h** (silent for over a day) or **No data**. With nothing to flag it says "No device issues".
- **Offline ageing** shows how long offline units have been silent: **1–24 hours**, **1–7 days** or **Over 7 days**. When any tracker has been silent for over 24 hours, it warns you to check its power or SIM.
- **Hardware & sensor health** shows **GPS fix quality** (live units with no fix or under 4 satellites) and **SIM heartbeat** (units silent for over 24 hours), each with how many units are flagged.

To see your vehicles on a map, click **Live map →** in the section header. This opens **Live Monitoring**.

The dashboard can't show tracker battery levels or cellular signal strength; those figures are not available in the web console.

## Geofence presence

This section shows which of your vehicles are inside your geofences right now. The header says how many active units are inside a zone, for example "3 of 12 active units inside a zone". It refreshes with **Fleet status**, every 30 seconds.

- **A red banner** appears when a vehicle is inside a restricted zone, naming the vehicle and the zone.
- **Fleet allocation** splits your active fleet into zone types (such as **Depots**, **Customer sites**, **Restricted** and **Other zones**, or a single **In a zone**) and **Outside zones**, with a percentage and a unit count for each.
- **Top occupied zones** (headed with the number of zones, for example "Top 5 occupied zones") lists the zones with the most vehicles inside right now.
- **Median stay · today** is the typical time a vehicle spent in a zone today, from the visits that ended today.
- **Gate events · today** shows zone entries and exits today, and how many entries were into restricted zones.
- **Longest stay today** names the vehicle and zone with the longest visit, when there was more than one visit.

To create or change geofences, click **Geofences →** in the section header. This opens **Geofences & Zones**.

## If something goes wrong

- **"Connecting…"** stays in the **Fleet status** header for a while. Your fleet summary is still loading; on a large fleet this can take some time.
- **"The fleet breakdown could not be loaded. It retries every 30 seconds."** or **"Geofence presence could not be loaded. It retries every 30 seconds."** The figures could not be fetched. Leave the page open; it tries again by itself.
- **"No units registered yet."** Your account has no tracking units yet. Contact your account administrator or your provider.
- **"No geofences yet. Draw one to see which vehicles are inside it."** Create a geofence in **Geofences & Zones** first.
- **"No unit has a position to place yet."** None of your units has reported a position, so none can be placed inside or outside a zone.
- **Clicking Live map → shows "Access Denied".** Your role doesn't include **Live Monitoring**. Ask your account administrator.
- **Clicking Geofences → shows "Access Denied".** Your role doesn't include **Geofences & Zones**. The link shows on the dashboard even when your role can't open that page. Ask your account administrator.

## Related

- Review alerts on the dashboard
- Check your token balance on the dashboard
- See where your vehicles are now
- Create a geofence
- Find your way around the web console
