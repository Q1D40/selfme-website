---
description: "Choose a window on macOS or Windows. Distinguish viewing, control and foreground input, and learn to take over or stop."
---

# Computer Use

Computer Use lets you inspect a running app or reproduce an interaction in a desktop window. Specify the target and permitted actions.
To give spoken instructions while switching apps, see [Awaken](./awaken.md#choose). It has a separate setup, sharing scope and cost.

## Check device permissions {#permission}

Go to **Settings → Computer Use** to see which system permissions SelfMe has. You still choose the window and confirm the scope of each task.

| System | What to check |
| --- | --- |
| macOS | **Screen recording** lets SelfMe see a window. **Accessibility** lets it interact with the window. Select **Enable** beside the permission you need and follow the prompts. Leave items marked **Enabled** as they are. |
| Windows | Select **Check permission** to check **Window capture** and **Mouse and keyboard**. A locked desktop, protected screen or window running at a different privilege level can still be unavailable. |

<GuideShot image="screen" alt="Both checks are ready on Windows. You still select the window and confirm access for each task." width="1560" height="438" />

On a Mac, return to SelfMe and allow a few seconds for the status to refresh. Save your work first if macOS asks you to quit and reopen the app. Using a [separate browser window](./browser.md#takeover) requires neither permission.

**What if access is on in System Settings but SelfMe still shows Enable?** Check which copy of SelfMe is running and select **Enable**. SelfMe checks again. If access still fails, it tries to clear the old entry for just that permission and asks macOS for access. Viewing the status alone leaves permissions intact.

A tool with native computer control may show its own prompts and pointer. Check the tool, target and access requested this time. [Conversation permissions](./approvals.md) also apply.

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
