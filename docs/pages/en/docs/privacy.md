---
description: "SelfMe stores work records on your computer. Selected AI tools, model providers, extensions and websites can receive task content. Before using sensitive material, check who participates, what they can read and where results will be saved."
---

# Privacy, access and costs

SelfMe stores work records on your computer. Selected AI tools, model providers, extensions and websites can receive task content. Before using sensitive material, check who participates, what they can read and where results will be saved.

## Before you send {#sharing}

<GuideRoute title="Before sharing material" :steps='[["Content","Remove unrelated personal data, secrets and internal paths."],["Recipients","Check members, accounts and connected services."],["Destination","Check the output folder and decide separately on external sharing."]]' />

| Activity | What may leave the device |
| --- | --- |
| Chats, experts and workbenches | Messages, materials, relevant history, project context, tool results and necessary working directory information. Experts can use different services. |
| Memory, outline and continuous improvement | Project material used for review or organization. Tools can run between messages. |
| Web, search and connectors | Queries, URLs, selected content and permitted actions. Connection tests may request a list of tools. |
| Computer Use | Target window images, controls and action results. |
| [Awaken](./awaken.md#start) | OpenAI receives your voice, submitted text, the display with the icon, relevant window information and recent activity. Muting leaves screen sharing on. |
| App updates and tool installation | Version requests, platform information and downloads. |

Dictation in the chat composer runs locally. Sent transcripts follow the same path as typed messages. Each CLI manages its own sessions, account and model or gateway configuration. Follow your organization’s requirements for work materials.

## Manage access and usage {#cost}

Awaken uses a separate OpenAI API project. Testing a key also uses the models. [End the session](./awaken.md#stop) when finished and review usage on the OpenAI platform.

Start with a redacted copy and one small read-only task. Read-only work can still send material to a model for analysis. Keep the scope specific and unrelated data out of the project.

Costs and quotas depend on the accounts and services used by your tools. Additional experts, automatic dreaming, reviews and retries can increase usage. Compass may also run a local tool to prepare tips during idle time. To limit it, reduce participants, review [memory settings](./memory.md) and [continuous improvement](./continuous.md), and check usage with the provider.

## Local data locations {#local}

The installed app uses these defaults.

- macOS uses `~/Library/Application Support/SelfMe`.
- Windows uses `%APPDATA%\SelfMe`.
- Development builds use `SelfMe-dev`. A configured `SELFME_DATA_DIR` takes precedence.

The database, interface storage and local folders can include drafts, task history, command output, attachments and working files. SelfMe encrypts the connector credentials and Awaken key it stores. It does not encrypt conversations, attachments or [backups](./backup.md).

SelfMe may create a separate working copy of project files for an expert in its local data folder. After a successful merge, SelfMe tries to remove the copy. [Unmerged changes](./collaboration.md#result) may remain in the local copy. Backups exclude these copies, so save any changes you want to keep before moving to another computer.

## Delete records and revoke access {#remove}

- **Organize the list** by archiving. Deleting a chat removes it from the list. Deletion markers and related database records can remain, as can project decisions, output files, external tool history and backups. Uninstalling does not guarantee erasure.
- **Revoke access** by reviewing conversation permissions, tool accounts, [connector access at both ends](./connectors.md#revoke) and system permissions separately.
- **If you shared a secret**, revoke or rotate it with the provider first. Check usage, then address any records and copies containing it.

Read [SelfMe’s data and privacy notes](https://github.com/Q1D40/selfme/blob/main/PRIVACY.md#english) for details.
