---
description: "Choose an expert by responsibility, invite or remove members, and customize instructions, tools and models."
---

# Use and create experts

Use experts to separate implementation from verification. Ask one to explain a change and another to repeat the original steps independently. For a second opinion before you authorize a change, request a read-only review.

## Invite, mention and remove {#invite}

1. In the composer choose **+ → Add expert**. Select one or more experts and confirm. Or type `@`, find an expert and choose **Invite and mention**.

<GuideShot image="invite" alt="Select the Implementation expert and Verification expert together and check the count before adding them." width="656" height="1072" />

2. Open **Conversation members** to see who joined. If a tool has a link icon, hover over it to check [where the settings come from](./models.md#reset). Write each assignment after the corresponding mention. Mention just one expert for a direct question.

<GuideShot image="who" alt="The Implementation expert uses Codex with GPT-6.1 Terra in this chat. The Verification expert follows its default." width="704" height="376" />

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

Open a card to inspect its responsibilities and instructions. You can [set shared defaults or customize one expert](./models.md#defaults). Two members using the same tool still need distinct assignments.

<GuideShot image="profile" alt="The Materials expert’s configuration follows the expert defaults. Create a copy to customize its responsibilities and instructions." width="1136" height="804" />

## Create, copy and configure an expert {#create}

Choose **Experts → New expert → Create manually**. Or open an expert’s details and select **Create a copy** to start from its responsibilities, instructions and configuration. Save new experts and edits to custom experts to apply your changes. For built-in experts, changes to **Configuration** save automatically.

| Field | What to specify |
| --- | --- |
| Name | Choose a recognizable mention. Rename individual members in a chat if several share one specialty |
| Responsibilities | Identify the judgment, materials and recipient of the result |
| Instructions | Define evidence, criteria, when to stop and which actions need a decision |
| Configuration | Use the shared expert defaults or choose a tool, model and supported parameters. Select **Reset** to follow the expert defaults again |

<GuideShot image="make-expert" alt="The release reviewer’s instructions distinguish failures from untested items. Configuration appears below the instructions." width="1136" height="1168" />

After saving, mention the expert in a chat. Check how it handles boundaries and missing evidence. You can also [create a draft with SelfMe](./creation.md) and adjust it before saving.

## Edit an expert in use {#reuse}

Check **Where this is used**. Changes to shared instructions can affect later work. Use the [members menu](./models.md#chat) to change a display name or configuration in one chat. Make a copy to keep two lasting methods. See [how experts collaborate](./collaboration.md).
