---
slug: check-token-balance-on-the-dashboard
title: Check your token balance on the dashboard
summary: See how many tokens you have left, how fast you use them and how many days they will last, and go to buy more.
asked_as: [how many tokens do I have, token balance, how long will my tokens last, token runway, daily token usage, tokens used yesterday, buy tokens from the dashboard]
screens:
  - src/features/fleet-dashboard/views.tsx
  - src/features/fleet-dashboard/FleetDashboard.tsx
waswa_modules: [Dashboard, Token Subscription]
verified: code
checked_commit: a5889cd
---

The **Tokens** section of the dashboard shows your token balance, how quickly your fleet uses tokens, and roughly how many days your balance will last at that rate. It refreshes every 5 minutes.

## Steps

1. Click **Dashboard** in the left-hand menu.
2. Click **Tokens** at the top of the page, or scroll to the **Tokens** section.
3. Read **Balance**: the number of **tokens left** across your token packs.
4. Read the line under the balance bar: how many tokens are used and what share of your packs that is.
5. Read the runway line below it, for example "12 days · runway at 40/day": how many days your balance lasts at your average daily use.
6. To buy more tokens, click **+ Buy tokens** in the section header.

## What you see

- **Balance.** Tokens left, a bar of how much of your packs is used, and the runway. The bar turns amber when less than 7 days or 10% is left, and red below 3 days. The runway can also read **No tokens** ("Buy a token pack to start tracking"), **Not started** ("The pack starts counting from its first use"), **0 days** ("Top up to stay tracking") or, when nothing was used recently, "Nothing used in the last 14 days" (or however many days).
- **Daily consumption.** A bar chart of the last 7 days, with **Today** on the right, and the average used per day for each service. Hover over a bar to see that day's figure.
- **Burn per vehicle.** Average tokens used per day for each vehicle reporting now.
- **Used yesterday.** Tokens used on the last complete day.

**+ Buy tokens** opens **Token Subscription** on its **Buy Tokens** tab, where you buy a token pack.

## If something goes wrong

- **"The token balance could not be loaded."** The balance could not be fetched. It tries again every 5 minutes, or reload the page.
- **"Runway appears once a full day of usage is recorded"** or **"Needs usage history"**. There is not yet a full day of usage to work out a daily rate.
- **"Usage history started today. Daily figures appear from tomorrow."** Daily figures start the day after usage history begins.
- **"Daily usage isn’t switched on for your account yet."** Daily usage figures are not available on your account; your balance still shows.
- **Clicking + Buy tokens shows "Access Denied".** Your role doesn't include **Token Subscription**. Ask your account administrator.

## Related

- Understand the dashboard
- Review alerts on the dashboard
- Buy tokens and pay with Mobile Money
