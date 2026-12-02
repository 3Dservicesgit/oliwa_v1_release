---
slug: create-alert-rule
title: Create an alert rule
summary: Set up an event rule that alerts you in the console when a vehicle speeds, goes offline, switches ignition, enters a zone and more. Email, SMS, WhatsApp and push are not sent yet.
asked_as: [set up an alert, create a speed alert, notify me when a vehicle goes offline, add an event rule, get SMS alerts, get WhatsApp alerts, set up notifications, alert me when ignition turns on, fuel alert, driver permit expiry reminder]
screens:
  - src/features/events/EventsPage.tsx
  - src/features/events/ConditionFields.tsx
waswa_modules: [Events & Alerts]
verified: code
checked_commit: a5889cd
---

An event rule watches the vehicles you tick in it (or all your drivers) for
one condition and records an alert when it happens. Alerts are listed on
the **Alert History** tab and in the bell at the top bar.

What the web console can't do with rules today:

- It can't send alerts by email, SMS, WhatsApp or push. The form offers
  these **Alert Channels** and saves them with the rule, along with **Alert
  Email** and **Phone Numbers**, but nothing is sent on them. Alerts appear
  only on **Alert History** and in the bell.
- It can't watch "every vehicle except some". A rule watches the vehicles
  you tick or, when you tick none, every vehicle on your account.

Conditions you can choose, by group:

- **Driving**: **Speed Threshold** (goes over a speed limit), **Ignition
  Change** (ignition switched on or off).
- **Places**: **Geofence Entry/Exit** (enters or leaves a geofence) — see
  "Get an alert when a vehicle enters or leaves a geofence".
- **Device health**: **Device Offline** (stops reporting for a while). **Low
  Battery** is listed but marked "(not available yet)" and can't be chosen:
  battery readings from the trackers do not reach the server.
- **Fuel · all vehicles**: **Fuel Issue Flagged** (a Fuel Refill receipt
  doesn't add up), **High Fuel Consumption** (more fuel than expected
  between full tanks). Like other vehicle rules, these check the vehicles
  you tick, or every vehicle when you tick none.
- **Drivers · all drivers**: **Driver Permit Expiry**, **Unauthorised
  Driver**. These cover all your drivers, so you don't choose vehicles.

## Before you start

- If you don't see **Events & Alerts** in the left-hand menu, your role
  doesn't include it — ask your account administrator.
- If **+ New Event Rule** is greyed out, your role can view rules but not
  create them.

## Steps

1. In the left-hand menu, click **Events & Alerts**.
2. Make sure the **Event Rules** tab is selected.
3. Click **+ New Event Rule** at the top right (or **Create First Event
   Rule** if you have none yet). The **Create Event Rule** panel opens on
   the right.
4. In **Event Name \***, type a name, for example "Over Speed Alert".
5. In **Description \***, describe what the rule watches.
6. In **Condition Type \***, choose a condition.
7. Fill in what that condition asks for:
   - **Speed Threshold**: **Speed limit (km/h) \***, 5 to 250. It alerts once
     each time the limit is exceeded, not again until the vehicle slows
     down.
   - **Device Offline**: **Minutes without a report \***, at least 5 (at
     most 30 days). Paused vehicles are not checked.
   - **Ignition Change**: under **Alert when the ignition is switched**,
     click **On**, **Off** or **On or off**. This needs the vehicle's
     ignition input to be set up.
   - **Geofence Entry/Exit**: choose the **Breach Type** and tick the zones
     under **Select Geofence Zones \***.
   - **Fuel Issue Flagged**: tick the **Fuel checks** to watch (all are
     ticked to start; **Select all** ticks them again). Checked each time
     fuel is recorded in Fuel Refill; no fuel sensor needed.
   - **High Fuel Consumption**: optionally type **More fuel than expected by
     (%)**, 5 to 100. Leave it empty to use each vehicle's own tolerance.
     Only vehicles with a fuel profile are checked.
   - **Driver Permit Expiry**: **Days before expiry to warn \***, 0 to 90
     (starts at 30); 0 alerts only on the day a permit expires.
   - **Unauthorised Driver**: under **Alert when a driver**, tick "Keeps a
     vehicle after their permit expired" and/or "Someone tried to assign
     them and was refused".
8. **Alert Channels** (**Email**, **SMS**, **WhatsApp**, **Push**, with
   **Email** selected to start) are saved with the rule but not used:
   alerts are not sent on any of them yet. You can leave them as they are.
   If you turn on **WhatsApp**, the form insists on a number in **Phone
   Numbers** before it saves.
9. Under **Tag Devices (Units)**, tick the vehicles the rule should watch,
   or tick none to watch every vehicle on your account, including vehicles
   added later. With none ticked the form says "No devices ticked: this
   rule will watch all" followed by how many devices you have. Type in
   **Search devices...** to narrow the list; click **All** to tick every
   vehicle shown, or **Clear** to untick them. (For driver rules this
   section is replaced by "This rule covers all your drivers, so it is not
   attached to vehicles.")
10. Click **Create Event**.

## What happens next

The panel closes and the rule appears as a card on the **Event Rules** tab,
showing its condition, its value (for example "Over 80 km/h"), its
**Channels**, its **Devices** (how many it watches, or **All devices**) and
its **Created** date. The counters at the top (**Total Rules**, **Speed
Alerts**, **Geofence Alerts**, **Other Alerts**) update.

When the condition happens on a vehicle the rule watches, the alert is
listed on the **Alert History** tab and in the bell. It is not sent by
email, SMS, WhatsApp or push, whichever channels the card shows.

There is no switch to pause a rule. To stop a rule, delete it.

## If something goes wrong

The panel shows a message and does not save:

- "Please fill in all required fields." — add a name and description.
- "Enter a speed limit between 5 and 250 km/h."
- "Enter at least 5 minutes (at most 30 days)."
- "Enter a percentage between 5 and 100, or leave it empty."
- "Choose at least one fuel check." / "Choose at least one thing to watch."
- "Enter the days before expiry to warn, 0 to 90."
- "Please select at least one geofence zone."
- "Add at least one phone number for WhatsApp alerts."
- "Failed to create event." or another message from the server — try again.

If the vehicles you ticked can't be tagged, the panel stays open with a
message such as "2 of the 5 devices could not be tagged. The rule was not
saved, so nothing changed. Please try again." In the rare case the rule was
saved but its vehicles weren't, the message says it now watches every
device on your account: open it with the pencil button to tick the vehicles
again, or delete it.

## Related

- Get an alert when a vehicle enters or leaves a geofence
- Edit or delete an alert rule
- View your alerts
