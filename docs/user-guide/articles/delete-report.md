---
slug: delete-report
title: Delete a report
summary: Remove a report from your Previous Reports list on the Reports page.
asked_as: [remove an old report, clear my report history, delete a failed report]
screens:
  - src/features/reports/ReportsPage.tsx
waswa_modules: [Reports]
verified: code
checked_commit: a5889cd
---

You can remove any report from your **Previous Reports** list. Deleting a
report does not delete a file you already downloaded to your computer.

## Before you start

- If you don't see **Reports** in the left-hand menu, your role doesn't
  include it — ask your account administrator.

## Steps

1. Click **Reports** in the left-hand menu.
2. In **Previous Reports**, find the report. To delete a failed report,
   click **Show all** first so failed reports are listed.
3. In the **Actions** column, click the bin button (**Delete report**).
4. In the **Delete Report** dialog, click **Delete Report** to confirm, or
   **Cancel** to keep it.

## What happens next

A message says "Report deleted successfully." and the report disappears from
the list. This can't be undone. Reports are deleted one at a time; there is
no option to delete several at once.

## If something goes wrong

- If the report can't be deleted, a red message explains why. Click
  **Refresh** and try again.
- **"Report not found or access denied"** right after "Report deleted
  successfully.": the confirm button was clicked twice. The report was
  deleted; click **Delete Report** only once.
- **The list says "No Reports Yet" after a delete and the filters have
  gone**: you had a filter picked and deleted the last report of that kind.
  Reload the page to see your other reports.

## Related

- Find or re-download a previous report
- Generate and download a report
