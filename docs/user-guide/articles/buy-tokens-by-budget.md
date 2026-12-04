---
slug: buy-tokens-by-budget
title: Buy tokens by budget
summary: Type how much you want to spend and the console works out how many tokens that buys, then you pay with Mobile Money.
asked_as: [how many tokens can I get for my money, I have a fixed amount to spend, buy tokens with a set amount, budget calculator, spend a certain amount on tokens]
screens:
  - src/features/sim/SimPage.tsx
waswa_modules: [Token Subscription]
verified: code
checked_commit: a5889cd
---

If you have a set amount to spend, the **Buy by Budget** tab works out how many tokens of a package it buys, what that costs, and how much of your budget is left over. You then pay with Mobile Money. This tab works with UGX and KES only.

## Before you start

- If you don't see **Token Subscription** in the left-hand menu, your role doesn't include it — ask your account administrator.
- Have the phone with your Mobile Money account nearby so you can approve the payment.

## Steps

1. In the left-hand menu, click **Token Subscription**.
2. Click the **Buy by Budget** tab.
3. Under **Select Currency**, click **UGX** or **KES**. A currency marked **(N/A)** has no packages and can't be selected.
4. Under **Select Product**, select a product from the list.
5. Under **Select Token**, click the package you want, or click its **Select** button. The first package is selected for you; the chosen one shows **✓ Selected**. Each package shows its price.
6. Under **Enter Your Budget**, type the amount you want to spend. The **Token rate** under the field shows the price of one token.
7. Check the result: **Tokens** (how many you get), **Cost** (what they cost) and **Change** (what is left of your budget). The **Order Summary** on the right shows the same.
8. Under **Mobile Money Number**, type your number, for example 0771234567. You can include the leading 0. Leave the country code on **+256** for UGX or **+254** for KES: the list also shows other countries, but the console can't take payment from them, so a number with any other code will fail.
9. Click the **Pay … via Mobile Money** button under **Order Summary**. It shows the total to be charged, and stays greyed out until you get at least one token and have typed at least 9 digits.
10. When **Authorise the Payment** appears, enter your Mobile Money PIN on your phone. Keep the console window open.
11. When **Payment Successful** appears, click **Done**.

## What happens next

- The success message says how many tokens you bought and the total.
- Your balance refreshes, and the purchase appears on the **Transactions** tab.
- You are only charged for whole tokens. Any leftover amount is shown as **Unused from budget** and is not charged.

## If something goes wrong

- **"Budget too low. Minimum: …"** — your budget is less than the price of one token. Increase it to at least the amount shown.
- **"No [currency] tokens found for this product. Try a different currency or product."** — that product has no packages in the currency you picked.
- **"Could not load tokens for this product. Please try again."** — select the product again.
- **"No products available. Contact support."** or **"No Packages Available"** — nothing is set up for your account; contact support.
- **"Payment failed: …"** — the payment request was refused, and the message says why (for example, that Mobile Money is not set up, or that the provider isn't accepting payments and no money was taken). If it says no money was taken, you can try again later; otherwise contact support.
- **"Payment failed. Please try again."** with no reason — the payment was declined or cancelled on the phone, or the number or country code was wrong. Check the number, the country code and your Mobile Money balance and try again. If it fails again straight away, contact support rather than paying repeatedly.
- **"Payment is still processing. Check your Transactions tab for updates."** — don't pay again straight away; open the **Transactions** tab and click **Refresh** there.
- **While "Authorise the Payment" is showing** there is no Cancel or Close button; it stays for up to about three minutes.

## Related

- Buy tokens and pay with Mobile Money
- Check your token balance
- Fix a token payment that didn't go through
