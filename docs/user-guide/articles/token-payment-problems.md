---
slug: token-payment-problems
title: Fix a token payment that didn't go through
summary: What to do when a Mobile Money token payment fails, keeps processing, or was paid but the tokens haven't appeared.
asked_as: [I paid but no tokens, payment failed, mobile money prompt not received, payment stuck processing, tokens not added, I was charged but balance did not change, request an invoice]
screens:
  - src/features/sim/SimPage.tsx
waswa_modules: [Token Subscription]
verified: code
checked_commit: a5889cd
---

After you click **Pay** on the **Buy Tokens** panel or the **Buy by Budget** tab, the console sends a Mobile Money request to your phone and waits up to about three minutes for the answer. Here is what each outcome means and what to do.

## Before you start

- If you don't see **Token Subscription** in the left-hand menu, your role doesn't include it — ask your account administrator.

## Steps

1. If you didn't get a prompt on your phone, check the line under **Mobile Money Number**: it shows the country code and number the prompt was sent to. The country code must be **+256** for a UGX package or **+254** for a KES package; the other countries in the list can't be paid from. Correct the code or number if needed.
2. If you see **Payment Failed** with a reason (for example, that Mobile Money isn't set up, or that no money was taken), follow what it says. If it says only "The transaction was not completed. Please try again." or "Payment failed. Please try again.", check your Mobile Money balance, the number and the country code, then click **Pay** again. If it fails again straight away, contact support instead of paying repeatedly.
3. If you see "Payment is still processing.", don't pay again yet. In the left-hand menu, click **Token Subscription**, then click the **Transactions** tab.
4. Click **Refresh** on the **Transactions** tab and find your payment by its date.
5. Read its **Status**: **successful** (or **success**), **pending**, **failed** or **expired** (the payment was not confirmed in time).
6. If it shows **successful**, click the **Token Balance** tab and click **Refresh** to see the new tokens.
7. If it still shows **pending** after a while, or shows **failed** but money left your Mobile Money account, contact support with the date, amount and the phone number you paid from.

## What happens next

When a payment succeeds, the tokens are added to your company's balance and appear on the **Token Balance** tab.

## If something goes wrong

- **Keep the window open while paying.** While it says "Waiting for confirmation… please keep this window open." there is no Cancel or Close button, for up to about three minutes. If you close or reload the browser tab, the console stops waiting, but the payment can still go through — check the **Transactions** tab and click **Refresh**.
- **Paying in a currency other than UGX or KES** — Mobile Money isn't offered. Click **Request Invoice**: you get a reference starting INV-REQ-, and 3D Services prepares the invoice and sends it to you. Nothing is sent automatically at the moment you request it, so if you haven't received the invoice, contact support and quote the reference.
- The web console cannot cancel or refund a payment. Contact support for that.

## Related

- Buy tokens and pay with Mobile Money
- Buy tokens by budget
- See your token payment history
