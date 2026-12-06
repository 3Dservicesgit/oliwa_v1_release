---
slug: find-your-way-around-the-console
title: Find your way around the web console
summary: Use the left-hand menu to open each part of the console, and the top bar for notifications, your profile and logging out.
asked_as: [where is the menu, how do I navigate the console, I can't find a page, how do I log out, where are my notifications, what is my client ID, which role do I have, the menu is missing items]
screens:
  - src/components/navigation/Sidebar.tsx
  - src/components/navigation/NavRail.tsx
  - src/components/navigation/TopBar.tsx
  - src/auth/modules.ts
  - src/auth/ProtectedRoute.tsx
waswa_modules: [Dashboard]
verified: code
checked_commit: a5889cd
---

Every page of the web console has the same frame: a top bar across the top of the window, and the menu down the left-hand side. The page you opened fills the rest of the window.

## The left-hand menu

The left-hand menu lists the parts of the console your role can open. With a full-size browser window you see two columns:

- a narrow column of icons on the far left;
- next to it, a wider menu headed **Console** with the name of each page.

Both open the same pages. The page you are on is highlighted.

The menu can show these entries, in this order:

- **Dashboard**
- **Live Monitoring**
- **Track Playback**
- **Reports**
- **Geofences & Zones**
- **Events & Alerts**
- **Drivers**
- **Fuel Refill**
- **Token Subscription**
- **VEBA Marketplace**
- **User Management**

**Dashboard** is shown to everyone. Every other entry appears only if your role includes it, so your menu may be shorter than this list. **Audit Trail** is not a menu entry of its own; it is a tab inside **User Management**.

### Steps: open a page

1. Find the page's name in the left-hand menu.
2. Click it.

If your browser window is narrow, the wider menu with the page names is hidden and only the column of icons shows. Hover over an icon to see the page's name, or make the window wider to bring the full menu back.

## The top bar

The top bar runs across the top of every page. From left to right it shows:

- the console's name;
- a search box. **It does not search anything yet**: typing in it has no effect. To find a vehicle, use the search box on **Live Monitoring** instead (see Related);
- your company's name;
- the bell icon (**Notifications**);
- your initial and your name with your role, which opens your profile;
- **Logout**.

### Steps: check your notifications

1. Click the bell icon in the top bar. A red number on the bell is how many notifications you have not seen yet.
2. Read the list that opens. It shows your 10 most recent notifications: the alert's name, the vehicle, the zone it entered or exited (for geofence alerts), the time it was raised and the kind of alert.
3. Click anywhere outside the list to close it.

Opening the list marks all your notifications as read, so the red number on the bell clears. If there are none, the list says "No notifications yet". The bell checks for new notifications every 30 seconds.

Clicking a notification in the list does not open it or take you to the alert; at most it marks that one notification as read. If the list can't be loaded, it says "Couldn't load your notifications." with **Try again**.

To see older notifications, open **Events & Alerts** from the left-hand menu. The **View all in Events & Notifications** button at the bottom of the bell's list only closes the list; it does not open that page.

### Steps: see your profile, company and client ID

1. Click your initial or your name in the top bar. Your profile opens.
2. Under **Company**, read your company's name and its **Client ID**.
3. To copy the client ID, click **Copy** next to it. The button changes to **Copied**.
4. Under **Signed in as**, read your name, your username and your **Role:** (**Administrator**, **Operator** or **Viewer**).
5. Click anywhere outside the profile to close it.

### Steps: log out

1. Click **Logout** in the top bar.

You can also log out from **Log out** in your profile, or from **LogOut - Exit** at the bottom of the left-hand menu. All three sign you out and take you back to the sign-in box.

In a narrow browser window the **Logout** button in the top bar and the wider left-hand menu are hidden; click your initial in the top bar and use **Log out** in your profile instead.

## If something goes wrong

- **A page is missing from the menu.** Your role doesn't include it. Ask your account administrator.
- **A page says "Access Denied" and "This page isn't available on your account."** You opened a page your role doesn't include, for example from a link. Ask your account administrator to request access.
- **A page says "Couldn't open this page".** The console could not check what your role allows. Check your connection and click **Try again**.
- **Menu entries look greyed out for a moment after you sign in.** The console is still checking your role. They become clickable once it has finished.

## Related

- Sign in to the web console
- View your alerts
- Understand the dashboard
- See where your vehicles are now
- Find a vehicle on the live map
