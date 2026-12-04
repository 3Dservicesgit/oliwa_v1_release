---
slug: create-geofence
title: Create a geofence
summary: Mark an area, a circle or a route corridor on the map as a geofence, with a name, description and colours.
asked_as: [add a geofence, draw a zone, mark an area on the map, create a zone around my yard, make a circle geofence, set up a route corridor, add a polygon]
screens:
  - src/features/geofences/GeofencesPage.tsx
  - src/features/geofences/components/CreateGeofenceDrawer.tsx
  - src/features/geofences/components/ShapeEditor.tsx
  - src/features/geofences/components/GeofenceMap.tsx
waswa_modules: [Geofences & Zones]
verified: code
checked_commit: a5889cd
---

A geofence is a named zone on the map — a depot, a customer site, a town, or a
road your vehicles should stay on. Once it exists you can link vehicles to it
and create alert rules that tell you when a vehicle enters or leaves it.

The console offers three shapes:

- **Polygon** — "An area with 4 or more corners".
- **Circle** — "A centre point and a radius".
- **Line** — "A route with a thickness, e.g. a road" (a corridor along a route).

## Before you start

- If you don't see **Geofences & Zones** in the left-hand menu, your role
  doesn't include it — ask your account administrator.
- If the **+ Mark Geofence** button is greyed out, your role can view
  geofences but not create them.

## Steps

1. In the left-hand menu, click **Geofences & Zones**.
2. Make sure the **My Geofences** tab is selected.
3. Click **+ Mark Geofence** at the top right. A **New Geofence** panel
   replaces the list on the left, and the map on the right is ready for
   drawing.
4. Under **Geofence type**, click **Polygon**, **Circle** or **Line**.
5. Place the shape:
   - **Polygon** or **Line**: click the map at each corner (polygon) or along
     the route (line). Each click adds a numbered point. A polygon needs at
     least 4 points and a line at least 2; the counter beside **Corner
     points** or **Route points** shows, for example, "3 of at least 4". You
     can also click **+ Add point** and type a **Latitude** and
     **Longitude**.
   - **Circle**: click the map where the centre should be (or type the
     **Centre** latitude and longitude), then type the **Radius (metres)** —
     from 10 m to 100 km. It starts at 500.
6. For a **Line**, type the **Thickness (metres)** — the full width of the
   corridor around the route, from 5 m to 5,000 m. It starts at 50.
7. Adjust if needed: drag any point (or the circle's centre, marked **C**) on
   the map to move it; click **✕** beside a point to remove it; click
   **Undo last point** (or **Undo** on the map) to remove the last one; click
   **Clear all** to start the points again.
8. In **Geofence Name \***, type a name of at least 5 characters, for example
   "Warehouse Zone A".
9. In **Description \***, type at least 6 characters describing the area.
10. Optionally, under **Geofence Color** and **Label Color**, click a colour
    (or the last swatch to pick any colour). The geofence colour fills the
    shape; the label colour is used for its name on the map.
11. Click **Save Geofence**.

## What happens next

The panel closes and the new geofence appears in the list on the left and on
the map, drawn in its colour with its name. The name is saved in lower case,
so "Warehouse Zone A" is listed as "warehouse zone a". Circles and lines are kept as
the area they cover, so the point count on a circle's card is not the
number of points you placed.

To be told when vehicles enter or leave it, create an event rule with the
**Geofence Entry/Exit** condition that includes this geofence (see
Related). Vehicles you attach to the geofence with **Devices** on its card
are then watched there by that rule, and also show on its map.

You can't change a geofence's colours after saving it — editing covers its
name, description and shape only.

## If something goes wrong

The panel shows a message and does not save when something is missing:

- "A polygon needs at least 4 points." / "A line needs at least 2 points."
- "A polygon needs at least 4 different points." — two points are on the
  same spot.
- "The polygon has no area — its points are in a line."
- "Point 3 needs a valid latitude (-90 to 90) and longitude (-180 to 180)." —
  a typed coordinate is incomplete or out of range (its boxes turn red).
- "The centre needs a valid latitude and longitude." — place the circle's
  centre first.
- "The radius must be between 10 and 100,000 metres." or "The thickness must
  be between 5 and 5,000 metres."
- "Name must be at least 5 characters." / "Description must be at least 6
  characters."
- "Session expired — please log in again." — sign out and sign in again.

If you have no geofences yet, the **My Geofences** tab shows an empty list.
Click **+ Mark Geofence** to create the first one. A red "Couldn't load your
geofences" message with **Try again** means the list didn't load — click
**Try again**.

To abandon the geofence, click **Cancel** (in the panel or at the top right),
or the **✕** on the panel. Nothing is saved.

## Related

- Edit a geofence
- Delete a geofence
- Attach vehicles to a geofence
- Get an alert when a vehicle enters or leaves a geofence
- Organise geofences into groups
