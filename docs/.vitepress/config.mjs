import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { defineConfig } from 'vitepress'
import { sidebar } from './navigation.mjs'

const base = process.env.DOCS_BASE || '/'
if (!/^\/(?:[a-z0-9_-][a-z0-9._-]*\/)*$/i.test(base)) {
  throw new Error('DOCS_BASE must be / or a directory such as /selfme-website/')
}
const repo = 'https://github.com/Q1D40/selfme'
const websiteRepo = 'https://github.com/Q1D40/selfme-website'

// Repeat column names beside stacked cells on narrow screens, including without JS.
function labelWideTables(md) {
  md.core.ruler.after('inline', 'guide-table-labels', ({ tokens }) => {
    let headers = []
    let column = 0
    for (const [i, token] of tokens.entries()) {
      if (token.type === 'table_open') headers = []
      if (token.type === 'th_open') headers.push(tokens[i + 1].content)
      if (token.type === 'tr_open') column = 0
      if (token.type === 'td_open' && headers.length > 2) {
        token.attrSet('data-column', headers[column++])
      }
    }
  })
}

const translations = {
  button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
  modal: {
    displayDetails: '显示正文', resetButtonTitle: '清空', backButtonTitle: '返回',
    noResultsText: '没有找到相关内容',
    footer: {
      selectText: '打开', selectKeyAriaLabel: '回车',
      navigateText: '选择', navigateUpKeyAriaLabel: '向上', navigateDownKeyAriaLabel: '向下',
      closeText: '关闭', closeKeyAriaLabel: '退出'
    }
  }
}

function edition(en) {
  const link = en ? '/en/docs/' : '/docs/'
  const home = en ? '/en/' : '/'
  const standalone = process.argv.includes('dev')
  return {
    label: en ? 'English' : '简体中文',
    title: en ? 'SelfMe Docs' : 'SelfMe 文档',
    lang: en ? 'en' : 'zh-Hans',
    link,
    description: en ? 'Connect an AI tool, start a task and pick up a project across conversations.' : '了解如何接入 AI 工具、交代任务、使用成果，以及如何在多次对话中接续项目。',
    themeConfig: {
      siteTitle: 'SelfMe',
      // The marketing pages are plain HTML outside the VitePress router.
      logoLink: standalone ? undefined : { link: base + home.slice(1), target: '_self' },
      nav: [
        { text: en ? 'Download' : '下载', ...(standalone ? { link: repo + '/releases' } : { link: home + '#download', target: '_self' }) },
        { text: 'GitHub', link: repo }
      ],
      sidebar: sidebar(en),
      editLink: {
        pattern: websiteRepo + '/edit/main/docs/pages/:path',
        text: en ? 'Edit on GitHub' : '在 GitHub 上编辑此页'
      },
      outline: { level: [2, 3], label: en ? 'On this page' : '本页内容' },
      ...(en ? { sidebarMenuLabel: 'Chapters', mobileMenuLabel: 'Site menu' } : {
        docFooter: { prev: '上一篇', next: '下一篇' },
        darkModeSwitchLabel: '外观', lightModeSwitchTitle:'切换到浅色', darkModeSwitchTitle:'切换到深色',
        sidebarMenuLabel: '目录', returnToTopLabel: '回到顶部', langMenuLabel: '切换语言',
        navMenuLabel: '主导航', mobileMenuLabel: '导航', extraMenuLabel: '更多', skipToContentLabel: '跳至正文'
      })
    }
  }
}

export default defineConfig({
  base,
  srcDir: 'pages',
  assetsDir: 'guide-assets',
  markdown: { config: labelWideTables },
  locales: { root: edition(false), en: edition(true) },
  head: [
    ['link', { rel: 'icon', href: base + 'guide-images/selfme.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'license', href: base + 'guide-notices.txt' }]
  ],
  transformHead({pageData}) {
    if (pageData.isNotFound) return []
    const path = pageData.relativePath.replace(/^en\//,'').replace(/index\.md$/, '').replace(/\.md$/, '.html')
    const cn = 'https://selfme.ai/' + path, en = 'https://selfme.ai/en/' + path
    return [
      ['link', { rel:'canonical', href:pageData.relativePath.startsWith('en/') ? en : cn }],
      ['link', { rel:'alternate', hreflang:'en', href:en }],
      ['link', { rel:'alternate', hreflang:'zh-Hans', href:cn }]
    ]
  },
  themeConfig: {
    logo: '/guide-images/selfme.svg',
    search: { provider: 'local', options: { locales: { root: { translations } } } }
  },
  vite: {
    build: { license: { fileName: 'guide-dependencies.txt' } },
  },
  async buildEnd({ root, outDir }) {
    const notices = await Promise.all([
      ...['LICENSE', 'TRADEMARK.md', 'THIRD_PARTY.md'].map(file => readFile(join(root, '..', file), 'utf8')),
      readFile(join(outDir, 'guide-dependencies.txt'), 'utf8')
    ])
    await writeFile(join(outDir, 'guide-notices.txt'), notices.join('\n\n'))
  }
})
