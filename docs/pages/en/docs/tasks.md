---
description: "You can send another message while a task runs. The status under that message tells you whether it is queued for later or being delivered to the current task."
---

# Steer, pause or end a task

You can send another message while a task runs. The status under that message tells you whether it is queued for later or being delivered to the current task.

## Route a follow-up {#steer}

New messages queue by default. Decide after sending whether the message is another task or a correction to the current one.

1. **Separate task** · Leave it queued. Queued messages start in order after the current task completes normally.
2. **Correction** · Select **Add to current task** under the new message. Wait for delivery, then check the next action for the change. An action in progress may finish first.
3. **Changed your mind** · While offered, use **Move back to queue** or **Remove from queue** to recover the draft. Send a correction for instructions already delivered.

<GuideShot image="queued" alt="Look under the follow-up message. While queued, it can still be directed to the current task." width="1448" height="170" />

| Message status | What to do |
| --- | --- |
| Queued | Wait for the current task or add the message to it. |
| Waiting to join current task, Sending to current task | Wait for a receipt. Repeating the request may duplicate work. |
| Delivery unconfirmed | Inspect recent actions and results before resending. |
| Task ended before delivery | Check the final result and start a separate task for missing work. |
| Permissions changed. Confirmation required | Check the current permissions and materials before choosing **Start task**. |

## Pause, continue or end a task {#pause}

Select **Pause** and wait for the stopping phase to finish. An external action can take time to stop. Check what actually happened to the file, page or service.

- **Continue later.** Choose **Continue**. Sending during a pause also resumes the original task. Leave the new message queued or add it to the current task.
- **Finish here.** After pausing, find the square **End task** control beside Continue. Check for other queued tasks and services that have already started.
- **Offered a fresh session?** The original tool session may be unavailable. Read [what survives resumption](./recovery.md#resume).

Pausing or ending a task does not reverse writes, submissions or other external actions. To prevent an imminent change, pause or deny a pending approval. A message saying “wait” may arrive too late.

<GuideShot image="hold" alt="When paused, hover near Continue to reveal the square End task button." width="1488" height="322" />

## Task order within a project {#order}

Runs in the same project normally wait for one another. If another chat cannot start, check the project for unfinished work or an action awaiting verification. Separate projects and standalone chats can run concurrently. They can still write to the same file if they share a directory.

Ending a task keeps its record. A new message starts fresh, while previously queued independent messages wait for you to start them manually. To revisit the ended task, say which steps are already complete.

## No recent response {#wait}

Check for [questions](./questions.md#waiting), [permission requests](./approvals.md#requests) and the last operation. A lack of progress updates means there is no new visible event. Check what needs your attention before switching away. For missing receipts, [review the recovery steps](./recovery.md#waiting).
