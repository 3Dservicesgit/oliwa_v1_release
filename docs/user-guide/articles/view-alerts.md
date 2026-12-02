---
slug: view-alerts
title: View your alerts
summary: See the alerts your event rules have triggered, filter them by type, and mark them as read from the notification bell.
asked_as: [see my alerts, alert history, where are my notifications, acknowledge an alert, mark alerts as read, clear alerts, delete notifications, why did I get an alert, notification bell]
screens:
  - src/features/events/EventsPage.tsx
  - src/components/navigation/TopBar.tsx
waswa_modules: [Events & Alerts]
verified: code
checked_commit: a5889cd
---

Every alert your event rules trigger is listed on the **Alert History** tab
of **Events & Alerts**, newest first. The bell in the top bar shows how many
alerts you haven't seen yet and your 10 most recent ones.

What the web console can't do with alerts today:

- It can't acknowledge, resolve, clear or delete an alert. The only status an
  alert has is read or unread.
- **Alert History** can't be filtered by date, vehicle or rule — only by
  alert type.
- Alerts are shown only here and in the bell. They are not sent by email,
  SMS, WhatsApp or push, even when a rule lists those channels.

## Before you start

If you don't see **Events & Alerts** in the left-hand menu, your role
doesn't include it — ask your account administrator.

## Steps — see all alerts

1. In the left-hand menu, click **Events & Alerts**.
2. Click the **Alert History** tab.
3. To show one type of alert, click its button above the list: **All**,
   **Speed Threshold**, **Geofence Entry/Exit**, **Ignition Change**,
   **Device Offline**, **Fuel Issue Flagged**, **High Fuel Consumption**,
   **Driver Permit Expiry**, **Unauthorised Driver** or **Low Battery**.
   **Low Battery** always shows "No Alerts Yet", because low battery
   alerts are not available. Driver permit reminders (shown as **Driver
   Permit**) have no button of their own, so they appear only under
   **All**.

Each alert shows the rule's name, the vehicle (or driver), what happened —
for example "entered Warehouse Zone A" or "value: 96" — the driver if one
was assigned, the date and time, and the alert type. Unread alerts have a
coloured dot and border.

To see where the vehicle was, click **Trip history →** on the alert. It opens
**Track Playback** for that vehicle on the alert's day. (The link only shows
if your role includes **Track Playback**, and not for driver permit alerts.)

## Steps — check new alerts from the bell

1. In the top bar, click the bell. A red badge on it shows the number of
   unread alerts ("9+" for more than nine); it refreshes every 30 seconds.
2. The **Notifications** list shows your 10 most recent alerts.

Opening the bell marks all your alerts as read and clears the badge. You
can also click a single unread alert in the list to mark just that one as
read. Alerts can't be marked unread again.

The **View all in Events & Notifications** button at the bottom of the bell
list only closes the list. To see all alerts, go to **Events & Alerts** →
**Alert History** as above.

## If something goes wrong

- "No Alerts Yet" — none of your rules has been triggered yet, or none match
  the type you filtered by (click **All**). Check that you have rules on the
  **Event Rules** tab.
- "Couldn't load your alerts" — click **Try again**.

## Related

- Create an alert rule
- Get an alert when a vehicle enters or leaves a geofence
- Edit or delete an alert rule
