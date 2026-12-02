---
slug: reset-a-users-password
title: Reset a user's password
summary: Give a colleague who forgot their password a new one from User Management.
asked_as: [reset password for my staff, my colleague forgot their password, a user is locked out, give someone a new password, reset user password]
screens:
  - src/features/team/AccountRoutes.tsx
  - src/features/team/TeamPage.tsx
waswa_modules: [User Management]
verified: code
checked_commit: a5889cd
---

When someone in your account forgets their password, an administrator can give them a new one. The console makes up the new password and shows it to you once, for you to pass on.

## Before you start

- Only an **Administrator** can reset passwords. If you don't see **User Management** in the left-hand menu, your role doesn't include it — ask your account administrator.
- You can't reset your own password here (your row, marked **(you)**, has no actions). Ask another administrator in your account, or see "Change or reset your own password".

## Steps

1. In the left-hand menu, click **User Management**.
2. Find the person in the list. To narrow it down, type in **Search by name, username or email…**.
3. In the **Actions** column of their row, click **Reset password**. A dialog asks "Reset password?" and explains that the person will need a new password to sign in.
4. Click **Reset password** in the dialog. The button shows **Working…** while the password is changed.

## What happens next

The dialog closes and a green message appears above the list: "New password for (their username): (the new password) — share it securely; it's shown once." Copy the password from the message and give it to the person privately. Their old password stops working.

The console does not email the new password to them, and you choose no password yourself: it is always a random one.

The reset is recorded in the audit trail as **Password reset**.

## If something goes wrong

- **A red message appears in the dialog.** The password was not reset; the message says why. Try again, or click **Cancel**.
- **The person is blocked.** A new password doesn't unblock them. Click **Unblock** in their row as well.
- **You closed the page before copying the password.** Reset it again; the console can't show the earlier one.

## Related

- Change or reset your own password
- Add a user to your account
- Change a user's role, block or remove a user
