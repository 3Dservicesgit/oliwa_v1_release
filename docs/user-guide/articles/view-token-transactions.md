---
slug: view-token-transactions
title: See your token payment history
summary: List your token purchases with how many tokens you bought, what you paid, the date and whether the payment went through.
asked_as: [payment history, my receipts, did my payment go through, transaction list, past token purchases, check payment status, billing history]
screens:
  - src/features/sim/SimPage.tsx
waswa_modules: [Token Subscription]
verified: code
checked_commit: a5889cd
---

The **Transactions** tab lists your company's token purchases with each payment's status. Use it to check whether a payment went through.

## Before you start

- If you don't see **Token Subscription** in the left-hand menu, your role doesn't include it — ask your account administrator.

## Steps

1. In the left-hand menu, click **Token Subscription**.
2. Click the **Transactions** tab. **Transaction History** shows how many records there are.
3. Read each row: **Transaction ID** (the start of it), **Cost**, **Currency**, **Date** and **Status**. The **Tokens** column shows the package's reference code, not how many tokens you bought, and **Validity** shows what the package is charged per (for example, hour), not how long it lasts. The web console can't show the quantity or package name of a past purchase; **Cost** is the total you paid.
4. Check the **Status** of a payment: **successful** (or **success**) means it went through, **pending** means it is still being confirmed, **failed** means it did not go through, and **expired** means the payment was not confirmed in time (usually the phone prompt was not approved). If money did leave your Mobile Money account for an expired payment, contact support.
5. To get the latest list — for example after a payment that was still processing — click **Refresh**.

## What happens next

If a payment shows **successful** but your balance hasn't changed, click **Refresh** on the **Token Balance** tab.

## If something goes wrong

- **"No Transactions Yet"** — no purchases have been made on your account.
- **"Couldn't load your transactions"** with **Try again** — the history didn't load. Click **Try again**.
- **A recent payment is missing** — the tab doesn't reload on its own after a payment that failed or was still processing. Click **Refresh**.
- The web console cannot download, print or email receipts or statements, and it has no search or date filter on this tab. If you need a receipt, contact support with the transaction's date and amount.

## Related

- Fix a token payment that didn't go through
- Check your token balance
- Buy tokens and pay with Mobile Money
