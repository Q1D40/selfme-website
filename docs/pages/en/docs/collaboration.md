---
description: "Ask SelfMe to coordinate experts and summarize their work. Learn when they can work in parallel, when you need to respond and how to compare findings."
---

# How experts collaborate

With experts in the conversation, tell SelfMe the outcome you want and ask it to coordinate the work and return one conclusion. Name individuals when you want a particular assignment, an independent view or a comparison.

## Choose an approach {#route}

| Goal | Example request |
| --- | --- |
| Independent opinion | “@Verification expert Which important conditions are missing from our tests?” |
| Separate responses | “@Implementation expert Review the code. @Verification expert Reproduce the issue. Report findings separately.” |
| Resolve disagreement | “Compare the versions and the steps each person checked. Explain why the results differ.” |
| Implement a change | “Have the implementation expert fix it, then have the verification expert independently repeat the original steps. Return changes, evidence and residual risks.” |

Pick members from the `@` menu. Adding experts makes them available without asking everyone to reply each time. Name them in the current message for separate responses.

<GuideShot image="organize" alt="One message asks two experts to read the code and reproduce the failure independently." width="1520" height="246" />

## Why work waits {#work}

SelfMe coordinates tasks using current instructions, prerequisites and permissions. Independent investigations may run in parallel. Work that depends on an earlier result or needs to modify the same workspace may run in sequence.

Expand the collaboration summary to see who is handling each task, which tool they’re using and what they’ve done so far. **Waiting for dependencies** means a result is still pending. **Waiting for the shared workspace** means another task is using it. Both waits resolve automatically when the dependency or workspace is ready. Questions and permission requests appear in the conversation.

Separate opinions and expert discussions run under read-only restrictions. To implement and verify a change, request execution and check [conversation permissions](./approvals.md). Some tools can answer a normal request but cannot provide a controllable independent session.

Open **Conversation members** and select the tool under an expert’s name to [adjust the tool, model and parameters](./models.md#chat). Changes apply only to new tasks for that member in this chat. Two members based on the same expert can use different settings.

<GuideShot image="run-expert" alt="The Implementation expert’s panel lets you choose a tool and model for this chat." width="1364" height="768" />

## Check what came back {#result}

Start with SelfMe’s summary. Expand it to check a particular finding. The summary counts participating experts and completed tasks separately. One expert can handle several tasks. A task still counts once if another expert takes it over.

<GuideShot image="team-result" alt="Two experts completed two tasks. The implementation expert checked the write condition and the verification expert retested late responses. Each task has its own activity." width="1456" height="414" />

For example, the implementation expert checked when the list can update. To check whether an old response could overwrite the new list, open **View activity** under **Retest late responses**. Did the reviewer switch workspaces before letting the old request finish? Where available, **View source** takes you to the supporting evidence. See [Review code and tests](./development.md).

**Completed** means the expert returned a result. Check what happened to that result.

- **Feedback**. **Read** means the recipient saw the suggestion. **Adopted** means they decided to use it.
- **File changes**. When an expert works in a separate copy, **Merged** means the changes reached the project workspace. For **Not merged**, compare the files before deciding what to keep. You’ll see **Locate proposed change** or a linked filename only if the tool reported a change to the corresponding file. If you see **Recovery needed**, inspect the existing files before repeating any edits.
- **Read-only checks**. **Verified** means the expert’s checks passed and each has supporting evidence from this run. The result applies only to the checks performed.

### Subagents started by a tool {#subagents}

When a tool reports its own collaboration activity, a **Subagents** entry appears with the tool’s name. Expand it to inspect the tasks, progress and results the tool reported. These tasks are counted separately and do not add experts to your conversation. **Status unconfirmed** means the tool has yet to report a clear outcome. Check existing actions and files before trying again.
