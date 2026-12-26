---
description: "SelfMe 通过本机的命令行工具（CLI）调用 AI。首次使用时，优先选你已经有账号、能在终端正常对话的那一款。"
---

# 接入 AI 工具

SelfMe 调用电脑上的命令行工具（CLI）。已经在终端用过 Codex、Claude Code 等工具，可以沿用它们的配置。首次使用只需要接入一款。

## 检测本机工具 {#detect}

点左下角 **设置 → AI 工具**。在「本机 AI 工具」中点工具名。这里用 Codex 演示。

<GuideShot image="tool-directory" alt="「未配置」表示 SelfMe 还没有确认这份工具的状态。即使终端里能用，也请先点进去。" width="1468" height="300" />

在详情中点 **检测**。默认自动查找。若电脑上装了多个版本，比较检测到的路径和[终端里正在用的路径](#choice)。

<GuideShot image="connect" alt="检测当前工具。更换了安装位置或完成登录后，回到同一处重新检测。" width="1476" height="314" />

看到「可用」后，可以直接[验证一次回复](#verify)。找不到程序，或工具还需要登录时，按下面的步骤继续。

## 还没安装或登录 {#login}

如果页面提供「安装」，可以直接安装。看到「官方安装说明」时，按对应项目的说明操作，完成后重新检测。组织管理的电脑请先确认允许使用的工具与账号。

点 **在终端打开**，跟随该工具的提示完成登录、服务地址或模型设置。终端中能提出问题并收到回答后，回到 SelfMe 点「重新检测」。工具单独安装在 SelfMe 使用的位置时，新开的普通终端可能找不到这款工具的命令，仍可以从这个入口打开。

<GuideShot image="terminal" alt="检测成功后，核对可执行文件路径。从「在终端打开」进入同一个程序完成配置。" width="1412" height="676" />

**不要把密钥发进对话。** 如果用的是组织提供的模型服务，按该工具支持的方式配置。把地址或密钥贴在消息里会留下记录。

### DeepSeek Harness 为什么会显示一个本机网址 {#dsh}

对 DeepSeek Harness 选择「在终端打开」时，SelfMe 会启动这份程序的本机配置页面。按终端提示打开本机地址，在 DeepSeek Harness 里配置模型服务。完成后回到 SelfMe 重新检测，确认选用的模型并发一条消息验证。

SelfMe 通过这款工具的 SDK 执行任务。网页里能用，但对话提示缺少接口时，先核对两边的程序路径和版本。若提示缺少凭据，再核对当前用户、模型及其对应的服务。继续原会话前，先检查最后一次操作的结果。

## 确认能真正工作 {#verify}

在 **设置 → AI 工具** 点 **SelfMe** 右侧的配置，选好[默认工具和模型](./models.md#defaults)。打开新对话，点输入框下方的工具名核对选择，再发一条小请求。此请求可能消耗额度。

> 我准备让你检查现有项目，先说明你需要我提供哪些信息。只回答问题，暂时不要访问文件或网络。

核对回复的署名，把指针停在旁边的工具名上查看[本轮配置](./models.md#verify)。检测成功说明找到了工具。收到回复才说明当前账号能完成这次请求。文件访问、网页和其他操作仍需分别核对。

## 检测不到，或选错了版本 {#choice}

如果平时在终端中使用这款工具，按系统和工具选一条命令，在原来的终端里运行。命令只查询位置。把结果与设置中的安装路径对照。

| 工具 | macOS 终端 | Windows 命令提示符 |
| --- | --- | --- |
| Codex | `command -v codex` | `where.exe codex` |
| Claude Code | `command -v claude` | `where.exe claude` |
| Antigravity CLI | `command -v agy` | `where.exe agy` |
| Grok Build | `command -v grok` | `where.exe grok` |
| Kimi Code | `command -v kimi` | `where.exe kimi` |
| Qwen Code | `command -v qwen` | `where.exe qwen` |
| MiniMax Code | `command -v mcode` | `where.exe mcode` |
| DeepSeek Harness | `command -v dsh` | `where.exe dsh` |

返回多个路径时，核对你平时登录的是哪一份。遇到别名或启动脚本，先找到它实际启动的程序。

在「安装位置」从「自动查找」切到「指定路径」，选择实际可执行文件，或输入完整绝对路径，重新检测。选中可执行文件本身，避免选择所在目录或配置文件。

如果终端能答而应用无法完成请求，按[工具连接排查](./tool-errors.md)逐项核对。要给专家单独设置工具、模型或参数，见[默认工具与模型参数](./models.md#defaults)。
