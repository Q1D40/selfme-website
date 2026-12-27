---
description: "Check versions, download or retry an update, and diagnose mismatches between the desktop app and your terminal."
---

# Update SelfMe and AI tools

SelfMe has its own desktop release. Each AI tool has a separate installed version. Model availability and accounts are managed by the relevant tool or service.

## Check and install a desktop update {#desktop}

Open **Settings → Software updates** to see your current version. The official app checks selfme.ai at launch and retries once in the background if the check fails. Select **Check for updates** to check now.

<GuideShot image="updates" alt="The update card shows Download update, Release notes and an optional automatic download setting. Versions are illustrative." width="1560" height="818" />

### Update in SelfMe {#in-app}

Official builds from 0.1.2 onward can install subsequent releases in the app.

1. Select **Release notes** for changes relevant to your system. The link at the bottom opens the full release on GitHub.
2. Select **Download update**. Keep working, cancel or retry while the file downloads. SelfMe verifies the file. If you quit first, the app can reuse the verified download when it finds the same release at the next check.
3. Finish or pause ongoing tasks, then select **Restart to update**. Choose **Later** to stay on your current version. You can also [export a backup](./backup.md#export) before installing.
4. After SelfMe reopens, check the version, projects and recent conversations. If the OS asks for permissions again, verify the app’s origin before granting access.

**Download updates automatically** is off by default. Turning it on allows background downloads. You still choose when to install.

### Install from a browser {#manual}

Versions 0.1.0 and 0.1.1 download the installer in your browser. Install a version with in-app updates manually once.

Starting with 0.1.14, SelfMe Dev checks for stable releases only when you select **Check for updates**. Downloads open in your browser. Installing the stable app leaves SelfMe Dev in place. Each app has its own data directory.

Quit SelfMe completely. On Mac, open the DMG and replace SelfMe in its original location. On Windows, run the EXE. Keep the existing data directory. You can leave the old version installed until it is replaced.

If a check, download or installation fails, retry or get the installer for your [system and architecture](./install.md#choose) from [GitHub Releases](https://github.com/Q1D40/selfme/releases). If verification fails, keep your current version and avoid running the suspect file. For a source build, update your checkout and dependencies and rebuild.

## Update a local tool {#tools}

Select the tool in **Settings → AI Tools**. Check the installation path and version. Finish any work using that tool before updating it. After an available update completes, detect the tool again and [refresh its models](./models.md#model).

If asked to use the original installation method, return to that installer, terminal command or package manager. A tool installed by SelfMe can coexist with a system installation. Use **Open in Terminal** to check the program selected in SelfMe. Your regular shell may locate another copy.

## Failed or inconsistent updates {#errors}

- If the version is unchanged, check whether your Dock, Start menu or desktop shortcut still points to an older copy.
- Check connectivity and disk space. Retry a failed verification with a fresh download. If it fails again, keep the error and version and stop installation.
- If your terminal has a newer version, [compare paths](./tools.md#choice) and detect the tool again. Preserve existing configuration.
- If projects appear missing after an update, check the OS user, app build and data location. Read [what a restore replaces](./backup.md#restore) before importing a backup.
