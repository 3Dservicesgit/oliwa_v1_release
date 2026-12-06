---
slug: change-role-block-or-remove-a-user
title: Change a user's role, block or remove a user
summary: Change what a colleague can do, stop them signing in for a while, or take them off your account for good.
asked_as: [change user role, make someone an administrator, disable a user, deactivate a user, block a user, suspend a login, delete a user, remove a staff member, a staff member left the company, unblock a user, edit a user]
screens:
  - src/features/team/AccountRoutes.tsx
  - src/features/team/TeamPage.tsx
waswa_modules: [User Management]
verified: code
checked_commit: a5889cd
---

In **User Management** an administrator can change each user's role, block a user (they can't sign in until unblocked), or remove a user from the account entirely.

## Before you start

- Only an **Administrator** can do this. If you don't see **User Management** in the left-hand menu, your role doesn't include it — ask your account administrator.
- You can't change your own role, block yourself or remove yourself. Your own row is marked **(you)** and has no actions; ask another administrator.
- The console can't change a user's name, username or email after they are added. To correct these, remove the user and add them again.

## Steps: change a user's role

1. In the left-hand menu, click **User Management**.
2. Find the person in the list. To narrow it down, type in **Search by name, username or email…**.
3. In the **Role** column of their row, select **Administrator**, **Operator** or **Viewer** from the drop-down.

The change is saved as soon as you select it, and a message confirms it, for example "Jane Namubiru is now Operator." If the person is signed in at that moment, their menu changes after they reload the page or sign in again.

## Steps: block or unblock a user

1. In the left-hand menu, click **User Management**.
2. Find the person in the list.
3. In the **Actions** column of their row, click **Block**. A dialog asks "Block …?" and explains "They won't be able to sign in until you unblock them."
4. Click **Block** in the dialog.

Their **Status** changes to **Blocked** and the message "… is blocked." appears. To let them back in, click **Unblock** in their row, then **Unblock** in the dialog; the message "… can sign in again." appears.

## Steps: remove a user

1. In the left-hand menu, click **User Management**.
2. Find the person in the list.
3. In the **Actions** column of their row, click **Remove**. A dialog asks "Remove …?" and explains "They'll no longer be able to sign in or see your fleet. Their past activity stays in the audit trail."
4. Click **Remove** in the dialog.

The person disappears from the list and a message confirms it, for example "Jane Namubiru can no longer sign in."

## What happens next

Every change — role changes, blocking, unblocking and removals — is recorded in the audit trail (**User changed** or **User removed**), with who made it.

## If something goes wrong

- **A red message appears in the dialog.** The block, unblock or removal was not saved; the message says why. Click the button again, or **Cancel**.
- **A red message appears above the list after you change a role.** The role was not saved; the message says why. Click **Retry** to reload the list, then try again.
- **"You can't change your own role. Ask another administrator."** / **"You can't block yourself."** / **"You can't remove yourself."** Ask another administrator in your account to make the change.
- **"Only your account administrators can manage the team."** Your role is no longer Administrator.
- **The Role column shows a label instead of a drop-down.** That is your own row, or a user whose role isn't one of the three roles; it can't be changed here. Contact 3D Services if you need it changed.
- To close a dialog without changing anything, click **Cancel**.

## Related

- Add a user to your account
- Reset a user's password
- View the audit trail
