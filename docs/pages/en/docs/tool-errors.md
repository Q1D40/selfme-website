---
description: "Find the failing step first. Executable detection, sign-in, a failed model request and a denied action call for different checks. Change one condition at a time."
---

# Tool connection issues

Find the failing step first. Executable detection, sign-in, a failed model request and a denied action call for different checks. Change one condition at a time.

## Works in a terminal but shows Not found {#missing}

1. In **Settings → AI tools**, make sure you selected the right tool. Let any work using it finish, then select **Recheck**.
2. In your working terminal, locate the executable. For Codex, use `command -v codex` on macOS or `where.exe codex` in Windows Command Prompt. See [lookup commands for other tools](./tools.md#choice).
3. If the result is an alias or shell function, identify the program it launches. If you have multiple results, identify the version you use. Avoid selecting a shell profile or credential file as an executable.
4. Under the executable location, select **Choose path**, pick the program and check again. Use **Open in Terminal** and verify the tool and version that start.

<GuideShot image="missing" alt="If detection fails, switch to Choose path and select the executable itself." width="1408" height="576" />

If SelfMe finds a tool but your regular terminal cannot, SelfMe may manage its own installation. Use **Open in Terminal** to configure it.

## Ready, but the first message fails {#request}

Start a chat with SelfMe alone, without experts or attachments. Try the [short verification request](./tools.md#verify). Use **Open in Terminal** in settings and try the same question there.

| Result | Next check |
| --- | --- |
| Both report sign-in, expired credentials or exhausted quota | Resolve access and usage with the tool, then recheck in SelfMe. |
| Only the app reports an unavailable model | Open the tool’s details and select the refresh button next to **Models**. If the model still says **Not listed**, return to where you selected it and [change the model or restore defaults](./models.md#updates) before retrying. |
| A new chat works but the original project fails | Check the working folder, the tool’s folder trust and permissions, the previous session and task state. Only trust projects you know. |
| Only one expert fails | Check the expert’s tool, model and parameters under **Conversation members**, then review chat permissions. Verify the tool separately before retrying. |
| You get an answer but a file or webpage fails | Check the path, file scope, connector and web login. Keep unrelated permissions restricted. |

## Error or timeout after some progress {#detail}

Record the last successful step. Inspect any edits on disk. If a service reports a rate limit, wait until a retry is allowed. Repeating a whole task can duplicate actions and costs.

Original tool errors may use a different language. Keep the short error code and where it occurred, then [recover the task](./recovery.md) or [report a problem](./support.md).
