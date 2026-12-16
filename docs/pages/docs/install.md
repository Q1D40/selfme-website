---
description: "SelfMe 在 Mac 或 Windows 电脑上运行。准备好应用和至少一款 AI 工具，就可以完成第一项任务。无需注册 SelfMe 账号。"
---

# 安装与首次启动

SelfMe 在 Mac 或 Windows 电脑上运行。准备好应用和至少一款 AI 工具，就可以完成第一项任务。无需注册 SelfMe 账号。

## 选择与电脑匹配的安装包 {#choose}

首版支持 **macOS 14 及以上版本**和 **Windows 11 及以上版本**。在 Mac 上打开「关于本机」，在 Windows 上打开「设置 → 系统 → 系统信息」，查看系统版本和处理器。

从官网首页下载，或在 [GitHub Releases](https://github.com/Q1D40/selfme/releases) 查看历次发行说明和安装包。若还没有匹配的安装包，可以等待发布，或按[开发说明](https://github.com/Q1D40/selfme/blob/main/README.zh-CN.md#本地开发)从源码运行。

| 你看到的信息 | 如何选择 |
| --- | --- |
| Mac，Apple 芯片 | 文件名以 `macOS-arm64.dmg` 结尾 |
| Mac，Intel 处理器 | 文件名以 `macOS-x64.dmg` 结尾 |
| Windows，基于 x64 的处理器 | 文件名以 `Windows-x64.exe` 结尾 |
| Windows，基于 ARM 的 64 位处理器 | 文件名以 `Windows-arm64.exe` 结尾 |

首版在 Apple 芯片 Mac 和 Windows 11 ARM64 虚拟机上做了安装和启动检查。Intel 版通过 Rosetta 运行，Windows x64 版通过系统兼容层运行。如果遇到兼容性问题，请在[反馈](./support.md)时附上系统版本、处理器和安装包文件名。

GitHub 自动生成的 Source code 压缩包用于查看和构建源码。要直接启动应用，请找发行说明中列出的安装包。

## 安装与核验 {#launch}

1. 核对仓库所有者为 **Q1D40**、仓库名为 **selfme**。若该版提供校验值，按发行说明核对下载文件。
2. **macOS** 打开磁盘映像时，将 SelfMe 拖到「应用程序」，从那里启动。**Windows** 下载到安装程序时，按安装向导完成，再从开始菜单打开。
3. 如果系统报告来源、签名或安全问题，先核对文件与发行说明。无法确认来源时停止安装，保留提示并[反馈问题](./support.md)。

首次启动时可以切换界面语言。项目名称、对话和文件保留原文。

<GuideShot image="first-look" alt="从左下角进入设置。「通用」里可以切换语言，接下来会用到「AI 工具」。" width="500" height="546" />

## 最少需要准备什么 {#ready}

- **已有本机工具**，直接到[设置里检测](./tools.md#detect)。终端里配置过的账号仍由相应工具管理。
- **第一次使用命令行工具**，选择一款能使用的服务，按照[安装与登录](./tools.md#login)完成配置。费用和可用模型由对应服务决定。
- **从另一台电脑迁移**，先读[恢复会替换什么](./backup.md#restore)。外部项目文件与工具登录需要单独准备。

准备好之后，直接[开始自己的任务](./index.md#start)。麦克风、电脑操作和连接器的权限，可以在真正需要时再决定。

## 已经用过旧版 {#update}

升级前[导出备份](./backup.md)，另存外部项目。已安装的 SelfMe 可在「设置 → 软件更新」检查更新。源码开发版默认使用独立的数据目录，打开后列表为空时，请先核对使用的是哪个版本。

详见[下载与安装新版](./updates.md)。
