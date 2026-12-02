---
slug: ask-waswa-in-the-console
title: Ask Waswa a question in the web console
summary: Open the Waswa assistant from the round button at the bottom right, ask about your vehicles, tokens, trips or how OLIWA works, and start a new chat.
asked_as: [how do I use Waswa, open the assistant, chat with Waswa, where is the AI assistant, ask the AI, start a new chat, clear the chat, Waswa is not answering, Waswa could not be reached, the W button]
screens:
  - src/components/waswa/WaswaProvider.tsx
  - src/components/waswa/WaswaDrawer.tsx
  - src/components/waswa/WaswaWidgets.tsx
  - src/branding/branding.ts
waswa_modules: [Dashboard]
verified: code
checked_commit: a5889cd
---

Waswa is the assistant built into the web console. You can ask it about your vehicles, tokens, trips, or how to do something in OLIWA, from any page.

Your company may have given the assistant its own name. If so, everything below is the same, but the console shows that name instead of "Waswa", and the round button shows its first letter.

## Steps

1. On any page, click the round button at the bottom right of the window. It shows the first letter of the assistant's name (**W** for Waswa). The chat panel opens on the right, titled **Waswa AI • Co-Pilot Chat**.
2. Click the box at the bottom, **Ask Waswa…**, and type your question.
3. Press Enter, or click the arrow button next to the box. While it works, the chat shows **Waswa is thinking…**.
4. Read the answer in the chat.
5. To ask a follow-up, type it in the same box. Waswa keeps the conversation going, so you can refer to what was said before.
6. Instead of typing, you can click one of the suggestions under **Try asking**, such as **How many tokens do I have?**.
7. To close the panel, click **✕** at the top right, or click anywhere outside it.

Under the title, **Context:** shows the page you are on; Waswa uses it to understand your question. The round button is the only way to open Waswa: no page of the web console has its own "Ask Waswa" box or suggestion buttons.

## Start a new chat

1. Click **New** at the top of the chat panel.

The chat clears and your next question starts a fresh conversation, so Waswa doesn't carry over what you asked before. If an answer was still on its way, it is dropped.

## What happens next

- An answer marked **✓ Verified answer** used information approved by 3D Services.
- Under each answer you can click **Helpful** or **Wrong** — see "Rate a Waswa answer".
- Closing the panel keeps the chat; it is still there when you open it again. Reloading the page or signing out clears it.

## If something goes wrong

- **"Waswa could not be reached. Please try again."** or **"Waswa is taking too long to answer. Please try again."** Click **Try again** under the message to send the same question again.
- **Another red message**, for example about asking too quickly. Wait a moment, then click **Try again**.
- **The round button is grey, and the box says "Waswa is off".** Waswa is switched off in this browser. See "Turn Waswa on or off".
- **You can't see the round button.** It sits behind open dialogs and side panels; close them and it appears again.

## Related

- Rate a Waswa answer
- Turn Waswa on or off
- Change your account's colours and assistant name
