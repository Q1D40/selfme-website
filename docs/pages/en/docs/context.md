---
description: "A new conversation in the same project can reuse relevant decisions. What reaches a particular task depends on the request, available sources and scope of each record."
---

# Context, compaction and continuity

Start a conversation in the same project and say what you want to do next. SelfMe selects relevant records based on the task and their scope. An older conversation can also pick up decisions made elsewhere since you left.

## Check what carried over {#proof}

If the answer conflicts with a decision you remember, ask “Which rule did you use here, and why?” To tell a missing record from a changed rule or a missed instruction, look in these places.

1. Expand **Reply context** beside a response. Where **Context updates** appear, compare the previous and current wording.
2. Check **This conversation only** versus **Shared in this project**. A pending idea, an observation and a confirmed agreement carry different weight.
3. Open **Source quote** for the original conditions. **View decision** or **View source** highlights the message or action in context. Select the link again to return after scrolling away.
4. If you changed your mind, say which condition changed and which still apply. **Context updates** lets you compare the old wording. Handle any changes already written separately.

**Reply context** shows what SelfMe supplied to the tool. Ask the tool to explain how the [actual result](./results.md) reflects that instruction.

<GuideShot image="record" alt="Expand the source quote under reply context to check the scope and original wording." width="1452" height="278" />

Deleting or moving the source conversation may prevent navigation. Check any retained excerpt. For consequential actions, obtain the original or confirm the current rule again.

## How a long conversation gets shorter {#compact}

A local tool can compact its own session. SelfMe also organizes completed visible work, linking progress, unresolved issues and next steps to sources. The two processes follow different schedules.

In this version, about 24 new eligible sources or 16,000 new characters since the previous checkpoint can trigger a review. Sources include messages and operation results. These counts do not represent a fixed number of turns or billable tokens. You may see **Compacting context** when progress is available.

A checkpoint helps retrieve history. It cannot change decisions or permissions. The model may receive only a subset of earlier details. Recheck critical numbers, versions and irreversible actions against the original.

## Changing tools or conversations {#switch}

| Change | What to expect |
| --- | --- |
| New conversation in one project | Relevant agreements can carry over. Repeat instructions scoped to the previous chat. |
| Different CLI in the same conversation | SelfMe can use saved visible records and project context. The previous tool’s internal state, account, grants and extensions do not transfer in full. |
| Move to a different project | Check [membership and working directory](./projects.md#move). |
| Resume an action with an unknown result | Inspect the destination before repeating anything that might send twice or overwrite a file. |

Before changing tools during a run, [pause or end the task](./tasks.md#pause). If you pause, switch tools and choose **Continue**, the original tool still resumes that task. To hand it over, check the last verified result, end the old task and start a new one with the selected tool.

If a constraint is missing, [quote the source](./composer.md#quote) or attach the current file. Ask the tool which version it will apply before it acts. For reusable lessons, see [project memory](./memory.md).

<GuideShot image="tool-switch" alt="This menu changes the tool for this conversation. You can follow the default or choose a specific tool." width="520" height="384" />
