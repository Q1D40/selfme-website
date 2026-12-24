---
description: "Connect a tool and send your first request. Learn when to respond, how to continue from a result and where to look for details."
---

# Quick Start

Open **New conversation** and describe what you want to do. For a one-off question, just ask. To pick up existing work, select the project so SelfMe can bring relevant context into the conversation.

<div class="guide-start">

**First time here?** [Install SelfMe](./install.md) and [connect one tool](./tools.md#detect) in **Settings → AI tools**. No SelfMe account required.

Want to work on the desktop by voice? [Set up Awaken (Beta)](./awaken.md) with a separate OpenAI API key.

</div>

## Send your first request {#start}

To work in an existing folder, open sidebar search. Leave the field empty and choose **Open folder**. For an existing project, select **New conversation** next to its name. You can also clear the [project above the composer](./projects.md#new) for a standalone conversation.

Suppose the desktop client sometimes shows old search results after you switch workspaces. Describe what you saw. You can ask the agent to investigate even if you have no idea which file to look in.

<GuideShot image="initial-draft" alt="The question concerns search in the Desktop client project. The eye icon next to Codex indicates read-only access." width="1528" height="326" eager />

Here the goal is to understand the cause, so the user selected **Permissions → Read only**. Press `Enter` to send. If you want a fix right away, say so in the same message and choose [permissions](./approvals.md#choose) that allow the necessary changes.

## When to come back {#practice}

You can work on something else while the agent runs. Keep SelfMe open and your computer awake. The [sidebar indicators](./interface.md#attention) flag new results, failures and requests that need attention.

- **If the task needs input**, open the conversation. A [question](./questions.md#waiting) may clarify scope. An [approval](./approvals.md#requests) requests permission to act. Check what the action would affect before allowing it.
- **If you change your mind**, send a follow-up. A **Queued** message will run later. Select [Add to current task](./tasks.md#steer) to redirect work in progress, or [pause](./tasks.md#pause) if you need time to decide.

## Pick up from the result {#scope}

<GuideShot image="response" alt="The reply identifies two files and a gap in test coverage. The last line confirms the tool only read the code." width="1476" height="316" />

The answer explains why the issue is intermittent. Switching workspaces clears the list, but a late response can put the old results back. The existing test checks only the instant of the switch.

If you only wanted an explanation, you can stop here. To get a fix, adjust permissions and continue in the same conversation.

> Fix this and verify that a late response can’t bring back results from the previous workspace.

To continue in another conversation, choose the same project. [Reply context](./context.md#proof) shows which decisions SelfMe carried over.

## Look closer when you need to {#details}

You can ask “How did you verify that? What haven’t you tested yet?” For a closer look, expand the actions in the reply.

<GuideShot image="running-read" alt="The tool has read the search logic and is reading the tests. The count shows how many actions have been recorded so far." width="1480" height="602" />

Both actions here read files. Open **Command output** to see what the agent read. After a fix, you can also inspect [the changes](./results.md#compare) and [the regression test results](./development.md#change).

## Browse by feature {#find}

Use the [interface tour](./interface.md#around) to locate controls. Filter chapters below by feature or action. Use the search at the top to find an exact error message.

<GuideIndex />

<script setup>
import GuideIndex from "../../../.vitepress/theme/GuideIndex.vue"
</script>
