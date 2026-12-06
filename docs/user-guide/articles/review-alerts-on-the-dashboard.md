---
slug: review-alerts-on-the-dashboard
title: Review alerts on the dashboard
summary: See how many alerts your fleet raised today or over the last 7 or 30 days, acknowledge an SOS, and open the full alert log.
asked_as: [how many alerts today, acknowledge an SOS, panic button alert, alert summary, which vehicle has the most alerts, alert statistics, open alerts, mean time to acknowledge]
screens:
  - src/features/fleet-dashboard/views.tsx
  - src/features/fleet-dashboard/FleetDashboard.tsx
waswa_modules: [Dashboard]
verified: code
checked_commit: a5889cd
---

The **Alerts** section of the dashboard sums up the alerts your fleet has raised: how many, how serious, of what kind, which vehicles raised the most, and how quickly they were acknowledged. SOS and panic alerts that nobody has dealt with yet appear at the top, with a button to acknowledge them. The section refreshes every minute.

## Steps

1. Click **Dashboard** in the left-hand menu.
2. Click **Alerts** at the top of the page, or scroll down to the **Alerts** section.
3. Choose the period to look at: **Today**, **7 days**, **30 days** or **Month to date**. **Today** is selected when the page opens.
4. Read the section header, which sums up the period, for example "Today · 14 alerts · 3 open".
5. If a red **SOS** row shows, click **Acknowledge** on it once you have dealt with the alert.

## What you see

- **SOS rows.** Up to three unread SOS or panic alerts, each with the vehicle, **Critical**, the zone (if any) and how long ago it was raised. After you click **Acknowledge** the button changes to **✓ Acknowledged**.
- **Alert frequency.** A bar chart of alerts per hour today, or per day for the longer periods. Hover over a bar to see its count. Below it, the split by severity: **Critical**, **Warning** and **Info**, with counts and percentages.
- **By category.** Alerts grouped into **GPS**, **Fuel**, **Driver** and **Compliance**, with the most common alert names in each. Clicking a category opens the full alert log, the same as **Alert log →**: the log is not filtered to that category or to the period you chose on the dashboard.
- **Open vs acknowledged.** How many alerts in the period are still open, against how many were acknowledged.
- **Mean time to acknowledge.** The average time between an alert and its acknowledgement, with a target of 10 minutes or less and the median. It shows "None acknowledged yet" until one has been.
- **Top offenders.** The units that raised the most alerts in the period, with the alert each raised most.

Only SOS and panic alerts can be acknowledged from the dashboard. To see every alert, click **Alert log →** in the section header; it opens **Events & Alerts** on its **Alert History** tab. The log opens unfiltered; it does not keep the period you chose on the dashboard.

The dashboard can't rank drivers by alerts; it ranks units only.

## If something goes wrong

- **"Could not acknowledge that alert. Try again."** The acknowledgement was not saved. Click **Acknowledge** again.
- **"Alerts could not be loaded. They retry every minute."** Leave the page open; it tries again by itself.
- **"More alerts than can be read at once in this window — the figures cover the latest 5,000."** The period has too many alerts to count them all; the figures cover the most recent ones. Choose a shorter period for exact figures.
- **Clicking Alert log → shows "Access Denied".** Your role doesn't include **Events & Alerts**. Ask your account administrator.

## Related

- Understand the dashboard
- View your alerts
- Check your token balance on the dashboard
- Find your way around the web console
