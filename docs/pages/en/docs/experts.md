---
description: "Choose an expert by responsibility, invite or remove members, and customize instructions and tools."
---

# Use and create experts

Use experts to separate implementation from verification. Ask one to explain a change and another to repeat the original steps independently. For a second opinion before you authorize a change, request a read-only review.

## Invite, mention and remove {#invite}

1. In the composer choose **+ → Add expert**. Select one or more experts and confirm. Or type `@`, find an expert and choose **Invite and mention**.

<GuideShot image="invite" alt="Select the Implementation expert and Verification expert together and check the count before adding them." width="656" height="1072" />

2. Open **Conversation members** to see who joined. Write each assignment after the corresponding mention. Mention just one expert for a direct question.

<GuideShot image="who" alt="Open Conversation members to see who joined and the tool assigned to each member." width="600" height="376" />

3. For two perspectives from the same specialty, choose **Add another**. Use **Edit display name** to distinguish “First use” and “Error recovery”. Names apply only to this chat, must be unique and cannot contain `@`.
4. Select removal and confirm when done. An assignment, pending permission, resumable task or queued mention may prevent removal. Workbench members belong to its setup. Switch workbenches or customize a copy to change the team.

## Choose among 15 built-in experts {#choose}

If you have source material, ask the Materials expert to identify gaps. Bring in the Research expert when you need additional sources.

<GuideShot image="roles" alt="Use the categories on the left to narrow the list or open your custom experts." width="540" height="594" />

| Experts | What to ask |
| --- | --- |
| Materials expert, Research expert | What originals are available? What is missing? Which external sources can confirm the claim? |
| Requirements expert, Data analyst, Options expert | Who needs this? Do the numbers support it? What are the trade-offs? |
| Creative planner, Interaction designer, Visual designer | How should we communicate this? What steps should users take? How should it look? |
| Architecture expert, Implementation expert, Documentation expert | Where should responsibilities sit? How do we implement, hand over and use it? |
| Troubleshooting expert, Code reviewer, Verification expert | Where does it fail? What risks did the change introduce? Can a user finish? |
| Workflow improvement expert | Which delays, repeated entries or confirmations can we remove? How will we measure this? |

Open a card to inspect its responsibilities and instructions. Tools can be [inherited or assigned](./models.md#defaults). Two members using the same tool still need distinct assignments.

<GuideShot image="profile" alt="Review a built-in expert’s responsibilities and instructions. Create a copy at the bottom to adapt the method." width="1136" height="804" />

## Create, copy and configure an expert {#create}

Choose **Experts → New expert → Create manually**. A built-in expert allows a change of execution CLI. To adapt its responsibilities or instructions, create a copy from its details.

| Field | What to specify |
| --- | --- |
| Name | Choose a recognizable mention. Rename individual members in a chat if several share one specialty |
| Responsibilities | Identify the judgment, materials and recipient of the result |
| Instructions | Define evidence, criteria, when to stop and which actions need a decision |
| Execution CLI | Inherit the expert default or select a tool. Check the member’s actual selection in the chat |

<GuideShot image="make-expert" alt="The release reviewer checks records. Its instructions separate failures from untested items and rule out publishing." width="1136" height="1168" />

After saving, mention the expert in a chat. Check how it handles boundaries and missing evidence. You can also [create a draft with SelfMe](./creation.md) and adjust it before saving.

## Edit an expert in use {#reuse}

Check **Where this is used**. Changes to shared instructions can affect later work. Use the members menu for a temporary name or tool. Make a copy to keep two lasting methods. See [how experts collaborate](./collaboration.md).
