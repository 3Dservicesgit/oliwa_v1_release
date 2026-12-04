---
slug: buy-tokens-mobile-money
title: Buy tokens and pay with Mobile Money
summary: Choose a token package, pick how many you want and approve the Mobile Money prompt on your phone to top up your balance.
asked_as: [top up tokens, renew my subscription, buy more tokens, pay with mobile money, pay with MTN or Airtel, pay with M-Pesa, recharge tracking, extend my subscription, how much does tracking cost, can I pay by card]
screens:
  - src/features/sim/SimPage.tsx
  - src/features/fleet-dashboard/views.tsx
waswa_modules: [Token Subscription]
verified: code
checked_commit: a5889cd
---

Buy more tokens straight from the console. You pick a token package, choose a quantity, and the console sends a Mobile Money payment request to your phone. When you approve it, the tokens are added to your company's balance.

Mobile Money works for packages priced in UGX (MTN or Airtel) and KES (M-Pesa). Each package shows its own price, and the console shows the total before you pay.

## Before you start

- If you don't see **Token Subscription** in the left-hand menu, your role doesn't include it — ask your account administrator.
- Have the phone with your Mobile Money account nearby, with enough funds, so you can approve the payment.

## Steps

1. In the left-hand menu, click **Token Subscription**.
2. Click the **Buy Tokens** tab. (You can also click **+ Buy tokens** in the **Tokens** section of the **Dashboard**.)
3. Find the package you want under **Available Token Packages**. Each package shows its name, its type, its cost and what it is charged per (for example, per hour). To narrow the list, use **Filter by Product**, the search box or **Filter** — see "Find the right token package".
4. Click **Buy Now** on the package (in the compact **List**, **Small icons** and **Content** views the button is **Buy**). The **Buy Tokens** panel opens on the right, showing the package's **Cost**, **Billing Unit**, **Trigger** and **Scope**.
5. Under **Quantity**, click **+** or **-** to choose how many you want. **Total Cost** updates as you change it.
6. Under **Mobile Money Number**, leave the country code on the one it starts on: **+256** for a UGX package or **+254** for a KES package. The list also shows other countries (+255, +250, +211, +243, +1, +44), but the console can't take payment from them: the payment always goes to the Ugandan networks for a UGX package and to M-Pesa Kenya for a KES package, so a number with any other code will fail.
7. Type your Mobile Money number, for example 0771234567. You can include the leading 0 — the console removes it and adds the country code. Only digits are accepted.
8. Check the line under the number: it names the network the prompt goes to (MTN/Airtel or M-Pesa) and the full number it is sent to.
9. Click the **Pay** button at the bottom of the panel. The button shows the total to be charged, and stays greyed out until you have typed at least 9 digits.
10. When **Authorise the Payment** appears, check your phone and enter your Mobile Money PIN to approve the payment. Keep the console window open while it says "Waiting for confirmation… please keep this window open."
11. When **Payment Successful** appears, click **Done**.

## What happens next

- The success message says how many tokens were added, for example "1 × [package name] token has been added to your account."
- Your balance on the **Token Balance** tab refreshes, and the purchase appears on the **Transactions** tab.
- Sometimes the console shows "Purchase initiated! Your balance will update shortly." instead. In that case click **Refresh** on the **Token Balance** tab after a short while.

## If something goes wrong

- **"Payment Failed"** with a reason under it — the payment request was refused, and the reason says why (for example, that Mobile Money is not set up, or that the provider isn't accepting payments and no money was taken). If it says no money was taken, you can try again later; otherwise contact support.
- **"Payment Failed"** — "The transaction was not completed. Please try again." The payment was declined or cancelled on the phone, or the number or country code was wrong. Check the number, the country code and your Mobile Money balance, then click **Pay** again. If it fails again straight away, contact support rather than paying repeatedly.
- **"Payment is still processing."** — the console waited about three minutes without a final answer. Don't pay again straight away; open the **Transactions** tab and click **Refresh** there (the tab doesn't reload on its own after a payment that didn't succeed).
- **The Pay button is greyed out** — type at least 9 digits of your phone number.
- **No prompt arrived on the phone** — check that the number shown under the field is right and that the country code is +256 (UGX package) or +254 (KES package).
- **While "Authorise the Payment" is showing** there is no Cancel or Close button; it stays for up to about three minutes until the payment succeeds, fails or the console stops waiting.
- **Packages in other currencies** — for a package priced in any currency other than UGX or KES, the panel shows **Invoice Payment** and a **Request Invoice** button instead of Mobile Money. Choose the **Quantity** and click **Request Invoice**. The console records your request and shows "Request received" with a reference starting INV-REQ-. The invoice is not sent at that moment: 3D Services prepares it and sends it to your company's registered email (or to you) for bank transfer or card payment, and your tokens are added once it is paid. Quote the reference if you contact support. If the request can't be recorded, the panel says so and nothing is saved — try again.
- The web console cannot take card payments and has no auto-renew: tokens are only added when you buy them.

## Related

- Find the right token package
- Buy tokens by budget
- Check your token balance
- Fix a token payment that didn't go through
