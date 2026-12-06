---
slug: add-a-user
title: Add a user to your account
summary: Give a colleague their own sign-in to the console and choose what they can do - Administrator, Operator or Viewer.
asked_as: [add a user, create a login for my staff, give my colleague access, add team member, create an account for my manager, how many users can I have, new user]
screens:
  - src/features/team/AccountRoutes.tsx
  - src/features/team/TeamPage.tsx
waswa_modules: [User Management]
verified: code
checked_commit: a5889cd
---

Your company's account can have many users, each with their own username and password. An administrator adds them in **User Management** and chooses a role for each one.

## Before you start

- Only an **Administrator** can add users. If you don't see **User Management** in the left-hand menu, your role doesn't include it — ask your account administrator.
- Decide which role the person needs:
  - **Administrator** — "Everything, plus managing users and reading the audit trail".
  - **Operator** — "Monitor the fleet; manage geofences, alerts and bookings".
  - **Viewer** — "Look only — can't change anything".

## Steps

1. In the left-hand menu, click **User Management**. The list of people in your account opens.
2. Click **+ Add user**. The **Add a user** panel opens on the right.
3. In **Full name**, type the person's full name.
4. In **Username**, type the username they will sign in with (at least 3 characters; spaces are removed as you type).
5. Optionally, in **Email**, type their email address.
6. Look at **Password**. The console has already filled in a random password. Keep it, type your own (at least 8 characters), or click **New** to get another random one.
7. Under **What can they do?**, select **Administrator**, **Operator** or **Viewer**. **Viewer** is selected to start with.
8. Click **Add user**. The button shows **Adding…** while the user is created.

## What happens next

The panel closes and a green message appears above the list, for example "Jane Namubiru can now sign in as jane.mukwano. Their password is … — share it with them securely." Copy the password from this message and give it to the person privately; it is not shown again after you leave the page.

The new user appears in the list with the status **Active**. They can sign in straight away with that username and password. The counts at the top (**Users**, **Active**, **Administrators**) update.

The addition is recorded in the audit trail as **User added**.

## If something goes wrong

- **"Enter the person's full name."** The **Full name** is shorter than 2 characters.
- **"Choose a username of at least 3 characters."** Make the username longer.
- **"The password must be at least 8 characters."** Make the password longer, or click **New**.
- **"That username is already taken. Try another."** Usernames are unique; choose a different one.
- **"That email address doesn't look right."** Check the email, or leave it empty.
- **You lost the password before sharing it.** Reset it: see "Reset a user's password".
- To close the panel without adding anyone, click **Cancel** or **✕**.

## Related

- Change a user's role, block or remove a user
- Reset a user's password
- View the audit trail
