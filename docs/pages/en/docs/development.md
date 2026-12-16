---
description: "Start from a working tree with existing edits, inspect changes, check regression coverage and verify the build you will actually use."
---

# Review code and verify a fix

Check which edits predated the task, which revision the tests ran against and whether the delivered app exercises the same code. Use the working directory, activity record and running build for these three checks.

You can ask for the whole job in one message. “Reproduce the stale results after switching workspaces, fix the problem and repeat the original steps. Keep my existing edits and tell me what you couldn’t test.” Use the checks below if the result surprises you or you’re preparing to ship.

## Choose a repository and scope {#try}

Open sidebar search and choose **Open folder**. If work spans repositories, link the relevant folders in project settings. Specify which repository can change and which are references. Preserve important local edits first.

## Inspect before authorizing edits {#open}

Check [conversation permissions](./approvals.md). Choose a viewing-only mode for an initial review. Describe actual and expected behavior and the conditions that trigger the problem. If the cause is uncertain, ask for likely locations and evidence that could rule them out.

In a Git repository you can inspect the starting state yourself or ask the tool for equivalent information. Check its working directory in the activity record.

```sh
git status --short --branch
git diff --stat
git diff --cached --stat
```

The first command identifies the branch, modified paths and untracked files. The next two summarize unstaged and staged changes respectively. Neither summary includes untracked file contents. Keep the initial output to identify earlier work later.

## Establish a reproducible baseline {#baseline}

1. Record the environment, input, actions, expected result and observation. For intermittent failures include order, repetitions and timing.
2. Ask the tool to locate the project’s run instructions, dependencies and test entry points. Inspect scripts before running them, especially when they touch external services or live data.
3. Expand [command output](./results.md#actions). Check whether the tests exercise the failing condition. A useful regression test fails on the original revision for the expected reason. If the problem cannot be reproduced, keep that uncertainty visible.

<GuideShot image="read-code" alt="The existing test checks the list immediately after a switch. This command reads the test file. It does not run the test." width="1420" height="462" />

## Compare implementation and regression tests {#change}

When approving a change, identify behavior that must continue to work. Inspect the list of files, then compare the code and test diffs. Check whether the test waits for the operation that actually determines the outcome.

<GuideShot image="test-diff" alt="The test switches workspaces, resolves the previous request and waits for completion before checking the active workspace and results." width="1422" height="820" />

Timing matters here. Checking for an empty list immediately after the switch proves the list was cleared. Checking again after the old request finishes can detect stale results. Reference the relevant lines from the diff menu and ask which assertion would fail on the earlier revision.

## Verify the delivered build {#verify}

- **Rerun** · Repeat the original steps with the same inputs. Check adjacent paths and required project checks. Look for skips, failures, exit status and timing. List untested conditions separately.
- **Confirm the entry point** · A dev server can still serve a previous build. A desktop shortcut can open an older installation. Check the [directory and URL](./services.md#ownership) or build path, then repeat the original actions.
- **Review the working tree** · Check status, diffs and new files again. Look for unrelated formatting, configuration, secrets or temporary files. Preserve edits of unknown origin.
- **Leave a record** · Keep launch instructions, test results, gaps and open questions. For another hands-on check, [start a review from the result](./improve.md#once).

If the change is unsuitable, stop further writes and identify which edits are safe to undo, file by file. Pausing, ending or closing a conversation does not restore the working tree.
