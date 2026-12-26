---
description: "SelfMe uses command-line tools (CLIs) on your computer. Start with a tool you already have an account for and can use in a terminal."
---

# Connect an AI tool

SelfMe runs command-line tools (CLIs) on your computer. If you already use Codex, Claude Code or another supported tool in a terminal, you can keep its configuration. You only need one tool to get started.

## Detect a local tool {#detect}

Open **Settings → AI tools** in the lower left. Select a tool from the list. The steps below use Codex.

<GuideShot image="tool-directory" alt="Not configured means SelfMe has yet to check this installation. Select it even if you already use it in a terminal." width="1468" height="300" />

Select **Detect**. SelfMe looks for the executable automatically. If you have several copies, compare the result to the [path used in your terminal](#choice).

<GuideShot image="connect" alt="Run detection here. Return to this control after signing in or changing the executable." width="1476" height="314" />

If you see **Ready**, [verify a reply](#verify). If the program is missing or needs a sign-in, continue below.

## Install or sign in {#login}

Choose **Install** when offered. If you see **Official installation guide**, follow that project’s instructions and recheck the tool. On a managed computer, confirm which tools and accounts your organization allows.

Select **Open in Terminal**. Follow the tool’s own prompts to sign in, set a provider or choose a model. When it can answer a question, return to SelfMe and select **Recheck**. A tool installed for SelfMe may be outside the normal terminal search path. This button can still open it.

<GuideShot image="terminal" alt="After detection, verify the executable path. Open in Terminal starts that copy for setup." width="1412" height="676" />

**Keep keys out of conversations.** Configure a company provider using the tool’s supported settings. Addresses or secrets pasted into a message can remain in history.

### Why DeepSeek Harness shows a local address {#dsh}

For DeepSeek Harness, **Open in Terminal** starts the local web interface for that installation. Follow the local address in the terminal, configure the model provider in DeepSeek Harness, then return to SelfMe. Recheck the tool, confirm the selected model and send a message to verify the setup.

SelfMe runs tasks through the DeepSeek Harness SDK. If the web interface works but the chat reports a missing SDK, compare executable paths and versions. For a missing credential, check the system user, model and corresponding provider. Verify the last action before resuming an existing session.

## Verify an actual request {#verify}

In **Settings → AI tools**, select the configuration next to **SelfMe** and choose a [default tool and model](./models.md#defaults). Open a new conversation, select the tool name below the composer to check your choice, then send a small request. This may consume credit.

> I want to review an existing project. What information would you need from me? Answer in text only and leave files and the network alone.

Check who replied and hover over the tool name beside the author to see the [run configuration](./models.md#verify). Detection confirms that the tool was found. A reply verifies that the account could complete this request. Check file access, browsing and other actions separately.

## Missing or wrong executable {#choice}

To check which program your usual terminal finds, run just the command for your tool and operating system. Compare the path with the one in Settings. These commands only look up locations.

| Tool | macOS · Terminal | Windows · Command Prompt |
| --- | --- | --- |
| Codex | `command -v codex` | `where.exe codex` |
| Claude Code | `command -v claude` | `where.exe claude` |
| Antigravity CLI | `command -v agy` | `where.exe agy` |
| Grok Build | `command -v grok` | `where.exe grok` |
| Kimi Code | `command -v kimi` | `where.exe kimi` |
| Qwen Code | `command -v qwen` | `where.exe qwen` |
| MiniMax Code | `command -v mcode` | `where.exe mcode` |
| DeepSeek Harness | `command -v dsh` | `where.exe dsh` |

If several paths appear, check which copy your account uses. A terminal alias may point to a launcher. Select the executable it starts.

Under **Executable location**, switch from **Find automatically** to **Choose path**. Select the executable or enter its absolute path, then recheck. The path must point to the program itself.

If the terminal works but the app cannot complete a request, follow [tool diagnostics](./tool-errors.md). To set tools, models or parameters for experts, see [tool and model defaults](./models.md#defaults).
