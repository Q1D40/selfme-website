---
description: "Identify which tool and account handle a request, why the execution path can vary and what SelfMe can record or resume."
---

# How SelfMe and local tools run tasks

SelfMe prepares context, hands the work to the selected tool and brings progress, requests for input and results back into the conversation. One request can involve multiple tool calls, experts and external services.

<GuideRoute title="From request to result" :steps='[["Conversation","Set the goal, materials and scope."],["Local AI tool","Work with the request and project context."],["Delivery","Return results and available evidence to the chat."]]' />
This page covers tasks in chat. [Awaken](./awaken.md#key) connects directly to OpenAI. The tool selected for a chat receives an inserted task draft only after you send it.

## From message to task {#path}

1. **Scope** · Project, working directory, references, attachments and permissions shape the work. Mentioned experts and an active workbench can affect assignments.
2. **Context** · SelfMe selects relevant [project records](./context.md) and earlier evidence. Each tool may keep a native session of its own.
3. **Inference and execution** · Each member uses its [local tool](./models.md#defaults) to request model responses, call available capabilities and report progress. SelfMe coordinates follow-up turns, collaboration and requests that need your attention.
4. **Delivery** · The reply and deliverables stay in the conversation. You can expand each member’s findings and reported changes for details. Project files can change after that record was created.

## Why the same request can take different routes {#tools}

Local tools may use their own search, skills, extensions or browsers. SelfMe can also supply project records, browser actions, desktop control and connected services. The route depends on support, instructions, enabled capabilities and permissions.

| Observation | Check |
| --- | --- |
| A mention changed the model | Compare the expert’s settings under **Conversation members** with the [run configuration](./models.md#verify) beside the reply |
| Search returned results without a window | Check for native search, page reads or [background browsing](./browser.md#choose) |
| A repository was read without the connector | The tool may have its own integration. For a specific account, select the [connector](./connectors.md#check) and verify its scope |
| A page asks for sign-in again | Check the session in the embedded preview, everyday browser or dedicated window |
| Only one command is visible | Expand its target and output and verify the files. Tools vary in the detail they report |

## Where settings take effect {#config}

- **Conversation** · Set participants, their tools and shared permissions. Work already running may keep the earlier configuration.
- **SelfMe settings** · Choose tools, models and parameters for SelfMe and experts. Set browser and runtime preferences. Use Open in Terminal to reach the selected installation.
- **Local tool or service** · Manage sign-in, provider, usage and native extensions. Options or variables scoped to one shell session can differ in the desktop app.
- **Operating system** · Manage microphone, screen and input access. Approval in the chat cannot grant system privileges.

## How to verify completion {#limits}

If you’re unsure how far the task got, ask “What changed, what actually ran and what remains untested?” To verify a specific result, compare the [file changes](./results.md#compare) with the [recorded checks](./improve.md#evidence). If the outcome is unknown or you’re switching tools, see [recovery](./recovery.md#resume) before repeating an action.
