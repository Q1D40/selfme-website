---
description: "Choose a window on macOS or Windows. Distinguish viewing, control and foreground input, and learn to take over or stop."
---

# Computer Use

Computer Use lets you inspect a running app or reproduce an interaction in a desktop window. Specify the target and permitted actions.

## Check device permissions {#permission}

Go to **Settings → Computer Use → Check permission**. This checks operating system access. Each task still has a target and a scope to confirm.

On macOS, SelfMe can operate a [separate browser window](./browser.md#takeover) without Screen Recording or Accessibility access. The two permission checks below apply to desktop windows.

| System | What to check |
| --- | --- |
| macOS | **Screen recording** captures the window. **Accessibility** supports interaction. Select **Request access** for the missing permission and follow the macOS prompts. Save your work before quitting if macOS asks you to reopen SelfMe. |
| Windows | Check **Window capture** and **Mouse and keyboard**. A locked desktop, protected screen or window running at a different privilege level can still be unavailable. |

<GuideShot image="screen" alt="Both checks are ready on Windows. You still select the window and confirm access for each task." width="1560" height="438" />

A tool with native computer control may show its own prompts and pointer. Check the tool, target and access requested this time. [Conversation permissions](./approvals.md) also apply.

Return to SelfMe after granting access and allow a few seconds for the status to refresh. If macOS asks you to quit and reopen the app, save your work first.

After an update, a previously granted permission that no longer works may show **Request again** immediately. Leave working permissions as they are.

If macOS shows access as enabled but SelfMe still asks for permission, check which copy of the app is running. Select **Request again** to reset just that permission for this app and request access again. An ordinary check leaves your permissions intact. If macOS declines the reset, select **Open System Settings**, remove this app from the affected list, then return and select **Request access**.

SelfMe cannot control its own windows through Computer Use. If you see a protected target message, complete the step yourself or choose another app.

## Select a window and review access {#try}

Use `+` in the composer to select Computer Use, or describe the target app and task. Before opening or quitting an app, check its identity, window title and unsaved work. Narrow down windows with similar names and hide sensitive information.

For Chrome or Edge, you may see two options if SelfMe can open a separate window in the same browser.

- **Use a separate window** for a new page or a visible demonstration. The page pointer leaves your mouse in place. The window has no access to the tabs or sign-ins in your everyday browser.
- **Control selected window** to use a page you already have open or a site you are signed in to. Check the window title first. The AI tool can see that window’s contents. If you specified a particular window, SelfMe checks that window directly.

1. **View** · Check the selected window before allowing viewing. Its contents can be shared with the tool for this task. Ask it to describe the current view and confirm it has the correct version and window.

<GuideShot image="window" alt="The request names the target app. Calculator is the selected window in this illustration." width="1396" height="298" />

2. **Control** · Specify what to click or type, what to check and where to stop. Confirm the target before allowing control. Start with a reversible change such as switching tabs and reading the title. Compare the window with the activity record.

<GuideShot image="grant-control" alt="Allow control permits interaction with the target. Pause first to take over yourself." width="1440" height="302" />

For external submissions, deletion, purchases or overwrites, ask the tool to stop before committing. Handle system confirmation dialogs yourself.

## When the task shares your mouse {#control}

Some actions can run independently in the target window. If you see **This step needs the foreground**, the task will share desktop input. Select **Allow foreground input** when ready to yield control. Avoid changing focus, typing or resizing the window during that step.

A countdown shows the remaining hover time, up to 10 minutes. If the system pointer leaves the target or the window loses focus, SelfMe waits up to 15 seconds. Return to the same window and move back over the target to restart the countdown. SelfMe never pulls your mouse back. If the wait expires, the screen locks or the target can no longer be verified, the operation pauses.

During a timed hover or repeated clicks, SelfMe yields when it detects that you are using a control or typing in the target window. Select **Pause** to interrupt immediately. The [page pointer](./browser.md#takeover) works a little differently.

Pause before taking over. If SelfMe is waiting for you to finish, finish your action and resume. SelfMe checks the original window and observes it again before acting. If the window has changed, select it again. After **End control**, check whether the chat task still has other work. To stop the entire task, see [ending a task](./tasks.md#pause).

### Why is the window connected but nothing is moving? {#waiting}

**Connected** means SelfMe has access to the selected window. While the tool decides what to do next, the panel shows a waiting status. Longer waits include the tool name and elapsed time. During repeated clicks, the count applies to the current batch. When you resume, the tool receives the confirmed count and needs to check the result in the window.

Some tools show their own pointer. If a native action fails and the follow-up check stops responding, SelfMe requests a pause. Make sure the previous action has stopped before resuming. If the result is uncertain, check for any submissions or sent messages first.

## The pointer moved but the screen did not change {#errors}

On macOS, SelfMe tries to restore hidden windows when you allow it to open and control an app. If it still cannot find the window, bring it to the front before continuing. After two unsuccessful focus checks, SelfMe pauses. Select the intended field in the target window, then resume the task in the chat.

Check for overlays, dialogs or layout changes. Ask for a fresh observation and have the tool report the current state before retrying a missing step. For submissions, messages, deletions or payments, check the target application’s records first to avoid duplicates.
