---
slug: edit-or-delete-alert-rule
title: Edit or delete an alert rule
summary: Change an event rule's condition, limits, channels, contacts or vehicles, or delete the rule.
asked_as: [change an alert, change the speed limit on an alert, add a vehicle to an alert, stop an alert, turn off an alert, remove an alert rule, change alert email, change alert phone number]
screens:
  - src/features/events/EventsPage.tsx
  - src/features/events/ConditionFields.tsx
waswa_modules: [Events & Alerts]
verified: code
checked_commit: a5889cd
---

You can change everything about an existing event rule — its name,
condition, value, channels, email, phone numbers and the vehicles it watches
— or delete it. There is no pause or off switch: to stop a rule's alerts,
delete the rule.

What the web console can't do here today:

- Changing **Alert Channels**, **Alert Email** or **Phone Numbers** has no
  effect on delivery. Alerts are not sent by email, SMS, WhatsApp or push;
  they appear only on **Alert History** and in the bell.
- Unticking every vehicle doesn't switch a rule off: a rule with no
  vehicles ticked watches every vehicle on your account. To stop a rule,
  delete it.

## Before you start

- If you don't see **Events & Alerts** in the left-hand menu, your role
  doesn't include it — ask your account administrator.
- If the pencil or bin buttons on a rule's card are greyed out, your role
  can't edit or delete rules.

## Steps — edit a rule

1. In the left-hand menu, click **Events & Alerts**.
2. On the **Event Rules** tab, find the rule. You can type in **Search event
   rules by name, description, or condition...**. Search by the rule's name
   or description: typing a condition as the card shows it (for example
   "Speed Threshold") usually finds nothing.
3. Click the pencil button at the top right of the rule's card. The **Edit
   Event Rule** panel opens with the rule's current settings. The vehicles
   the rule already watches are ticked under **Tag Devices (Units)**.
4. Change what you need: **Event Name \***, **Description \***, **Condition
   Type \*** and its value, the zones and **Breach Type** for a geofence
   rule, **Alert Channels**, **Alert Email**, **Phone Numbers**, or the
   vehicles ticked under **Tag Devices (Units)**.
5. Click **Save Changes**.

The panel closes and the card shows the new settings. Vehicles you unticked
stop being watched by the rule, and vehicles you ticked are added. If you
untick them all, the card shows **All devices**.

If a rule was saved with **Low Battery**, the panel says that low battery
alerts are not available yet and to "Choose another condition to keep this
rule working."

## Steps — delete a rule

1. On the **Event Rules** tab, click the bin button at the top right of the
   rule's card. A **Delete Event Rule** dialog asks "Are you sure you want
   to delete" the rule, adding "This action cannot be undone."
2. Click **Delete**, or **Cancel** to keep it.

The rule disappears from the list and sends no more alerts.

## If something goes wrong

Editing uses the same checks as creating a rule, for example "Please fill in
all required fields.", "Enter a speed limit between 5 and 250 km/h." or
"Please select at least one geofence zone." "Failed to update event." or
another message from the server means nothing was saved — try again.

If some vehicles can't be tagged or untagged, the panel stays open with
"The rule was saved, but its devices were not all updated:" followed by
what failed. Check the ticked vehicles and click **Save Changes** again;
only what is still missing is sent.

If the rule can't be deleted, the dialog stays open with "The rule was not
deleted:" followed by the reason. Click **Delete** to try again, or
**Cancel**.

## Related

- Create an alert rule
- View your alerts
