---
description: "SelfMe and experts in a conversation share one permission selection. The requesting tool, account, operating system and organization can impose additional limits."
---

# Permissions and approvals

SelfMe and experts in a conversation share one permission selection. The requesting tool, account, operating system and organization can impose additional limits.

## Choose a policy for the work {#choose}

Open **Conversation permissions** in the composer. For an unfamiliar project, start with **Read only**, review the material and then decide what to allow. Availability varies by tool.

<GuideShot image="choose-access" alt="Choose a conversation policy. Each option describes the allowed actions and review behavior." width="610" height="1082" />

| Choice | Effect |
| --- | --- |
| Native configuration | Each member follows their own tool’s local configuration. Approval frequency can differ. |
| Read only | Members may read, analyze and plan. Useful for a review. |
| Ask when needed | Members request confirmation when an operation requires permission. |
| Auto edit | Tools may approve edits under their native rules. Commands and network access may still prompt. |
| Auto review | Uses the tool’s supported automatic review rules. Coverage varies. |
| Full access | Allows members to request wider access. Requires confirmation and remains subject to system and organization limits. |

Changes apply to this conversation. A pending change takes effect on a subsequent run. Work in progress and existing approvals keep the previous policy. Queued tasks can require fresh confirmation.

## Read an approval request {#requests}

1. **Identify the requester.** Check the member, tool and goal. Look for other pending requests in the conversation.
2. **Expand Operation details.** Read the path, command, domain or target window. Visiting a page and submitting information have different consequences.
3. **Check scope.** **This time only** covers the scope listed for this request. **This execution turn** grants the listed permissions only for the requesting member’s current turn. Save a rule only if future matching operations are acceptable.
4. **Check the receipt.** After a submission failure, look for **Resend**. Use it only if the previous answer and scope still apply. After denying a request, offer an alternative such as a redacted copy.

If you requested a diagnosis only, deny an edit and ask for the cause first. When you are ready to edit, check the path, select the scope and press Allow to submit.

<GuideShot image="approval" alt="Expand details for the exact path. The selected scope covers only this request." width="1464" height="548" />

Editing code, changing tests, running commands and publishing may require separate grants. Automatic review depends on tool and account eligibility. It can be unavailable if support cannot be confirmed. Keep permissions scoped to the task.

## Why another prompt appears {#repeat}

Reading a repository, reaching another domain and writing a file can require separate grants. Changing experts, tools or directories, or starting a fresh session, can prompt again. Compare requester, target and scope and check that your previous answer arrived.

Directory trust, system access and account sign-in are also separate. For example, trusting an Antigravity workspace may load settings, instructions and extensions from it. The directory confirmation in SelfMe applies for this app run only. Trust directories whose origin you know.

## Withdraw access {#stop}

[Pause or end the task](./tasks.md#pause) and inspect actual changes. Adjust the conversation policy. Revoke broader grants in the tool, operating system or remote service where necessary. Handle sent data and existing file changes separately.
