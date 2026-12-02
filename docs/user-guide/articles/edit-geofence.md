---
slug: edit-geofence
title: Edit a geofence
summary: Rename a geofence, change its description, or move, resize or reshape it on the map.
asked_as: [rename a geofence, change a zone's boundary, resize a geofence, move a geofence, make the circle bigger, change geofence colour]
screens:
  - src/features/geofences/GeofencesPage.tsx
  - src/features/geofences/components/GeofenceList.tsx
  - src/features/geofences/components/EditGeofenceDrawer.tsx
  - src/features/geofences/components/ShapeEditor.tsx
  - src/features/geofences/components/GeofenceMap.tsx
waswa_modules: [Geofences & Zones]
verified: code
checked_commit: a5889cd
---

You can change a geofence's name and description, and its shape: move or add
points, change a circle's centre or radius, change a line's thickness, or
switch it to a different shape type.

## Before you start

- If you don't see **Geofences & Zones** in the left-hand menu, your role
  doesn't include it — ask your account administrator.
- If a geofence card has no **Edit** button, your role can't edit geofences.

## Steps

1. In the left-hand menu, click **Geofences & Zones**.
2. On the **My Geofences** tab, find the geofence in the list. You can type
   part of its name in **Search geofences…**.
3. On its card, click **Edit**. An **Edit Geofence** panel opens on the left,
   filled with the geofence's current details, and its points appear on the
   map as markers you can drag.
4. Change **Geofence Name \*** (at least 5 characters) and **Description \***
   (at least 6 characters) if needed.
5. To change the shape, do any of these:
   - drag a point (or a circle's centre) on the map;
   - click the map to add a point (for a circle, to move its centre);
   - type new values in the latitude and longitude boxes, **Radius
     (metres)** or **Thickness (metres)**;
   - click **✕** beside a point to remove it, or **Undo last point** /
     **Clear all**;
   - under **Geofence type**, click a different shape (**Polygon**,
     **Circle** or **Line**).
   Once you change the shape, the panel shows "Shape changed — saved when
   you press Save Changes."
6. Click **Save Changes**.

## What happens next

The panel closes and the list and map show the updated geofence. If you only
changed the name or description, the shape is kept exactly as it was.

Alert rules and vehicles linked to the geofence stay linked to it.

The web console can't change a geofence's **Geofence Color** or **Label
Color** after it is created. To use different colours, create a new geofence
and delete the old one.

## If something goes wrong

The panel shows a message and does not save when:

- "Name must be at least 5 characters." / "Description must be at least 6
  characters."
- the changed shape breaks a rule — for example "A polygon needs at least 4
  points.", "The polygon has no area — its points are in a line.", or "The
  radius must be between 10 and 100,000 metres." The same rules apply as
  when creating a geofence.
- "Failed to update geofence." or another message from the server — try
  again.

To leave without saving, click **Cancel** or the **✕** on the panel.

## Related

- Create a geofence
- Delete a geofence
- Attach vehicles to a geofence
