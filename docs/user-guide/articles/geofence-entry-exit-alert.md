---
slug: geofence-entry-exit-alert
title: Get an alert when a vehicle enters or leaves a geofence
summary: Create a Geofence Entry/Exit rule so you are alerted when vehicles enter, leave, or do either at chosen zones.
asked_as: [geofence alert, alert me when a truck leaves the yard, notify when vehicle enters a zone, zone breach alert, geofence notification, exit alert]
screens:
  - src/features/events/EventsPage.tsx
  - src/features/events/ConditionFields.tsx
waswa_modules: [Events & Alerts, Geofences & Zones]
verified: code
checked_commit: a5889cd
---

Geofence alerts are set up as an event rule with the **Geofence Entry/Exit**
condition. One rule can watch several geofences and several vehicles.

## Before you start

- The geofences must already exist (see Create a geofence).
- If you don't see **Events & Alerts** in the left-hand menu, or **+ New
  Event Rule** is greyed out, your role can't create alert rules — ask your
  account administrator.

## Steps

1. In the left-hand menu, click **Events & Alerts**.
2. On the **Event Rules** tab, click **+ New Event Rule**.
3. Type an **Event Name \*** and a **Description \***.
4. In **Condition Type \***, choose **Geofence Entry/Exit** (under
   **Places**).
5. Under **Breach Type**, click one:
   - **Zone Entry** — "Alert fires when a device enters a selected zone."
   - **Zone Exit** — "Alert fires when a device leaves a selected zone."
   - **Both** — "Alert fires on both entry and exit." (selected to start)
6. Under **Select Geofence Zones \***, tick each geofence to watch. The count
   below shows, for example, "2 zones selected".
7. Leave **Alert Channels** as they are. **Email**, **SMS**, **WhatsApp** and
   **Push** are saved with the rule, but alerts are not sent on any of them
   yet; they appear on **Alert History** and in the bell only.
8. Choose which vehicles are watched. At each geofence in the rule, the
   rule watches:
   - the vehicles attached to that geofence in **Geofences & Zones** (see
     "Attach vehicles to a geofence"), and
   - the vehicles you tick under **Tag Devices (Units)**, at every geofence
     in the rule.

   If you tick none, a geofence with no attached vehicles watches every
   vehicle on your account. The form says "No devices ticked: each geofence
   watches its attached devices, or all your devices if it has none."
9. Click **Create Event**.

## What happens next

The rule's card on **Event Rules** shows **Geofence Entry/Exit**, the breach
type (**Entry**, **Exit** or **Entry & Exit**) and the number of zones. When a
watched vehicle crosses a watched zone, the alert appears on the **Alert
History** tab as, for example, "Truck 12 — entered Warehouse Zone A".

## If something goes wrong

- "No geofence zones found. Create zones in the Geofences module first." —
  you have no geofences yet; create one in **Geofences & Zones**.
- "Please select at least one geofence zone." — tick at least one zone.
- "Add at least one phone number for WhatsApp alerts." — shown if
  **WhatsApp** is on. Turn it off, since WhatsApp alerts are not sent
  anyway.
- No alerts arrive: check that the vehicle is attached to the geofence
  (**Device Zones** tab in **Geofences & Zones**) or ticked in the rule. The
  rule's card shows **Devices:** with the number ticked plus "attached", or
  "Attached, or all" when none are ticked.
- If you delete a geofence the rule watches, it is taken out of the rule,
  which keeps watching its other geofences. If it was the rule's only
  geofence, the rule can't alert until you open it with the pencil button
  and choose another geofence.

## Related

- Create an alert rule
- Create a geofence
- View your alerts
