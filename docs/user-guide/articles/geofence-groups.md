---
slug: geofence-groups
title: Organise geofences into groups
summary: Create named groups of geofences, add geofences to them, rename and delete groups.
asked_as: [group my geofences, create a geofence group, put zones in a folder, categorise geofences, remove a geofence from a group]
screens:
  - src/features/geofences/GeofencesPage.tsx
  - src/features/geofences/components/GeofenceGroups.tsx
waswa_modules: [Geofences & Zones]
verified: code
checked_commit: a5889cd
---

Groups let you file geofences under a name — for example "Kampala
Warehouses" — so they are easier to manage. Deleting a group never deletes
its geofences.

What the **Groups** tab can't do today:

- It can't list which geofences are in a group — it shows only how many (for
  example "3 geofences").
- It can't take a single geofence out of a group. The only way to empty a
  group is to delete it.
- It can't change a group's description after the group is created; only the
  name can be changed.
- Groups are labels only. You can't use a group anywhere else: not to
  filter the **My Geofences** list or map, and not to choose zones in an
  alert rule.
- An expanded group says to "manage assignments from the My Geofences
  tab", but the **My Geofences** tab has no group controls.

## Before you start

- If you don't see **Geofences & Zones** in the left-hand menu, your role
  doesn't include it — ask your account administrator.
- Create the geofences first (see Create a geofence).

## Steps — create a group

1. In the left-hand menu, click **Geofences & Zones**.
2. Click the **Groups** tab.
3. Click **+ New Group**. A **Create New Group** form opens.
4. Type a group name, for example "Kampala Warehouses".
5. Optionally, type a **Description (optional)**.
6. Click **Create Group**. (The button stays greyed out until you type a
   name.)

The group appears in the list with "0 geofences".

## Steps — add geofences to a group

1. On the **Groups** tab, find the group and click the **+** button on its
   row (its tooltip says "Assign geofences"). An **Assign Geofences to
   Group** dialog opens listing all your geofences.
2. Optionally, type in **Search geofences...** to narrow the list.
3. Tick each geofence to add.
4. Click the **Assign** button — it shows how many you picked, for example
   **Assign 2 Geofences**.

The group's count goes up. The list shows every geofence, including ones
already in the group.

## Steps — rename a group

1. Click the pencil button on the group's row (tooltip "Edit group").
2. Change the name in the box that appears.
3. Click **Save**, or **Cancel** to keep the old name.

## Steps — delete a group

1. Click the bin button on the group's row (tooltip "Delete group"). A
   **Delete Group?** dialog explains that the geofences in the group "will
   be unlinked but not deleted".
2. Click **Delete Group**, or **Cancel**.

## What happens next

Click a group's row to expand it and see its count, for example "This group
contains 3 geofences." Click **↻ Refresh** at the top to reload the groups.

## If something goes wrong

A red message appears above the list if a change fails — a message from
the server (or "Failed to create group."), "Failed to update group.",
"Failed to delete group." or "Failed to assign geozones." Click **✕** on
the message to dismiss it and try again.

If the groups can't be loaded, a red "Couldn't load your groups" message
appears with **Try again** (with the groups from before you clicked **↻
Refresh** shown below it, marked as possibly out of date).

## Related

- Create a geofence
- Attach vehicles to a geofence
