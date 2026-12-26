---
description: "Choose which preferences to share across projects, reuse decisions and lessons within a project, and manage personal memory and automatic dreaming."
---

# Memory and dreaming

“Lead with a recommendation when comparing options” can travel with you across projects. “This project must run offline” belongs to one project. Use **personal memory** for the first and **project memory** for the second.

## Use preferences across projects {#personal}

Open **Settings → General → Personal memory**. It starts off. Project memory works independently.

| Option | What SelfMe saves and uses |
| --- | --- |
| Off | Stops saving and sharing personal memories. You can still manage existing entries. |
| Only when I ask | Ask SelfMe to remember a preference in a chat. Only preferences you specified are used. Previously learned entries are kept. |
| Automatic | SelfMe can also learn lasting habits you express in future conversations. It does not import older history. |

Try “Remember to lead with your recommendation when comparing options, then explain the trade-offs.” Open **Manage memories** to check the wording and source. When you compare options in another project, the active AI tool can use that preference. To change the format for one task, say so in your message.

<GuideShot image="personal-memory" alt="Manage memories shows which preferences you specified and which were learned from conversations. Each entry has edit and delete actions." width="1096" height="806" />

Personal memories are stored locally. SelfMe selects relevant preferences for the conversation. The current AI tool and its services may receive them. Keep passwords and other secrets out of memory. A preference cannot authorize an action.

In **Manage memories**, edit or delete an entry, or clear the list. Editing a learned preference makes it one you specified. Deleting an entry stops future recall. It leaves the original conversation, project records and previously shared information intact. Deleting a chat does not remove saved preferences.

## Decisions, observations and lessons {#kinds}

“Only change affected files” is a scope decision. “An old request writes back stale results” is an observation about one version. “When testing an asynchronous switch, also check after the earlier request finishes” is a reusable lesson. Retest the defect on the current version.

<GuideRoute title="Applying the lesson to a later build" :steps='[["Observation","Old results reappear after the list clears"],["Lesson","Wait for the previous request to finish"],["Verification","Repeat that sequence on the new build"]]' />

## When consolidation runs {#when}

Select the moon in the lower left to open **Memory and dreaming**. Check the displayed project, tool and status. With **Automatic dreaming** on, SelfMe looks for new material in recently active projects with completed work. Current defaults allow evaluation after about three idle minutes and roughly 30 minutes between automatic starts for a project. A timer alone does not guarantee eligible material.

- To start manually, check the project and choose **Reflect now**. This uses local AI tool credit.
- SelfMe prefers the tool used by the project’s most recent completed main task. If there’s no record, it uses the [tool you chose for SelfMe](./models.md#defaults). Check the connection if that tool is unavailable.
- Foreground work takes priority. **Waiting for idle time** lets you finish other work. Resume a paused job manually. Changed evidence is checked again.
- Turning off automatic dreaming stops future automatic runs. Existing project memory remains available.

**Automatic dreaming** and **Automatic** personal memory work independently. If automatic learning is on, a reflection can also check for preferences you expressed in the same words in two separate tasks. Conversations can still save preferences according to your chosen mode when automatic dreaming is off.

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
