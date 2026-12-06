---
slug: hire-an-asset-on-veba
title: Hire a vehicle or asset on the VEBA Marketplace
summary: Browse what other fleets offer for hire, send a booking request for the dates you need, and follow or cancel it.
asked_as: [hire a truck, rent a vehicle, book an asset, VEBA marketplace, request a booking, how do I hire equipment, cancel my booking, where is my booking request, did the owner approve my request]
screens:
  - src/features/veba/VebaPage.tsx
  - src/features/veba/components/BrowseMarketplace.tsx
  - src/features/veba/components/ListingCard.tsx
  - src/features/veba/components/BookingRequestModal.tsx
  - src/features/veba/components/MyBookings.tsx
waswa_modules: [VEBA Marketplace]
verified: code
checked_commit: a5889cd
---

The **VEBA Marketplace** lists vehicles and equipment that other fleets have put up for hire. You can browse them, send the owner a booking request for the dates you need, and follow the request until the owner answers.

## Before you start

- If you don't see **VEBA Marketplace** in the left-hand menu, your role doesn't include it — ask your account administrator.
- Sending and cancelling requests needs the **Operator** or **Administrator** role. With the **Viewer** role you can browse, but **Request booking** is greyed out.
- The marketplace records the request and the owner's answer. Payment, pickup and handover are arranged between you and the owner; the console does not take payment for a hire and has no way to message the owner.

## Steps: find an asset and request it

1. In the left-hand menu, click **VEBA Marketplace**. The **Browse** tab opens.
2. To narrow the list, type in **Search by asset, class, owner or place**, or select a class in the **All classes** drop-down.
3. Look at each listing's card: its name, class, owner and country, its rate and how it is charged (per day, hour, km or trip), when it is available, and whether an operator is included (**Operator incl.**).
4. On the listing you want, click **Request booking**. The **Request booking** dialog opens, showing the asset and its rate. The dialog always writes the rate as "/ day", even when the listing is charged per hour, km or trip; the card shows the real basis, and your request keeps the basis the owner set.
5. In **Start**, choose the first day you need it.
6. In **End**, choose the last day.
7. Optionally, in **Notes (optional)**, add pickup details or anything the owner should know.
8. Click **Send request**. The button shows **Sending...**.

The rate shown in the dialog is kept with your request; if the owner changes their rate later, your request keeps the old one.

## What happens next

The dialog closes and the message "Request sent. The owner will review it — you can follow it under **My Bookings**." appears. In the console, your requests are on the **My Requests** tab (there is no tab called "My Bookings"). The owner isn't sent a notification; they see your request on their **Requests Received** tab the next time they open it.

## Steps: follow or cancel a request

1. In the left-hand menu, click **VEBA Marketplace**.
2. Click the **My Requests** tab. It lists every request you have sent, with the asset, the owner, the dates, the **Rate snapshot** and the **Status**.
3. Read the status:
   - **Pending** — the owner hasn't answered yet.
   - **Approved** — the owner accepted ("Awaiting fulfillment").
   - **Rejected** — "Owner declined".
   - **Fulfilled** — the hire is done ("Completed").
   - **Cancelled** — "You cancelled".
4. To withdraw a request that is still **Pending**, click **Cancel** in its row.
5. In the **Cancel booking?** dialog, click **Cancel Booking**. This can't be undone.

The list doesn't update by itself; click **Refresh** to see the owner's latest answer.

## If something goes wrong

- **"Both start and end dates are required."** Choose both dates.
- **"End date must not be before the start date."** Pick an end date on or after the start date.
- **Request booking is greyed out.** Your role is **Viewer**. Ask your account administrator for the Operator role.
- **A card says "This is your asset" and "Your listing".** It is your own company's listing; you can't book it.
- **"Could not load bookings: …"** on **My Requests**. The list could not be loaded; the message says why. Click **Retry**.
- **A red message above the list after Cancel.** The request was not cancelled; the message says why. Click ✕ to close the message and try again.
- **"Nothing listed yet"** — no other fleet has listed anything. **"Nothing matches that search"** — clear the search or the class filter.
- **A red message with Try again.** The marketplace could not be loaded. Click **Try again**.
- **You can't cancel an approved request.** Only **Pending** requests have **Cancel**. Contact the owner directly.
- **The Owner column shows a code, not a company name.** That is the owner's account ID; the console doesn't show their company name there.

## Related

- List your vehicle or asset for hire on VEBA
- Approve or reject booking requests for your assets
