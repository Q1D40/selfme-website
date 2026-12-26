---
description: "Choose tools and models for SelfMe and experts, adjust one member in a single chat, and check which settings a reply used."
---

# Tool defaults and model options

Choose a [tool](./tools.md) for SelfMe at the top of **Settings → AI tools**. You can let the tool choose the model and parameters. Experts share SelfMe’s settings by default. To try another model in one conversation, [switch it in that chat](#chat).

## Set defaults for SelfMe and experts {#defaults}

Select the configuration next to **SelfMe** and choose a tool and model. The panel shows only the options the selected model supports, such as **Reasoning effort**, **Thinking** or **Speed**.

<GuideShot image="select-tool" alt="SelfMe and Experts both show Codex, GPT-6.3 Astra and Ultra. A link icon appears on the Experts row." width="1520" height="230" />

A **link icon** means the row uses settings from somewhere else. Hover over the configuration to see the full selection and its source. Here the experts use SelfMe’s settings. Changing SelfMe’s model will change theirs too.

- To give experts a shared configuration of their own, select the configuration next to **Experts**.
- To change just one expert, open that [expert’s details](./experts.md#create) and select **Configuration**.

Choosing a model or parameter also pins the current tool. Changing models keeps compatible settings. Switching tools lets the new tool choose the model and parameters.

## Adjust the model and settings in one chat {#chat}

1. For SelfMe, select the tool name below the composer. For an expert, open **Conversation members** and select the tool under the expert’s name.
2. Look for **This chat only** next to the panel title. Choose a model, then adjust any available options. **Fast** may use more quota or cost more.

<GuideShot image="chat-model" alt="SelfMe uses High reasoning effort and Fast speed for this chat only. The speed menu also offers Auto · Standard." width="1128" height="526" />

The change applies only to this member, starting with the next new task. Switching SelfMe’s model here leaves the experts in this chat unchanged. Running, paused and queued tasks keep their assignments. Switching tools can require [rebuilding task context](./context.md#switch) and may use a different account or quota.

## Choose Auto or Reset {#reset}

**Auto** lets the tool choose one setting. In the example above, choosing **Speed → Auto · Standard** uses Codex’s current standard speed and keeps reasoning effort at High. Choosing **Standard** directly pins that speed even if the tool’s settings change later.

**Reset** removes the entire override. The button appears at the top right of the panel only when there’s an override to remove.

| Where you select Reset | Settings restored |
| --- | --- |
| SelfMe in Settings | Keeps the current tool and lets it choose the model and parameters |
| Experts in Settings | Uses SelfMe’s configuration in Settings |
| An expert’s details | Uses the shared configuration for experts in Settings |
| SelfMe in a chat | Uses SelfMe’s configuration in Settings |
| One expert in a chat | Uses the configuration in that expert’s profile |

## See which models a tool offers {#model}

Open a tool in **Settings → AI tools** and expand **Models** to view or refresh the list. To switch models, use the [SelfMe or Experts row at the top](#defaults) or [change the model in a chat](#chat).

<GuideShot image="refresh-model" alt="The expanded Models list for Codex shows five models and a refresh button at the top right." width="1520" height="472" />

Some tools offer a model option named **Auto**. Choosing it explicitly requests automatic model routing. To keep the tool’s own settings, choose the first entry in the model menu. A model you selected in a terminal may apply only to that session.

## Check which model handled a request {#verify}

Send a [short request](./tools.md#verify). Hover over the tool name beside the author of the reply to see **Run configuration**. If the CLI reports a different model name, the tooltip also shows **Model reported by CLI**. The panel below the composer shows the selection for the next task.

If you see only Auto or can’t verify the model name, check the tool or provider records. A model’s description of itself cannot confirm how a provider routed the request.

## Detect again, refresh or update? {#updates}

- After changing the CLI’s default model, reasoning effort or speed, refresh **Models** in the tool’s details. Automatic settings reflect the new values the CLI reports. Pinned choices and running tasks stay unchanged.
- After changing an installation, account, service endpoint or credentials, [detect the tool again](./tools.md#detect).
- If a pinned model shows **Not listed**, SelfMe keeps your selection and stops before running the task. Select the refresh button next to **Models** in the tool’s details. If the model is still missing, return to the panel where you selected it. Choose another model, let the tool choose or [reset the whole configuration](#reset).
- To replace the executable, [update the AI tool](./updates.md#tools). Desktop and tool updates are separate.
