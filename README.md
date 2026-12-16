# SelfMe 官网 · SelfMe website

[English](#english) · [官网](https://selfme.ai/) · [应用仓库](https://github.com/Q1D40/selfme) · [贡献指南](./CONTRIBUTING.md) · [安全反馈](./SECURITY.md) · [更新记录](./CHANGELOG.md)

这里维护 SelfMe 的中英文首页、产品演示、下载入口和[使用文档](https://selfme.ai/docs/)。桌面应用的代码、问题和发行附件由[应用仓库](https://github.com/Q1D40/selfme)维护。

## 本地预览

在仓库根目录使用 Node.js 26、npm 和 Python 3。构建会生成两种语言的页面、搜索索引、站点地图与许可声明，然后检查站内链接。

```sh
npm ci --ignore-scripts
npm test
npm run build
npm run preview
```

打开[中文首页](http://127.0.0.1:4173/)或[英文首页](http://127.0.0.1:4173/en/)。预览服务读取构建结果。修改后重新运行 `npm run build`，刷新页面即可。可用 `npm run preview -- --port 8080` 更换端口。

## 修改入口

| 内容 | 文件 |
| --- | --- |
| 首页、产品演示与工作台流程 | [中文](./index.html) · [English](./en/index.html) |
| 导航、图片查看与下载 | [样式](./styles/main.css) · [交互](./scripts/main.js) · [版本选择](./scripts/downloads.js) |
| 演示播放器与字幕 | [样式](./styles/player.css) · [播放控制](./scripts/player.js) · [中文字幕](./assets/landing/tour-zh.vtt) · [英文字幕](./assets/landing/tour-en.vtt) |
| 桌面截图、窄屏特写、录屏和分享图 | [首页素材](./assets/landing/) · [第三方声明](./THIRD_PARTY.md) |
| 发行附件 | [发行数据](./scripts/release.js) · [选择规则](./scripts/release-model.js) · [测试](./tests/release.test.cjs) |
| 使用文档 | [中文](./docs/pages/docs/) · [English](./docs/pages/en/docs/) · [配图](./docs/pages/public/guide-images/) · [目录](./docs/.vitepress/navigation.mjs) · [主题](./docs/.vitepress/theme/) |

## 预览使用文档

单独编写手册时运行 `npm run docs:dev -- --host 127.0.0.1`，在终端给出的开发地址后加 `/docs/` 或 `/en/docs/`。核对首页、下载和文档之间的跳转时，使用上面的整站预览。

两种语言共用章节标识，截图和录屏分别采集。首页采用独立的演示项目。手册、首页和应用 README 各自编写内容、准备示例和画面。具体检查方法见[贡献指南](./CONTRIBUTING.md)。

## 下载与部署

发布前，首屏提供快速开始，页尾提供安装指南。首次正式发布后，首屏和滚动后的顶栏按设备匹配安装包，无法确定芯片时提供手动选择。页尾列出四个版本。访客打开网页时直接读取静态数据。

1. **准备发行。** 官网从应用发行标签的 `release.json` 读取最低系统要求。实际测试环境单独写在发行说明中。打包后运行 `npm run release:preflight`。对声明 `updateKey` 的版本，按[应用发行流程](https://github.com/Q1D40/selfme/blob/main/CONTRIBUTING.md)签署更新说明，用 `signed-notes.md` 原文作为发布正文。官网会核对签名。把四个安装包和原始 `SHA256SUMS` 附到与应用版本一致的 `vX.Y.Z` [正式发行版](https://github.com/Q1D40/selfme/releases)。 官网首页的下载列表和桌面应用读取的 `release-state.json` 来自同一次校验。发布后核对 `version`、`update.tag_name`、双语更新说明及四个安装包与校验文件。请勿手动编辑生成的数据。
2. **启用 Pages。** 仅在官网仓库将 Pages 来源设为 GitHub Actions，确认 `selfme.ai` 指向本站，设置仓库变量 `SELFME_PAGES=true`。首次迁移且站点缺少 `release-state.json` 时，手动运行 [Publish website](./.github/workflows/pages.yml) 并勾选 `initialize`。可以在首个安装包发布前上线网站。
3. **同步与重试。** 工作流在 `main` 更新时运行，每小时第 17、47 分钟也会检查。需要立即同步或重试时，在最新 `main` 上手动运行。定时任务可能延迟，长期无活动时请[检查是否仍启用](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)。无变化时跳过部署。版本倒退、标签不符、同版本附件变动或校验失败时停止部署。检查日志后修正原因再重试，已发布的附件有误时请发布新版本。
4. **本地复核。** `npm run release:sync` 仅预览。追加 `-- --index <release-index.json 路径>` 可与本地构建逐一比对地址、字节数和 SHA-256。仅本地预览需要时使用 `--write`，请勿提交生成的下载数据。自动部署只修改构建产物。

独立部署时提供整个 `docs/.vitepress/dist/` 目录，包含隐藏文件。部署到子路径时，构建前设置 `DOCS_BASE`，例如 `/selfme-website/`，并让服务器在同一路径提供构建结果。

建立独立网站时，检查域名、品牌、页面元数据、站点地图、`robots.txt`、隐私说明和下载指向。

## 许可与品牌

原创代码采用 [MIT 许可证](./LICENSE)。请查看[品牌使用规则](./TRADEMARK.md)、[第三方声明](./THIRD_PARTY.md)和[网站隐私说明](./PRIVACY.md)。

## English

[Website](https://selfme.ai/en/) · [Desktop app](https://github.com/Q1D40/selfme) · [Contribute](./CONTRIBUTING.md#english) · [Security](./SECURITY.md#english) · [Changelog](./CHANGELOG.md)

This repository maintains the SelfMe homepages, product tour, download links and [documentation](https://selfme.ai/en/docs/) in English and Simplified Chinese. The [desktop repository](https://github.com/Q1D40/selfme) hosts the application code, desktop issues and installers.

### Preview and test

Use Node.js 26, npm and Python 3 in the repository root. The build produces both editions, the search index, sitemap and notices, then checks internal links.

```sh
npm ci --ignore-scripts
npm test
npm run build
npm run preview
```

Visit the [English](http://127.0.0.1:4173/en/) or [Chinese](http://127.0.0.1:4173/) homepage. Rebuild and refresh after editing. To choose a different port, run `npm run preview -- --port 8080`.

### Where to make changes

| Area | Files |
| --- | --- |
| Homepages, product demo and workbench stages | [English](./en/index.html) · [Chinese](./index.html) |
| Navigation, image viewer and downloads | [Styles](./styles/main.css) · [Interactions](./scripts/main.js) · [Download UI](./scripts/downloads.js) |
| Video player and captions | [Styles](./styles/player.css) · [Playback controls](./scripts/player.js) · [English captions](./assets/landing/tour-en.vtt) · [Chinese captions](./assets/landing/tour-zh.vtt) |
| Desktop captures, narrow layouts, recordings and link previews | [Assets](./assets/landing/) · [Attribution](./THIRD_PARTY.md) |
| Installers | [Release data](./scripts/release.js) · [Selection rules](./scripts/release-model.js) · [Tests](./tests/release.test.cjs) |
| User documentation | [English](./docs/pages/en/docs/) · [Chinese](./docs/pages/docs/) · [Images](./docs/pages/public/guide-images/) · [Navigation](./docs/.vitepress/navigation.mjs) · [Theme](./docs/.vitepress/theme/) |

### Preview the documentation

For live updates while writing, run `npm run docs:dev -- --host 127.0.0.1` and append `/en/docs/` or `/docs/` to the address it prints. Use the full preview above to check navigation between the homepage, download section and docs.

Both editions share section identifiers and use their own screenshots and recordings. The tour uses a dedicated demo project. The homepage, handbook and app README have separate copy, examples and artwork. See the [contributing guide](./CONTRIBUTING.md#english) for review steps.

### Downloads and deployment

Before the first stable release, the homepage links to quick start and installation instructions. After release, the main button and the header offer a matching installer or let visitors choose a chip. The footer lists all four builds. Visitors read static download data.

1. **Prepare a release.** For tags with `updateKey`, follow the [desktop release procedure](https://github.com/Q1D40/selfme/blob/main/CONTRIBUTING.md#english) and use `signed-notes.md` unchanged as the release body. The site validates its signature. The site reads minimum OS requirements from `release.json` at the app's release tag. Document tested environments separately in the release notes. Build the installers and run `npm run release:preflight`. Attach all four installers and the original `SHA256SUMS` to the [stable release](https://github.com/Q1D40/selfme/releases) tagged `vX.Y.Z` matching the app version. The homepage download list and the desktop client's `release-state.json` come from the same verification step. After deployment, check `version`, `update.tag_name`, bilingual release notes, the four installers and their checksum file. Leave generated data untouched.
2. **Enable Pages.** In the official website repository, select GitHub Actions as the Pages source, check that `selfme.ai` points to this site and set the repository variable `SELFME_PAGES=true`. Run [Publish website](./.github/workflows/pages.yml) manually with `initialize` only for the first migration when the live site has no `release-state.json`. The site can go live before the first installer.
3. **Sync or retry.** The workflow runs on pushes to `main` and at minutes 17 and 47 of each hour. Run it manually on the latest `main` for immediate updates or retries. Schedules may be delayed. After long periods of inactivity, [check that scheduled runs are still enabled](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule). Unchanged sites skip deployment. Downgrades, mismatched tags, changed assets under the same version and validation failures stop deployment. Check the logs and retry after resolving the cause. Publish a new version to correct released files.
4. **Check locally.** `npm run release:sync` prints a preview. Append `-- --index <path-to-release-index.json>` to cross-check URLs, byte counts and SHA-256 digests against a local build. Use `--write` only for local previews. Keep generated download data out of commits. Automatic deployments write only to the build output.

For other hosts, serve all of `docs/.vitepress/dist/`, including hidden files. To host in a subdirectory, set `DOCS_BASE` before building, for example `/selfme-website/`, and serve the result at that path.

For independent deployments, review the domain, branding, metadata, sitemap, `robots.txt`, privacy notice and download destinations.

### License and branding

Original code is available under the [MIT License](./LICENSE). See the [brand policy](./TRADEMARK.md#english), [third-party notices](./THIRD_PARTY.md) and [website privacy notice](./PRIVACY.md#english).
