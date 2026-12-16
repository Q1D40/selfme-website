---
description: "SelfMe runs on macOS and Windows. You need the app and at least one AI tool to complete a task. You do not need a SelfMe account."
---

# Install and launch SelfMe

SelfMe runs on macOS and Windows. You need the app and at least one AI tool to complete a task. You do not need a SelfMe account.

## Choose a matching build {#choose}

The first release supports **macOS 14 or later** and **Windows 11 or later**. Check your OS version and processor in **About This Mac** or in **Settings → System → About** on Windows.

Download from the homepage or browse installers and release notes on [GitHub Releases](https://github.com/Q1D40/selfme/releases). If no installer matches, wait for a release or [build from source](https://github.com/Q1D40/selfme/blob/main/README.md#development).

| What your computer shows | What to look for |
| --- | --- |
| Mac with Apple silicon | A filename ending in `macOS-arm64.dmg` |
| Mac with an Intel processor | A filename ending in `macOS-x64.dmg` |
| Windows with an x64-based processor | A filename ending in `Windows-x64.exe` |
| Windows with a 64-bit ARM processor | A filename ending in `Windows-arm64.exe` |

We checked installation and startup on an Apple silicon Mac and a Windows 11 ARM64 virtual machine. The Intel build ran under Rosetta and the Windows x64 build under Windows emulation. If you run into a compatibility issue, include your OS version, processor and installer filename in your [report](./support.md).

GitHub generates Source code archives for people who want to inspect or build the code. For a ready-to-run app, look for an installer named in the release notes.

## Install and check the app {#launch}

1. Verify the repository is **Q1D40/selfme**. If it provides checksums, follow that release’s instructions to verify the download.
2. **macOS** — When using a disk image, drag SelfMe to Applications and launch it there. **Windows** — When using an installer, follow the prompts and open SelfMe from Start.
3. If your system flags a signature, origin or security problem, check the download against the release notes. Stop if you cannot verify its source. Keep the message for a [support report](./support.md).

You can change the interface language after launch. Project names, conversations and files stay in their original language.

<GuideShot image="first-look" alt="Open Settings in the lower left. Choose General for language and appearance or AI tools to connect a tool." width="500" height="546" />

## What to prepare {#ready}

- **Already have a local tool?** [Detect it in Settings](./tools.md#detect). The tool continues to manage its own account.
- **New to command-line tools?** Choose one service you can access. Follow [installation and sign-in](./tools.md#login). Your provider determines model access and charges.
- **Moving from another computer?** Read [what restoring replaces](./backup.md#restore). Prepare external project files and tool sign-ins separately.

Once connected, [start with your own work](./index.md#start). Decide on microphone, desktop and connector permissions when you need them.

## Upgrading an existing installation {#update}

[Export a backup](./backup.md) and save external projects separately. Check **Settings → Software updates** for SelfMe updates. A development build uses a separate data directory by default. If your list appears empty, check which build you launched first.

See [downloading and installing an update](./updates.md).
