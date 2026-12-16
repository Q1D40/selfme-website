---
description: "A short reproducible report is usually more useful than a full log. Decide what can be shared before choosing where to report it."
---

# Get help safely

A short reproducible report is usually more useful than a full log. Decide what can be shared before choosing where to report it.

<GuideRoute title="What to include" :steps='[["Environment","OS, app version and tool"],["Steps","Start at the last working state"],["Difference","Expected result, actual result and frequency"]]' />

## Narrow down the problem {#isolate}

- Record your SelfMe version from **Settings → Software updates**, operating system and processor architecture. For a source build include the commit.
- Note the local tool and version, model choice, chat permissions and any experts, workbenches or connectors involved. Omit account details, full installation paths and service keys.
- Identify the last successful step and the first failure. If safe, try a new chat with fictional files and the same tool. Avoid repeating a potentially harmful action or remote write.
- For a tool failure, compare the [terminal and application](./tool-errors.md#request). For a layout issue, crop a screenshot and include the interface language and window size.

## Report an ordinary bug {#public}

Search [existing issues](https://github.com/Q1D40/selfme/issues) first. If you find no match, [file a bug](https://github.com/Q1D40/selfme/issues/new?template=bug.yml). Include the shortest sequence that reproduces the issue. If it only happens after switching conversations, include the starting conversation state and the order of the switches.

Include only essential error excerpts. Check screenshots for sidebar project names, window titles, account names, paths and other applications. Leave out databases, backups, full chats and unreviewed raw output.

To [propose a change](https://github.com/Q1D40/selfme/issues/new?template=proposal.yml), explain the task, where you got stuck and your current workaround.

## Report or fix a documentation issue {#manual}

If a step differs from the app, [open an issue in the website repository](https://github.com/Q1D40/selfme-website/issues). Include the page URL, language, app version and what you saw.

To suggest a correction, select **Edit on GitHub** at the foot of the page you want to change. Follow the [contributing guide](https://github.com/Q1D40/selfme-website/blob/main/CONTRIBUTING.md) to submit a pull request. The change appears online after it is merged and published.

## Report unexpected access or exposure privately {#private}

Keep details out of public issues and pull requests. Visit [repository security](https://github.com/Q1D40/selfme/security) and use **Report a vulnerability** if available. Otherwise follow the [security policy](https://github.com/Q1D40/selfme/blob/main/SECURITY.md#english) to request a private channel without disclosing details. Even in private, use fictional material and remove credentials.
