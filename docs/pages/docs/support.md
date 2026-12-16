---
description: "一份能复现问题的短报告，比整段原始日志更有用。先确认可以公开哪些信息，再选择反馈渠道。"
---

# 诊断与反馈

一份能复现问题的短报告，比整段原始日志更有用。先确认可以公开哪些信息，再选择反馈渠道。

<GuideRoute title="一份可复现的报告" :steps='[["环境","系统、应用版本与所用工具"],["操作","从最后一次正常的位置开始"],["差异","期望结果、实际结果与出现频率"]]' />

## 缩小问题范围 {#isolate}

- 记录「设置 → 软件更新」里的 SelfMe 版本、系统和芯片架构。源码运行时附提交号。
- 写明用了哪款 AI 工具、版本、模型选择、对话权限，以及是否有专家、工作台或连接器参与。无需提供账号、完整安装路径或服务密钥。
- 找到最后一个正常步骤和第一个异常步骤。用虚构文件、新对话和同一工具复现一次。涉及远端写入或可能造成损失的动作请勿重复。
- 某款工具无法回答时，对比[终端与应用的结果](./tool-errors.md#request)。界面问题可附裁剪后的截图，标注界面语言和窗口大小。

## 反馈普通问题 {#public}

先搜[已有 Issue](https://github.com/Q1D40/selfme/issues)。未找到相同问题时，打开[问题报告](https://github.com/Q1D40/selfme/issues/new?template=bug.yml)。写出能复现问题的最短操作顺序。如果只有切换对话后才出现，写清起初那段对话的状态，以及切换前后的操作。

只附必要的错误片段。截图注意侧栏项目、窗口标题、账号、路径和背景里的其他应用。请勿上传数据库、备份、完整会话或未核对的原始数据。

希望改变现有行为，可以[提交建议](https://github.com/Q1D40/selfme/issues/new?template=proposal.yml)，说明想完成什么、卡在哪里、目前怎样绕过。

## 反馈或修正文档 {#manual}

如果文档与应用不符，可以在[官网仓库提交 Issue](https://github.com/Q1D40/selfme-website/issues)，附上页面链接、语言、应用版本和实际看到的结果。

想直接修改文字时，在需要修正的页面底部点 **在 GitHub 上编辑此页**。按[贡献指南](https://github.com/Q1D40/selfme-website/blob/main/CONTRIBUTING.md)提交修改建议，合并并发布后才会更新在线文档。

## 私下反馈访问越界或信息泄露 {#private}

不要在公开 Issue 或 PR 中披露操作细节。进入[仓库安全页](https://github.com/Q1D40/selfme/security)，如有 **Report a vulnerability**，使用私密报告。没有该入口时，按[安全政策](https://github.com/Q1D40/selfme/blob/main/SECURITY.md)只询问私密联系方式。即使私下报告也请使用虚构材料并清除凭据。
