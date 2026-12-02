---
slug: change-or-reset-your-own-password
title: Change or reset your own password
summary: The web console has no change-password or forgot-password screen; an administrator in your account gives you a new password instead.
asked_as: [change my password, forgot my password, reset my password, update password, I can't remember my password, Forgot password? does nothing, how do I set a new password]
screens:
  - src/features/aegis/AegisDashboardPage.tsx
  - src/components/navigation/TopBar.tsx
  - src/features/team/TeamPage.tsx
waswa_modules: [User Management, Dashboard]
verified: code
checked_commit: a5889cd
---

The web console can't change or reset your own password yet. There is no change-password option in your profile, and **Forgot password?** on the sign-in box only shows the message "Password reset is not yet available. Please contact your administrator."

What you can do instead depends on your role.

## If you are not an administrator

1. Ask an **Administrator** in your company's account to reset your password.
2. Sign in with the new password they give you.

You can't choose the new password yourself: the console makes up a random one, and the administrator passes it on.

## If you are an administrator

You can't reset your own password in **User Management** — your own row, marked **(you)**, has no actions.

1. Ask another **Administrator** in your account to reset it for you (see "Reset a user's password").
2. If you are the only administrator, contact 3D Services.

## If something goes wrong

- **You are signed in and want a new password for safety.** The console can't change it while you are signed in. Ask another administrator to reset it, then sign in with the new password.
- **Your new password is not accepted.** Check that you typed it exactly as given; passwords are case-sensitive. If it still fails, ask for another reset.

## Related

- Reset a user's password
- Sign in to the web console
