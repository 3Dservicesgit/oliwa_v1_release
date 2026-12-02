---
slug: list-an-asset-on-veba
title: List your vehicle or asset for hire on VEBA
summary: Put an idle vehicle up for hire on the VEBA Marketplace, then edit, pause or archive the listing.
asked_as: [list my truck for hire, rent out my vehicle, put an asset on the marketplace, earn from idle vehicles, edit my listing, change my hire rate, pause my listing, remove my listing, delete a listing, add a photo to my listing]
screens:
  - src/features/veba/VebaPage.tsx
  - src/features/veba/components/MyListings.tsx
  - src/features/veba/components/CreateListingDrawer.tsx
  - src/features/veba/components/EditListingDrawer.tsx
  - src/features/veba/components/AssetPhotoUpload.tsx
  - src/features/veba/components/ListingCard.tsx
waswa_modules: [VEBA Marketplace]
verified: code
checked_commit: a5889cd
---

You can offer one of your tracked vehicles or units for hire on the **VEBA Marketplace**. Other fleets see it on their **Browse** tab and can send you booking requests.

## Before you start

- Creating and changing listings needs the **Administrator** role. With another role, **+ New Listing** and the listing buttons are greyed out. If you don't see **VEBA Marketplace** in the left-hand menu at all, your role doesn't include it — ask your account administrator.
- The vehicle must be one of your account's units; you choose it from a list.

## Steps: create a listing

1. In the left-hand menu, click **VEBA Marketplace**.
2. Click the **My Listings** tab.
3. Click **+ New Listing**. The **New Marketplace Listing** panel opens on the right.
4. Under **Select Unit**, select the vehicle in the **— Choose a unit —** drop-down. Its details appear under it.
5. Optionally, under **Vehicle Details (VIN Lookup)**, type the 17-character VIN (it is filled in if the unit already has one) and click **Decode VIN** to fill in make, model and year.
6. Optionally, under **Asset photo**, click **Click to add a photo** and choose a JPG, PNG or WebP picture of up to 5 MB. Only the size is checked here: another kind of picture is accepted in the panel but not saved. The photo is uploaded after the listing is published, and if that upload fails the console doesn't tell you — the listing is published without a photo. If that happens, add the photo from the **Browse** tab (see below).
7. Under **Pricing**, type the **Daily rate**.
8. Check the **Currency** and change it if needed.
9. In **Pricing basis**, select **Per day**, **Per hour**, **Per km** or **Per trip**.
10. Optionally, type an **Hourly rate** as well.
11. Under **Availability**, optionally choose **From** and **To (open-ended if blank)** dates. Leave both empty if it is available now with no end date.
12. Tick **Operator included** if a driver or operator comes with it.
13. Under **Visibility & notes**, leave **Marketplace public** selected so other fleets can see it, or choose **Tenant-private** to keep it within your own account.
14. Optionally, type **Notes** — condition, certifications, what's included.
15. Click **Publish listing**. The button shows **Publishing...**.

## What happens next

The panel closes. A **Marketplace public** listing shows on every fleet's **Browse** tab with **Request booking**, and on your own **Browse** tab marked **Your listing**. Requests for it arrive on your **Requests Received** tab.

**My Listings** shows only your own account's listings, in every status — **Active**, **Paused**, **Archived** — and both public and **Tenant-private** ones.

## Steps: change, pause, archive or bring back a listing

1. In the left-hand menu, click **VEBA Marketplace**.
2. Click the **My Listings** tab.
3. To find your listing, type in **Search by name, IMEI, VIN, car make/model...**.
4. In your listing's row, under **Actions**, click:
   - **Edit** — opens **Edit Listing**, where you can change the photo, pricing, availability dates, **Geographic scope** (for example "Kampala only"), **Operator included**, visibility and notes. Click **Save changes** when done. A new photo is saved as soon as you choose it, not with **Save changes**, and **Cancel** doesn't undo it. Choosing a photo also reloads the panel and clears anything you had typed, so change the photo first, or on its own, then make your other changes. **Remove** under the photo doesn't delete a saved photo — the console can't remove a listing's photo, only replace it.
   - **Pause** — takes the listing off the marketplace. It happens straight away, without asking.
   - **Archive** — retires the listing. The dialog **Archive listing?** explains "Existing bookings will continue, but no new ones can be requested." Click **Archive** to confirm.
   - **Reactivate** (on a **Paused** listing) — puts it back on the marketplace.
   - **Unarchive** (on an **Archived** listing) — the dialog **Unarchive listing?** says "This listing will become active and visible on the marketplace again." Click **Unarchive** to confirm.

A paused or archived listing stays in **My Listings** with its status, so you can bring it back at any time.

To change only the photo, you can also hover over your listing's photo on the **Browse** tab, click **Change photo** (or **Add photo** if it has none) and choose a new picture.

## If something goes wrong

- **"Please select a device / unit."** Choose a unit first.
- **"No units found"** under **Select Unit**. Your account has no units yet; check **Live Monitoring**, or contact 3D Services.
- **"Couldn't load your units"** under **Select Unit**. The list didn't load; click **Try again**.
- **"Daily rate must be a positive number."** Type a number above zero.
- **"Hourly rate, if provided, must be positive."** Clear the hourly rate or type a number above zero.
- **"Availability end date must not be before the start date."** Fix the dates.
- **"VIN must be exactly 17 characters."**, **"VIN not recognized. Please check and try again."** or **"VIN lookup failed. Check your internet connection."** The VIN lookup is optional; you can publish without it.
- **"Photo exceeds 5 MB limit."** or **"Only JPG, PNG, or WebP allowed."** Choose a smaller picture or another format.
- **The listing was published but has no photo.** The photo upload failed without a message. Add it from your listing's card on the **Browse** tab with **Add photo**.
- **"Could not load listings: …"** The list could not be loaded; the message after the colon says why. Click **Retry**.
- **A red message above the list after Pause, Reactivate, Archive or Unarchive.** That change was not saved; the message says why. The list stays as it was. Click ✕ to close the message and try again.
- **You want to delete a listing.** The console has no delete button for listings. Use **Archive** instead; an archived listing can't be booked.

## Related

- Approve or reject booking requests for your assets
- Hire a vehicle or asset on the VEBA Marketplace
