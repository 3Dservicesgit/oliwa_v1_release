---
slug: pause-device-subscription
title: Pause or restore tracking for a device
summary: Pause a device's subscription to stop it using token hours, and restore it when you want tracking back.
asked_as: [pause tracking for a vehicle, stop billing for a car, suspend a tracker, vehicle is parked save tokens, resume tracking, unpause a device, restore subscription, which devices are subscribed]
screens:
  - src/features/sim/SimPage.tsx
waswa_modules: [Token Subscription]
verified: code
checked_commit: a5889cd
---

The **Subscriptions** tab lists your company's devices with their billing and subscription status. If a vehicle is off the road, you can pause its device so it stops sending data and stops using token hours, then restore it later.

## Before you start

- If you don't see **Token Subscription** in the left-hand menu, your role doesn't include it — ask your account administrator.
- While a device is paused it sends no data, so you won't see that vehicle's position or get its alerts.

## Steps

1. In the left-hand menu, click **Token Subscription**.
2. Click the **Subscriptions** tab. **Device Subscriptions** lists each device with its **Device**, **IMEI**, **Vehicle**, **Billing** and **Subscription** status.
3. Find the device in the list.
4. To pause it, click **⏸ Pause** in its **Actions** column. (This button shows only for devices that are active.)
5. In the **Pause Device** dialog, read the message (the device stops sending data and its token hours are conserved) and click **Pause Device**. Click **Cancel** to leave it running.
6. To restore a paused device, click **▶ Restore** in its **Actions** column.
7. In the **Restore Device** dialog, click **Restore Device**. The device resumes sending data and starts using token hours again.

## What happens next

- A message confirms the change, for example "Device [name] paused successfully." or "Device [name] restored successfully."
- The list and your token balance refresh. The device's **Subscription** status shows **paused** or **active**.
- To check the list again later, click **Refresh**.

## If something goes wrong

- **"Couldn't pause the device: …"** or **"Couldn't restore the device: …"** — the change was not made, and the message says why. For example, a device can't be restored when the token it is linked to has expired (buy more tokens first), and a device with no subscription set up can't be paused. Click **Refresh** to check the device's current status; if it still fails, contact support.
- **No Pause or Restore button (just "—")** — the device is neither active nor paused (for example, it is expired). Pausing and restoring only work on active or paused devices. If a token has expired, buy more tokens.
- **"No Devices Found"** — your account has no devices set up yet.
- **"Couldn't load your devices"** with **Try again** — the list didn't load. Click **Try again**.
- The **Billing** and **Subscription** columns always show the same status. A device with no subscription set up shows a status ending in "not_found" and has no Pause or Restore button.
- The web console cannot schedule a pause for later, or move tokens from one device to another. Pausing and restoring take effect straight away, one device at a time.

## Related

- Check your token balance
- Buy tokens and pay with Mobile Money
