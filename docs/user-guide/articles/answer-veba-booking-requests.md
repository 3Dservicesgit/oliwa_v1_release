---
slug: answer-veba-booking-requests
title: Approve or reject booking requests for your assets
summary: See who wants to hire your listed vehicles, approve or reject each request, and mark a hire as fulfilled when it is done.
asked_as: [someone wants to hire my truck, approve a booking, reject a booking, booking requests, accept a hire request, decline a request, mark booking complete, fulfill a booking]
screens:
  - src/features/veba/VebaPage.tsx
  - src/features/veba/components/IncomingBookingRequests.tsx
waswa_modules: [VEBA Marketplace]
verified: code
checked_commit: a5889cd
---

When another fleet asks to hire one of your listed assets, the request appears on the **Requests Received** tab of the **VEBA Marketplace**. You approve or reject it there, and mark it fulfilled once the hire is over.

## Before you start

- Approving, rejecting and fulfilling requests needs the **Administrator** role. With another role you can see the requests, but the buttons are greyed out. If you don't see **VEBA Marketplace** in the left-hand menu at all, your role doesn't include it — ask your account administrator.

## Steps: approve or reject a request

1. In the left-hand menu, click **VEBA Marketplace**.
2. Click the **Requests Received** tab. Each row shows the **Asset**, the **Requester**, the **Dates** asked for, the **Rate** at the time of the request, and the **Status**. The requester's notes, if any, show next to the buttons; hover over them to read them in full.
3. In a **Pending** row, click **Approve** to accept it. It changes to **Approved** straight away, without asking.
4. Or click **Reject** to decline it. In the **Reject booking?** dialog, click **Reject**. The dialog says the requester gets notified, but the console doesn't send them a notification: they see your answer only when they open or refresh their **My Requests** tab.

## Steps: mark a hire as fulfilled

1. On the **Requests Received** tab, find the **Approved** request.
2. Click **Fulfill**.
3. In the **Mark as fulfilled?** dialog, click **Mark Fulfilled**. This confirms the hire is complete and the asset returned or the service delivered.

The status changes to **Fulfilled**.

## What happens next

The requester sees your answer on their **My Requests** tab the next time they open or refresh it; the console doesn't notify them by message, email or alert. Likewise, you aren't notified when a new request arrives, so check **Requests Received** regularly. Arranging payment, pickup and handover is between you and the requester; the console does not take payment for hires.

## If something goes wrong

- **"No booking requests yet"** — nobody has asked to hire your assets yet.
- **The Requester column shows codes, not a company name.** The console shows the requesting account's IDs there, not its name. Contact 3D Services if you need to know who it is.
- **"Could not load booking requests: …"** The list could not be loaded; the message says why. Click **Retry**.
- **A red message above the list after Approve, Reject or Fulfill.** That change was not saved; the message says why. The list stays as it was. Click ✕ to close the message and try again.
- **New requests don't appear.** The list doesn't update by itself; click **Refresh**.
- **You can't undo an approval or a rejection.** There is no button to change your answer once given.

## Related

- List your vehicle or asset for hire on VEBA
- Hire a vehicle or asset on the VEBA Marketplace
