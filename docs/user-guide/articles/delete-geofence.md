---
slug: delete-geofence
title: Delete a geofence
summary: Permanently remove a geofence you no longer need.
asked_as: [remove a geofence, delete a zone, get rid of an old geofence]
screens:
  - src/features/geofences/GeofencesPage.tsx
  - src/features/geofences/components/GeofenceList.tsx
waswa_modules: [Geofences & Zones]
verified: code
checked_commit: a5889cd
---

Deleting a geofence removes it from your account. This can't be undone.

## Before you start

- If you don't see **Geofences & Zones** in the left-hand menu, your role
  doesn't include it — ask your account administrator.
- If a geofence card has no **Delete** button, your role can't delete
  geofences.
- If an alert rule uses this geofence, the geofence is taken out of the
  rule, which keeps watching its other geofences. A rule that used only
  this geofence is left with none and can't alert until you choose another
  geofence for it, or delete it (in **Events & Alerts**).

## Steps

1. In the left-hand menu, click **Geofences & Zones**.
2. On the **My Geofences** tab, find the geofence. You can type part of its
   name in **Search geofences…**.
3. On its card, click **Delete**. A **Delete Geofence?** dialog asks "Are you
   sure you want to delete" the geofence, adding "This action cannot be
   undone."
4. Click **Delete** to confirm, or **Cancel** to keep it.

## What happens next

The geofence disappears from the list and the map. It is detached from every
vehicle that was attached to it, and taken out of every alert rule that used
it.

## If something goes wrong

- If the dialog shows "Failed to delete geofence" followed by a reason, the
  geofence was not deleted — click **Delete** again, or **Cancel**.

## Related

- Create a geofence
- Edit a geofence
- Edit or delete an alert rule
