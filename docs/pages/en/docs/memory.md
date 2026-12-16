---
description: "Project memory lets conversations share confirmed agreements and useful lessons. Dreaming consolidates new material while keeping the evidence and conditions attached."
---

# Project memory and dreaming

Project memory lets conversations share confirmed agreements and useful lessons. Dreaming consolidates new material while keeping the evidence and conditions attached.

## Decisions, observations and lessons {#kinds}

“Only change affected files” is a scope decision. “An old request writes back stale results” is an observation about one version. “When testing an asynchronous switch, also check after the earlier request finishes” is a reusable lesson. Retest the defect on the current version.

<GuideRoute title="Applying the lesson to a later build" :steps='[["Observation","Old results reappear after the list clears"],["Lesson","Wait for the previous request to finish"],["Verification","Repeat that sequence on the new build"]]' />

## When consolidation runs {#when}

Select the moon in the lower left to open **Memory and dreaming**. Check the displayed project, tool and status. With **Automatic dreaming** on, SelfMe looks for new material in recently active projects with completed work. Current defaults allow evaluation after about three idle minutes and roughly 30 minutes between automatic starts for a project. A timer alone does not guarantee eligible material.

- To start manually, check the project and choose **Reflect now**. This uses local AI tool credit.
- SelfMe normally prefers the tool used by the project’s most recent completed main task. It falls back to a default when there is no recorded tool. Check the connection if that tool is unavailable.
- Foreground work takes priority. **Waiting for idle time** lets you finish other work. Resume a paused job manually. Changed evidence is checked again.
- Turning off automatic dreaming stops future automatic runs. Existing project memory remains available.

## Check what changed {#effect}

Progress covers reviewing recent work, consolidating lessons, then checking sources and saving. Choose **See what changed**.

<GuideShot image="memory-effects" alt="Expand See what changed to see the lessons that were added, merged or forgotten." width="728" height="1022" />

| Result | Meaning |
| --- | --- |
| New lessons, Refined | A practice was captured or its conditions were improved. |
| Merged | Duplicate records were combined with traceable evidence. |
| Forgotten | An older lesson leaves active use. Original records remain. |
| No changes needed | Review found nothing worth changing. |

In the next related task, inspect [Reply context](./context.md#proof). If a conclusion is stale, explain exactly which condition changed.

## Why Reflect now may be unavailable {#disabled}

<GuideShot image="recall" alt="Open the moon icon. There is too little history for a manual pass yet. Automatic dreaming can still be set." width="728" height="612" />

Check for completed project work, new material, unanswered questions, pending approvals and a connected tool. Standalone chats, merely recording a discussion item or a previous consolidation generally do not supply fresh material. Repeating a review without new evidence does not improve accuracy.
