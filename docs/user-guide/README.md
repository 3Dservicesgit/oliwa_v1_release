# OLIWA web console — user guide

Task-by-task instructions for the **OLIWA web console** (the tracking console
customers open in a browser), one article per thing a person wants to do
("Create a geofence", "Download a trip report"). They are written from this
repository's own source, and they are what Waswa AI reads when someone asks
"how do I …?" from the web console.

**This is not the mobile app guide.** The mobile app has its own guide
(oliwa-mobile/docs/user-guide), with its own screens and words — a bottom
bar, a ☰ menu, "tap". Nothing here may be copied from it. Every step in this
guide was found in this repository's code.

**These articles are published.** Every article in `articles/` is synced into
Waswa's knowledge base as "OLIWA Web Console Guide: <title>" by
`.claude/skills/kb-sync/scripts/kb_sync.py`, and customers are answered from
them. Keep them true to the console as it is, not as it is planned to be.

## Article format

One Markdown file per task, `articles/<slug>.md`:

```markdown
---
slug: create-geofence            # stable id; never rename a published slug
title: Create a geofence         # the task, as a person would say it
summary: Draw a zone on the map and get alerted when vehicles enter or leave it.
asked_as: [add a geofence, draw a zone]   # optional: how people phrase it
screens:                         # source files the steps depend on
  - src/features/geofences/GeofencesPage.tsx
waswa_modules: [Geofences & Zones]   # the console's module names (auth/modules.ts)
verified: code                   # browser = steps walked in a running console
                                 # code    = read from source, not yet walked
checked_commit: a5889cd          # console commit the steps were last checked at
---

Short intro: what this does and when you would use it.

## Before you start      (only if something is required first)
## Steps                 (numbered; one action per step)
## What happens next
## If something goes wrong
## Related               (other article titles)
```

## Writing rules

1. **Use the console's exact words** for menu items, buttons, tabs, fields and
   messages, in **bold**: click **Create Geofence**, not "click the add
   button". Quote messages exactly as the code writes them.
2. **Web words, not phone words.** Click, select, type, scroll, the left-hand
   menu, the top bar, a dialog. Never "tap", "swipe", "bottom bar" or "☰".
3. **Navigation from a place everyone can find**: start from the left-hand
   menu or the top bar. Use the label the menu shows (`navLabel` in
   src/auth/modules.ts), which is not always the module name: the "Track
   Report" module is **Track Playback** in the menu.
4. **One action per numbered step.** Put choices and limits in the step they
   apply to.
5. **Say what the console cannot do** rather than leaving it out — Waswa needs
   to be able to say "the web console can't do that yet" instead of
   guessing. A button that does nothing, a "coming soon" label, a disabled
   control, or a panel that shows sample data is **not available**: never
   describe it as working.
6. **Menus depend on the account's role.** If a page needs a permission the
   person may not have, say so in "Before you start": "If you don't see
   **Drivers** in the menu, your role doesn't include it — ask your account
   administrator."
7. **Add `asked_as` when people use other words** than the console does.
8. **No prices or currency amounts.** Waswa never quotes prices.
9. **No internal names**: no endpoints, component names, file paths,
   permission codes or staff-only detail in the body. Those belong in the
   front matter.
10. **No promises about features that are coming.**

## Validating and publishing

```
python .claude/skills/kb-sync/scripts/kb_sync.py validate
python .claude/skills/kb-sync/scripts/kb_sync.py changed      # what may be stale
python .claude/skills/kb-sync/scripts/kb_sync.py publish --dry-run
python .claude/skills/kb-sync/scripts/kb_sync.py publish      # versions await review
```

Publishing needs the backend to know the `oliwa-web` guide (navas-core-apis,
`waswa_app_guide.APPS`) and a staff token in the environment
(`NAVAS_KB_TOKEN`, or `NAVAS_KB_USERNAME` / `NAVAS_KB_PASSWORD`;
`NAVAS_API_BASE` for another server). Without `--publish` the new versions
wait for review in the Waswa AI Console of the CMS.

Pages a customer cannot use (sample-data screens, staff-only screens) are
listed with the reason in `undocumented-screens.txt`.
