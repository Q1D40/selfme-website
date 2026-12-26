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

Expand **Expert collaboration** to inspect progress. A prerequisite wait means a required result is missing. For a shared workspace wait, check for other writes in progress. Waiting for an answer or permission calls for your input.

Separate opinions and expert discussions run under read-only restrictions. To implement and verify a change, request execution and check [conversation permissions](./approvals.md). Some tools can answer a normal request but cannot provide a controllable independent session.

Open **Conversation members** and select the tool under an expert’s name to [adjust the tool, model and parameters](./models.md#chat). Changes apply only to new tasks for that member in this chat. Two members based on the same expert can use different settings.

<GuideShot image="run-expert" alt="The Implementation expert’s panel lets you choose a tool and model for this chat." width="1364" height="768" />

## Check what came back {#result}

Start with SelfMe’s summary. For example, one expert can change the search logic and another can repeat the original steps. Expand **Expert collaboration** if the findings differ or you want to follow up with one expert.

<GuideShot image="team-result" alt="The implementation expert checked the write condition. The verification expert retested a late reply. Read the evidence from each." width="1456" height="472" />

The 2/2 count tracks assignments. Check that the reviewer ran the changed revision under the original conditions. See [Review code and tests](./development.md).

The record surfaces relevant progress, findings and disagreements. Some exchanges pass between tasks without appearing line by line in the main conversation. Ask “Which conclusions were tested? Which are inferences? List the files and checks behind each.”

Subtasks started by a tool itself may appear in **Native collaboration records**. Those records are distinct from the expert roster you selected in SelfMe. Member count alone cannot tell you how many tasks ran.

If a result is missing, inspect existing files and actions first. Identify completed steps and resume from the missing one. Avoid having two people rewrite the same file at once.
