---
description: "Locate the project, composer, actions and file diff. Follow unread results, return to an earlier message and use keyboard shortcuts."
---

# Interface and shortcuts

Projects and conversations are on the left, messages and results in the middle, and the selected file on the right. Your draft stays in the composer while you read.

## Find your way around {#around}

The agent has changed the search logic and its test. You can follow up in the composer right away. The markers show where to look if you want the details.

<GuideShot image="workspace-map" alt="The selected conversation is Client search scope. The preview shows the change to search.ts." width="2688" height="1380" :points="[[18.8,36.4],[49,47],[96,31],[52,92]]" eager />

1. **Confirm the project and conversation.** The SelfMe icon takes you back to the list. Hover over the folder beside a conversation title to check its project. For older work, try [search and archives](./history.md#restore).
2. **Actions.** Expand an action to see the implementation or its test. A finished run tells you the agent stopped. To find out what passed, ask which tests ran and what they found.
3. **Read the diff.** The right pane shows what changed at the time. Open the [current file](./results.md#compare) to check for subsequent edits. Drag the divider to give the code more room.
4. **Follow up.** Check the tool and permissions at the bottom. [Quote a specific change](./composer.md#quote) to ask which test actually waits for the previous request to finish.

## Collapse the sidebar and read new messages {#read}

Hover by the left navigation to reveal a collapsed sidebar. With focus in the primary navigation, use Right Arrow to expand and `Esc` to dismiss. A new exchange starts near the top. Space below a short answer is normal. Following begins when output fills the view.

Scroll up to read earlier text. Each chat keeps its own reading position, and a long command log scrolls separately. Use [message navigation](./history.md#locate) to compare exchanges.

## Desktop keyboard shortcuts {#keys}

| Action | macOS | Windows |
| --- | --- | --- |
| Open or close app search | `⌘ K` | `Ctrl K` |
| Send | `Enter` | `Enter` |
| Insert a line break | `Shift Enter` | `Shift Enter` |
| Find members, materials or capabilities | `@` followed by a name | `@` followed by a name |
| Cancel active dictation | `Esc` | `Esc` |

If a menu or an input method is active, Enter may confirm the current selection first. Search on this documentation site only searches articles. It has no access to projects or conversations on your computer.

## Understand notification dots {#attention}

- **Action needed.** Open the chat to answer a question or [review an approval](./approvals.md). Viewing a request leaves the decision open.
- **Failed.** Find the last successful action and the error. [Check the outcome](./recovery.md) before retrying.
- **Result to review.** Open the conversation and inspect the deliverable. You can also enable a [completion sound](./preferences.md#alerts).

With several alerts, the SelfMe icon gives priority to pending requests, then failures and then completed results. If a dot remains, check the other conversations.

A green dot marks an unread result, even on a collapsed project. The mark clears when the result comes into view. A Dock or taskbar badge draws attention to the app. Open the chat to see what happened.
