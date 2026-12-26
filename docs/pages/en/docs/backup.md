---
description: "Keep SelfMe’s records and external project files together when moving computers. With only a backup, you may see an old conversation and still be unable to open its source files."
---

# Back up, move and restore

Keep SelfMe’s records and external project files together when moving computers. With only a backup, you may see an old conversation and still be unable to open its source files.

## What moves with you {#contents}

| Data | How to transfer it |
| --- | --- |
| Project records, chats, drafts, preferences, app-managed attachments, standalone chat folders and custom capability files | Included in the SelfMe backup. |
| Personal memory | Entries are restored with personal memory turned off. Review them in **Settings → General → Personal memory** before deciding whether to enable it. |
| External folders you added to projects | Copy separately and check the destination paths. References, excerpts and results can still appear in the backup. |
| Experts’ separate working copies | Excluded. Before moving, [review unmerged changes](./collaboration.md#result) and save a separate copy of any you want to keep. |
| Links or special files | Check the preview and restore separately if needed. |
| Local CLIs, tool sign-ins and system permissions | Install, sign in and verify on the destination. |
| Connector credentials saved by SelfMe, the [Awaken API key](./awaken.md#key) and independent browser profiles | Excluded. Reconnect as needed on the destination. |

**The exported file is unencrypted.** The database snapshot may include records removed from the list. Limit access to authorized people. Keep backups out of public repositories and bug reports.

## Export and check a backup {#export}

1. Pause or finish active tasks and note unfinished work. Identify each project’s external folders.
2. Go to **Settings → General → Backup and Restore → Export Backup**. Choose a location outside the SelfMe data directory. Keep the `.selfme-backup` extension.
3. Once you see the exported file name, check that the file exists. To inspect it, use **Restore from Backup**, review the project, conversation and file counts, then cancel.
4. Copy your external folders separately. Keep the source machine intact until you can open files and continue working on the destination.

<GuideShot image="backup" alt="Open Backup and Restore in General to export a backup or inspect a saved one." width="1412" height="276" />

## Restore on another computer {#restore}

Restoring switches the whole local dataset. If both computers have new work, export each first. Restoring does not merge their histories.

1. Choose **Restore from Backup** and select a trusted file. Check the summary and any missing folders, links or special files.
2. Expand the missing directories and choose **Locate Folder**. If `Documents/desktop-client` moved to `Work/desktop-client`, select the folder named `desktop-client`. Selecting its parent `Work` would change the relative paths.
3. Confirm **Restore Backup**. After reopening, check recent chats, drafts and custom items. Return to backup settings to resolve outstanding paths.
4. Open a source file, check its contents, then [test your tool](./tools.md#verify) and connectors. Inspect the effects of any unfinished task before resuming it.

<GuideShot image="restore" alt="Before restoring, compare the file name, counts and missing directories. Expand the list to see the original path." width="1080" height="908" />

## Return to the previous dataset {#undo}

Use **Restore Previous Local Data** under Backup and Restore. SelfMe retains the current dataset so you can switch back. This affects local app records only. Changes to external files and remote actions require separate handling.

If inspection fails, check free space, transfer completeness and version compatibility. Keep the original file and error message. [Report an issue](./support.md) without attaching your backup.
