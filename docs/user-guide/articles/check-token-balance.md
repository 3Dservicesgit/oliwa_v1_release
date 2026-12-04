---
slug: check-token-balance
title: Check your token balance
summary: See how many tracking hours your tokens have left, how many you have used, and which tokens are low or expired.
asked_as: [how many tokens do I have, how much time is left on my subscription, check my balance, my token says expired, low balance warning, how many hours left]
screens:
  - src/features/sim/SimPage.tsx
waswa_modules: [Token Subscription]
verified: code
checked_commit: a5889cd
---

Your tokens pay for tracking. The **Token Balance** tab of **Token Subscription** shows, for each token you hold, the hours left and the hours already used, and warns you when a token is running low or has expired. The balance belongs to your company account, so everyone in your company who can open this page sees the same balance.

## Before you start

- If you don't see **Token Subscription** in the left-hand menu, your role doesn't include it — ask your account administrator.

## Steps

1. In the left-hand menu, click **Token Subscription**. The page opens on the **Token Balance** tab.
2. Read the summary boxes at the top of **Your Token Balance**:
   - **Total Left** — hours left across all your tokens.
   - **Total Used** — hours already used.
   - **Active Tokens** — tokens that still have hours left.
   - **Expired** — tokens that have run out.
3. Look at the card for each token. Each card shows the token's name, **Hours Left**, **Hours Used**, a bar with the percentage remaining, and the total hours.
4. Check the label in the top corner of each card:
   - **ACTIVE** — the token has more than 48 hours left.
   - **LOW** — 48 hours or less are left. The card says "⚠ Less than 48 hours remaining — consider buying more tokens."
   - **EXPIRED** — no hours are left. The card says "⚠ Token expired — devices linked to this token are paused."
5. To get the latest figures, click **Refresh**.

The line at the top of the page also shows the total hours available and, when there are any, how many tokens are low or expired.

## What happens next

- If a token is low or expired, buy more tokens from the **Buy Tokens** or **Buy by Budget** tab.
- After a successful payment, the balance refreshes on its own.

## If something goes wrong

- **"Balance unavailable"** with "We couldn't load your token balance just now." — the console could not load your balance. Click **Try Again**. If it keeps happening, contact support.
- **A card called "No tokens" with 0 hours left and 0 used** — your account has no tokens. (The page doesn't show its "No Tokens Yet" message or **Browse Packages** button in this case.) Click the **Buy Tokens** tab to buy your first token package.
- **The balance didn't change after paying** — click **Refresh**. If the payment is still being confirmed, check the **Transactions** tab.
- This tab shows hours only. It does not show a date when your tokens run out.
- Tokens charged per event, command or other unit rather than per hour show 0 hours on their card; this tab can't show how many units they have left. Contact support if you need that figure.

## Related

- Buy tokens and pay with Mobile Money
- Buy tokens by budget
- See your token payment history
