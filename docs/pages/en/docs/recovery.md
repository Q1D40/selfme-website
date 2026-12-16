---
description: "After an interruption, identify the last result you can verify before choosing where to resume. A write, message or remote change may have succeeded even when no receipt arrived."
---

# Recover a task

After an interruption, identify the last result you can verify before choosing where to resume. A write, message or remote change may have succeeded even when no receipt arrived.

## Find out what is waiting {#waiting}

| Observation | What to do |
| --- | --- |
| A question is open while actions continue | Answer the question card or add guidance. Independent work may continue. |
| An action or window needs approval | Use the specific approval or decline control. Typing “yes” may leave the system or tool prompt open. |
| Your message is queued | Check the current task. To change it now, inspect [delivery status](./tasks.md#steer). |
| No recent progress | Expand the last action. Check for a waiting tool, webpage, network request or external prompt. |
| A service keeps running | Open [service details](./services.md#ownership) and test the page. A preview server can outlive the chat task. |
| No new actions and you want to stop | Pause and wait for confirmation. If you want to abandon the work, choose **End task**. |

## Which button resumes the task? {#resume}

**Continue** picks up a paused task. Sending a message while paused also resumes it. To start something unrelated, [end the task](./tasks.md#pause) first.

**Continue work** appears when a run was interrupted and SelfMe can try to continue. Check the last action first. A submission can reach the service even if the connection drops before a receipt arrives.

<GuideShot image="resume" alt="For an interruption, check the original error and the last action before selecting Continue work." width="1464" height="188" />

**Resume** starts a fresh tool session after confirmation when the old session is unavailable. SelfMe carries over saved conversation and project context. Files remain in place. The tool’s private session state and temporary approvals cannot be fully restored.

<GuideShot image="native-recovery" alt="Resume uses the records SelfMe retained. Open the original error for details about the missing tool session." width="1456" height="180" />

If the outcome of the previous submission is uncertain, give the new session a specific starting point.

> Inspect existing results read-only first. Separate completed work, uncertain outcomes and actions still to take. Give evidence for each. Verify that nothing was submitted before asking me whether to proceed.

## Resolve inconsistent results {#reconcile}

<GuideRoute title="When an action has an unknown outcome" :steps='[["Read the record","Find the last action with a result."],["Check the target","Inspect the file, submission or service for a change."],["Resume selectively","Skip confirmed work. Request only missing steps."]]' />

1. If the answer says a task finished, open the current file or target service. Check the location, modification time and content. A recorded diff may predate the latest file.
2. Identify a change that distinguishes versions. Reopen the actual path. Compare source, output and modification times with version history or a backup where possible.
3. If a workbench still needs verification, open the [relevant step](./workflow.md#status). Supply missing evidence or repeat only the affected checks.
4. When conclusions conflict, check the [source of the decision](./context.md#proof), its date and scope. Identify which requirement changed.

If a tool accessed the wrong project or kept acting after permission was revoked, stop it, record essential facts and [report privately](./support.md#private).
