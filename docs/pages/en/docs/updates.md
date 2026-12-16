---
description: "Check versions, download or retry an update, and diagnose mismatches between the desktop app and your terminal."
---

# Update SelfMe and AI tools

SelfMe has its own desktop release. Each AI tool has a separate installed version. Model availability and accounts are managed by the relevant tool or service.

## Check and install a desktop update {#desktop}

Official builds check selfme.ai for updates at launch. If the check fails, SelfMe quietly retries once. You can also go to **Settings → Software updates** to see your installed version and select **Check for updates**.

<GuideShot image="updates" alt="When an update is available, Download update appears at the top right, with Release notes below. Version numbers are illustrative." width="1560" height="668" />

1. Select **Release notes** to see what changed. Choose **Download update** to get the installer for your operating system and the architecture of your installed app. You can cancel or retry the download in your browser.
2. Keep working while the installer downloads. Before installing, save your work, finish or pause active tasks, [export a backup](./backup.md#export) if needed, then quit SelfMe completely.
3. On macOS, open the DMG and drag SelfMe to its existing location. Confirm the replacement. On Windows, run the EXE installer. Keep your existing user data folder.
4. Reopen SelfMe and check the version, recent conversations and project files. If the system asks for screen recording, accessibility or microphone access again, verify the app's origin before granting access.

Select **Retry** if a manual check fails. If you still cannot check, download or install the update, select **View releases on GitHub** to find the installer. Once the browser takes over the download, check its download list for progress and errors.

If there is no matching installer, keep the current version and check [GitHub Releases](https://github.com/Q1D40/selfme/releases) against your [system and architecture](./install.md#choose). If you run from source, update your checkout and dependencies and rebuild.

## Update a local tool {#tools}

Select the tool in **Settings → AI Tools**. Check the installation path and version. Finish any work using that tool before updating it. After an available update completes, detect the tool again and [refresh its models](./models.md#model).

If asked to use the original installation method, return to that installer, terminal command or package manager. A tool installed by SelfMe can coexist with a system installation. Use **Open in Terminal** to check the program selected in SelfMe. Your regular shell may locate another copy.

## Failed or inconsistent updates {#errors}

- If the version is unchanged, check whether your Dock, Start menu or desktop shortcut still points to an older copy.
- Check connectivity and disk space. Retry a failed verification with a fresh download. If it fails again, keep the error and version and stop installation.
- If your terminal has a newer version, [compare paths](./tools.md#choice) and detect the tool again. Preserve existing configuration.
- If projects appear missing after an update, check the OS user, app build and data location. Read [what a restore replaces](./backup.md#restore) before importing a backup.
