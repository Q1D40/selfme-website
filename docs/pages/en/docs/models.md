---
description: "To change the model for a task, check who will run it and which local tool that member uses. An expert with an explicit tool choice can keep it after you change SelfMe’s default."
---

# Tool defaults and model options

To change the model for a task, check who will run it and which local tool that member uses. An expert with an explicit tool choice can keep it after you change SelfMe’s default.

## Choose which CLI each member uses {#defaults}

1. [Connect a tool](./tools.md) in **Settings → AI tools**. One working tool can cover every member.
2. Under **Default CLI**, choose the **SelfMe default CLI** and the **Expert default CLI**. With **Follow SelfMe**, changing SelfMe’s choice also changes the default for experts.
3. To give one expert a specific tool, open its details and change **Execution CLI**. Choose **Use expert default** to follow the shared setting again.
4. For a change in just one chat, check the tool for SelfMe or the expert in the conversation members menu. **Follow default** shows the resolved tool in parentheses.

<GuideShot image="select-tool" alt="The first setting controls SelfMe. The next sets the default for experts." width="1372" height="266" />

Suppose SelfMe uses Codex and experts follow SelfMe, but the Verification expert is set to Claude Code. Without a conversation override, the Implementation expert uses Codex and the Verification expert uses Claude Code. Switching tools can require [rebuilding task context](./context.md) and may use a different account or quota.

## Model, reasoning and speed {#model}

Select the tool under **Settings → AI tools** and open its defaults.

- **Follow CLI** lets the local tool resolve settings for the request. A selection made in an interactive terminal session may be local to that session.
- To pin a model, choose **Refresh model list** and select a returned option. If the CLI supplies no list, try **Follow CLI**. Recheck the tool after an account or service change.
- Reasoning effort, thinking and speed depend on what the tool and model report. Some options may return to **Follow CLI** after a model change.

<GuideShot image="refresh-model" alt="Follow CLI lets the tool choose a model. Use the refresh control to request the model list again." width="1444" height="258" />

Send a short request. When the tool reports its settings, check **Run configuration** in the chat. If all you see is Auto or the model is missing, check the tool or provider records. A model’s description of itself cannot verify how a provider routed a request.

## Detect again, refresh or update? {#updates}

- After changing an installation, account, service endpoint or credentials, [detect the tool again](./tools.md#detect) and try a request.
- If replies work but choices look stale, refresh the model list and check the reported run configuration. Confirm availability with the actual response.
- To replace the executable, [update the AI tool](./updates.md#tools). Desktop and tool updates are separate.
