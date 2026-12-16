# 参与官网维护 · Contributing to the website

欢迎修正文案、改善无障碍体验、报告链接和布局问题。[English](#english)

## 按问题选择入口

- 页面与下载问题请先[搜索官网 Issue](https://github.com/Q1D40/selfme-website/issues)。提供页面位置、设备与浏览器、操作步骤、预期和实际表现。
- 桌面应用问题请到[应用仓库](https://github.com/Q1D40/selfme/issues)。怀疑下载被替换、异常跳转或数据泄露请按[安全反馈](./SECURITY.md)处理。
- 小修复和文案可直接提交。大幅改版、下载来源、分析脚本、外部服务和品牌改动请先讨论。

## 本地检查

在仓库根目录运行测试，随后启动预览。打开 [本地页面](http://127.0.0.1:4173/) 查看修改。

```sh
npm ci --ignore-scripts
npm test
npm run build
npm run preview
```

### 改动与检查方法

| 修改范围 | 建议验证 |
| --- | --- |
| 页面与交互 | 检查桌面与窄屏、键盘焦点、菜单打开和关闭、文字换行。需要截图时请先脱敏。 |
| 产品演示 | 核对旁白和字幕是否跟随页面语言。检查字幕开关和重播时的状态、悬停或键盘聚焦时的音量调节、全屏以及播放和暂停时的进度拖动。验证两种视频格式、加载失败后的静态画面和重试、窄屏取景、图片放大及仓库子路径。 |
| 下载 | 分别检查未发布、缺少匹配架构和真实附件可用的情况。检查直接下载与手动选择两条路径。打开列表和切换语言不应触发下载。核对最终目标指向对应的应用发行附件。 |
| 素材 | 核对来源和使用条件，补充[第三方声明](./THIRD_PARTY.md)。 |
| 使用文档 | [预览和构建](./README.md#预览使用文档)。在两种语言里用实际应用走一遍受影响的步骤，核对角色、授权、成功结果与失败处理。 |

文档与发布版保持同步。中英文的页面文件名、小节 ID 和插图编号要对应，标题、步骤和提示采用各自语言的界面用词。新增页面时更新共用导航，保留公开链接能用的旧锚点。界面有变化时用虚构材料更新对应语言和主题的图片，注明例子中哪些是用户的项目。未发布的平台和服务不写作已经可用。

应用 README 帮助读者评估项目和参与开发。手册带用户在桌面上操作、判断结果、处理错误。官网用独立演示介绍产品并引导下载。三处分别策划案例、撰写正文、制作配图。品牌标识、产品事实和界面用词保持一致。禁止跨处复用段落、示例或画面，包括只改背景、主题、裁切范围或包装的版本。

手册按操作和问题组织。写清从哪里进入、什么时候可用、操作后会发生什么以及如何撤回或恢复。涉及代码修改时，说明如何区分原有改动、本轮变更和验证结果。涉及资料分析时，说明怎样回到原文。

手册按读者需要辨认的状态配图。展示布局时保留完整窗口，查找控件时截取菜单及相邻操作，排错时展示有区分度的结果。每个画面从桌面版分别截取中文和英文、浅色和深色的无损 WebP，保留两倍像素。图注说明读者要确认什么。检查窄屏、点击放大和正文中的位置。

运行 `npm test` 检查手册和官网。若旁边有应用仓库，运行 `SELFME_APP_DIR=../app npm test` 一并核对应用 README。自动检查覆盖相同的图片文件和大段相同文字。提交前仍需人工对照选题、示例和构图。

[页面检查](./tests/site.test.cjs)覆盖本地引用和脚本解析，[发布规则测试](./tests/release.test.cjs)覆盖平台选择和下载状态，[许可检查](./tests/licensing.test.cjs)覆盖标识与声明。页面实际显示、键盘交互和线上附件仍须分别核对。

一次 PR 解决一个问题。说明改动影响、实际验证范围和还未检查的部分。对访客可见的变化请记入[更新记录](./CHANGELOG.md)。

原创贡献沿用本仓库的 [MIT 许可](./LICENSE)。请确认有权使用提交的素材，注明第三方来源与使用条件。保留[品牌规则](./TRADEMARK.md)和[第三方声明](./THIRD_PARTY.md)。

## English

Search [website issues](https://github.com/Q1D40/selfme-website/issues) before reporting a site problem. Include the page section, device, browser, reproduction steps and expected and actual results. Use the [application repository](https://github.com/Q1D40/selfme/issues) for desktop issues. Follow the [security policy](./SECURITY.md#english) for suspicious downloads, redirects or data exposure.

Small fixes and copy edits are welcome directly. Discuss major redesigns, download sources, analytics, external services and branding first. Run the commands above from the repository root, then open the [local preview](http://127.0.0.1:4173/).

### Match the checks to your change

| Area | Suggested checks |
| --- | --- |
| Pages and interactions | Inspect wide and narrow layouts, text wrapping, keyboard focus, and opening and closing menus. Redact screenshots. |
| Product tour | Check that narration and captions match the page language. Toggle captions and replay. Check volume on hover and keyboard focus, fullscreen, and seeking during playback and while paused. Test both video formats, the fallback still and retry action, narrow layouts, image zoom and relative URLs under a repository subpath. |
| Downloads | Cover unavailable releases, missing builds and valid assets. Check direct downloads and manual selection. Opening the picker or switching languages must never start a download. Verify the target against the matching application release. |
| Assets | Document the source and terms in the [third-party notices](./THIRD_PARTY.md). |
| Documentation | [Preview and build the guide](./README.md#preview-the-documentation). Walk through affected steps in both languages in the app. Check roles, permissions, results and failure handling. |

Keep the guide aligned with the release. Match filenames, section IDs and illustration IDs across editions. Use each language’s actual UI labels. Add new pages to the shared navigation and preserve published anchors. Refresh affected images in each language and theme with fictional data. Identify example projects clearly. Describe only the platforms and services available in that release.

The app README helps people evaluate the project and contribute. The handbook shows how to use the desktop app, check results and recover from errors. The website introduces the product through its own demos and guides visitors to downloads. Develop separate copy, examples and visuals for each. Keep brand marks, product facts and UI labels consistent. Do not reuse passages, scenarios or artwork across the three, even with a different background, theme, crop or frame.

Organize the handbook around user actions and questions. Explain where to start, when a control is available, what changes and how to recover. For code changes, distinguish existing edits, changes made during the run and verification results. For research, show how to return to a source.

Plan handbook illustrations around the state a reader needs to recognize. Show the window for orientation, a control and its neighbors for a specific action, or the diagnostic result for troubleshooting. Capture the desktop UI at double resolution in each language and theme. Save as lossless WebP. Explain what to check in the caption. Review placement, narrow screens and zoom behavior.

Run `npm test` to compare the website and guide. With a local checkout of the app, run `SELFME_APP_DIR=../app npm test` to include the app README. Tests flag identical image files and long matching passages. Review topics, scenarios and visual composition by hand before submitting.

[Site checks](./tests/site.test.cjs) cover local references and script parsing. [Release tests](./tests/release.test.cjs) cover platform selection and download states. [Licensing tests](./tests/licensing.test.cjs) cover marks and notices. Check visual rendering, keyboard interactions, and live assets separately.

Keep each PR focused. Explain the impact, what you tested, and remaining gaps. Record visitor-facing changes in the [changelog](./CHANGELOG.md).

Original contributions use the [MIT License](./LICENSE). Submit only material you are authorized to share. Document its source and terms. See the [brand policy](./TRADEMARK.md#english) and [third-party notices](./THIRD_PARTY.md).
