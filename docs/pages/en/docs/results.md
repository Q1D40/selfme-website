---
description: "Read command output and file changes. Distinguish the recorded diff, current file and verified result."
---

# Inspect activity and deliverables

A task can span multiple tool calls and contributors. Start with the final reply to find the deliverable, then trace it back through files and actions.

## Inspect actions, commands and output {#actions}

Expand the activity section in a message, then open an item. Counts grow as the tool reports events. A single command may perform several operations. When the tool supplies a task list, the checkmarks show its reported plan progress. Check the files and output to verify what it accomplished.

1. **Target** · Identify the member, directory, repository, page or account.
2. **State** · Look for running, completed, failed or waiting. A [server can remain active](./services.md#ownership). A gap in progress events gives no estimate of time remaining.
3. **Response** · Check the command, exit status and output. Some tools supply only a summary. Raw data can include paths, document contents or credentials. Redact it before sharing.

<GuideShot image="inspect" alt="Expanding command output reveals individual test names. Check what each covered before relying on the pass count." width="1412" height="604" />

All three tests passed. One mentions a late response to an earlier query. Another mentions clearing results when switching workspaces. Neither name establishes what happens if a workspace switch is followed by a late response **without a new query**. Check [what the test actually waits for](./development.md#change).

## Review file changes {#compare}

Find the changes for this task or expand a file edit. Check the names, paths and change types, then select a row to inspect its diff. The summary covers observed changes across the task. A written change report in the reply is a separate file.

<GuideShot image="change-row" alt="Implementation and tests changed together. Open each row to compare the target of the fix with what the test covers." width="1360" height="256" />

Old and new files have separate line numbers. `−` marks removed lines and `+` marks additions. A new file can appear entirely as additions. If the diff cannot be parsed, SelfMe may show raw text and omit counts it cannot verify.

<GuideShot image="change-preview" alt="Compare the old condition in red with the new check in green. Use line numbers to ask about a branch." width="1422" height="734" />

The diff records a change at the time it happened. Open the current file from the actions menu to check for later edits. Reference the diff in chat to ask about this change or copy it for review.

<GuideShot image="diff-menu" alt="The diff menu lets you reference it, copy it or open the current file." width="388" height="230" />

## Find the output and its source {#formats}

- **Deliverable** · Look in the closing reply for the main page, file or directory. A task may include several tool turns. Older replies can link to earlier locations.
- **Source and instructions** · To reproduce the result, locate source files, inputs and run instructions. Folders open in the system file manager. A change report alone cannot recreate the source tree.
- **Missing files** · Inspect the related action. A tool that reports only a command may leave gaps in the diff. [Check the working directory independently](./development.md#verify).

## Keep or share work {#keep}

Verify the path in [file preview](./preview.md#save). Save temporary deliverables to a lasting location and reopen the copy. Keep the [source and launch requirements](./services.md#share) for a running website. If the reply is a plan and you need a file, specify the format and destination.
