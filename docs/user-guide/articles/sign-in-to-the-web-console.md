---
slug: sign-in-to-the-web-console
title: Sign in to the web console
summary: Sign in with your username and password; the console opens on your dashboard.
asked_as: [how do I log in, login to the console, I can't sign in, forgot my password, reset password, invalid credentials, where do I enter my password]
screens:
  - src/features/aegis/AegisDashboardPage.tsx
  - src/auth/AuthContext.tsx
waswa_modules: [Dashboard]
verified: code
checked_commit: a5889cd
---

When you open the web console and are not signed in, a sign-in box titled **Login & Authentication** opens over the dashboard. Sign in there with the username and password your account administrator gave you.

## Steps

1. Open the web console in your browser. The sign-in box opens.
2. In **Enter Username**, type your username.
3. In **Enter Password**, type your password.
4. Click **Login →**, or press Enter. The button shows **Signing in…** while the console checks your details.

## What happens next

The sign-in box closes and your **Dashboard** shows, with your own fleet's figures. The left-hand menu shows the pages your role can open.

The console does not ask for a one-time code when you sign in.

## If something goes wrong

- **"Email and password are required."** One of the two fields is empty. Fill in both and try again.
- **"Invalid credentials, try again"** (or another message under the fields). The username or password was not accepted. Check them and try again.
- **You forgot your password.** The console can't reset a password yet: clicking **Forgot password?** only shows "Password reset is not yet available. Please contact your administrator." Ask your account administrator.
- **Remember device (30 days).** This box has no effect in the current console; ticking or clearing it does not change how you are signed in.

## Related

- Find your way around the web console
- Understand the dashboard
- Change or reset your own password
