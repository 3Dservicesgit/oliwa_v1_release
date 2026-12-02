---
slug: view-the-audit-trail
title: View the audit trail
summary: See who in your account signed in and when, failed sign-in attempts, and every change to your team, and download it as a CSV file.
asked_as: [audit trail, audit log, who logged in, login history, failed logins, who added this user, activity log, who changed what, export audit log, sign-in history]
screens:
  - src/features/team/AccountRoutes.tsx
  - src/features/team/TeamAuditPage.tsx
waswa_modules: [Audit Trail, User Management]
verified: code
checked_commit: a5889cd
---

The audit trail lists sign-ins, sign-outs and failed sign-in attempts for everyone in your account, and every change to your team: users added, changed, removed, and passwords reset. It is a tab inside **User Management**, not a separate menu entry.

## Before you start

Only an **Administrator** can see the audit trail. If you don't see **User Management** in the left-hand menu, or there is no **Audit trail** tab in it, your role doesn't include it — ask your account administrator.

## Steps

1. In the left-hand menu, click **User Management**.
2. At the top of the page, click the **Audit trail** tab. The **Audit Trail** page opens, showing the last **7 days**.
3. To change the period, click **Today**, **7 days**, **30 days** or **90 days**. **Today** means the last 24 hours, not since midnight, so it can include yesterday evening.
4. To show only one kind of event, click **Sign-ins**, **Failed sign-ins** or **Team changes**. Click **Everything** to show all kinds again.
5. To show one person's activity, select their name in the **Everyone** drop-down on the right. It lists only people who already appear in the rows for the chosen period and kind; someone with no events there can't be picked.
6. To save what is shown, click **Download CSV**.

## What you see

- Three counts at the top: **Sign-ins**, **People who signed in** and **Failed sign-ins**. The failed count turns red when there are any. They count only the rows loaded for the chosen period and kind, so with **Team changes** selected all three show 0, and with **Sign-ins** selected **Failed sign-ins** shows 0. Choosing a person doesn't change them. For true totals, select **Everything**.
- A table with **When**, **Who**, **What**, **Detail** and **IP address**. **What** is usually one of **Signed in**, **Signed out**, **Failed sign-in**, **User added**, **User changed**, **Password reset** or **User removed**; under **Everything**, other recorded actions for your account can appear too, named in plain words.

The downloaded file is named audit-trail- followed by today's date, and has the same columns. It contains only the rows shown, so pick the period, kind and person first.

## If something goes wrong

- **"Nothing recorded in this period."** No events match. Choose a longer period or **Everything**.
- **"Showing the latest 500 events — choose a shorter period to see everything."** The list stops at 500 events. Pick a shorter period, or one kind of event.
- **Download CSV is greyed out.** There are no rows to download.
- **A red message appears.** The audit trail could not be loaded. Click another period, or reload the page.

## Related

- Change a user's role, block or remove a user
- Add a user to your account
