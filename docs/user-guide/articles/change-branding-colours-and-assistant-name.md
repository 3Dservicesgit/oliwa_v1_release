---
slug: change-branding-colours-and-assistant-name
title: Change your account's colours and assistant name
summary: Set your company's brand and accent colours and rename the Waswa assistant, for the web console and the OLIWA mobile app.
asked_as: [change the colours, change theme, use our company colours, rebrand the console, rename Waswa, change the assistant name, white label, custom branding, dark mode]
screens:
  - src/features/team/AccountRoutes.tsx
  - src/features/team/BrandingPage.tsx
waswa_modules: [User Management]
verified: code
checked_commit: a5889cd
---

An administrator can give the console your company's colours and give the assistant (Waswa) your own name for it. The change applies to everyone in your account, in this console and in the OLIWA mobile app.

The console has no light/dark mode switch and no per-person theme; branding is one look for the whole account.

## Before you start

- Branding is switched on per company by 3D Services. If you are an **Administrator** and there is no **Branding** tab in **User Management**, it hasn't been switched on for you — contact 3D Services.
- 3D Services may allow colours, the assistant name, or both. A part that isn't allowed shows "3D Services has not enabled colour changes for your account." or "3D Services has not enabled renaming the assistant for your account."

## Steps

1. In the left-hand menu, click **User Management**.
2. At the top of the page, click the **Branding** tab.
3. To use a ready-made colour pair, click one of the named colour buttons under **Colours**.
4. To pick your own **Brand colour** (headers and the main colour), click the colour square next to it and choose a colour, or type a colour code such as #1A5276 in the box.
5. To pick your own **Accent colour** (main buttons and highlights), do the same next to **Accent colour**.
6. To rename the assistant, type the new name in **Assistant name** (2 to 24 letters).
7. Check the **Preview** on the right. It shows a header, a button and the assistant's greeting in your choices before you save. The **+ Record fuel** button in the preview is only a sample; clicking it does nothing.
8. Click **Save**. The button shows **Saving…**.

## What happens next

The message "Saved. The console uses it now; the mobile app picks it up the next time it opens." appears, and the console changes to the new colours straight away. The round assistant button at the bottom right shows the first letter of the new name, and the assistant introduces itself with it.

Red, amber and green status colours don't change, so alerts and warnings always look the same.

## Undo or go back to the default

- Before saving, click **Undo changes** to go back to what is saved.
- To return to the standard look, click **Reset to default**. The console asks "Go back to OLIWA teal and “Waswa”?" Click **Reset** to confirm, or **Cancel**. The message "Back to the OLIWA defaults." appears. Only the parts 3D Services allows you to change are reset: if you may change only the assistant name, the colours stay as they are, even though the question mentions both.

## If something goes wrong

- **Save is greyed out.** Nothing has changed since the last save.
- **A red message under a colour or the name.** That value was refused, and the message says why — for example, a colour that text would be hard to read on. Choose another value.
- **A colour box has a red border.** The code isn't a full colour code. Type # followed by six letters or digits, or use the colour square.
- **Other people still see the old look.** The console picks up the new look when it is next opened or reloaded; the mobile app when it next opens.

## Related

- Ask Waswa a question in the web console
- Add a user to your account
