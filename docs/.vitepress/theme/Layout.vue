<script setup>
import DefaultTheme from 'vitepress/theme-without-fonts'
import { useData, withBase } from 'vitepress'
import { computed, onMounted, watch } from 'vue'
import { chapters } from '../navigation.mjs'
const { lang, page, isDark } = useData()
const section = computed(() => {
  const slug = page.value.relativePath.split('/').pop().replace(/\.md$/, '')
  return chapters.find(c => c.slice(2).some(([s]) => s === slug))?.[lang.value === 'en' ? 1 : 0]
})
const alternatePage = computed(() => {
  const article = page.value.relativePath.replace(/^en\//, '').replace(/index\.md$/, '').replace(/\.md$/, '.html')
  return withBase((lang.value === 'en' ? '/' : '/en/') + article)
})

// The static shell renders in light mode. Hydration leaves the first
// switch state and the theme's fixed sidebar labels in the server markup.
function syncAccessibleLabels() {
  const en = lang.value === 'en'
  for (const button of document.querySelectorAll('.VPSwitchAppearance')) {
    button.setAttribute('aria-checked', String(isDark.value))
  }
  const sidebar = document.getElementById('sidebar-aria-label')
  if (sidebar) sidebar.textContent = en ? 'Documentation chapters' : '文档章节'
  if (!en) {
    for (const link of document.querySelectorAll('main .header-anchor')) {
      const title = link.parentElement.textContent.replaceAll('\u200b', '').trim()
      link.setAttribute('aria-label', '链接到「' + title + '」')
    }
  }
  for (const button of document.querySelectorAll('#VPSidebarNav button[aria-expanded]')) {
    const heading = button.parentElement.querySelector('h2')?.textContent
    if (heading) button.setAttribute('aria-label', en ? 'Toggle ' + heading : '展开或收起' + heading)
  }
}
onMounted(syncAccessibleLabels)
watch([page, isDark], syncAccessibleLabels, { flush: 'post' })
</script>
<template>
  <DefaultTheme.Layout>
    <template #not-found>
      <main class="guide-missing vp-doc">
        <h1>404</h1>
        <p lang="zh-Hans">找不到这篇文章。<a :href="withBase('/docs/')">查看中文文档</a></p>
        <p lang="en">Page not found. <a :href="withBase('/en/docs/')">Read the English guide</a></p>
      </main>
    </template>
    <template #doc-before>
      <div class="guide-section">
        <span>{{ section }}</span><span>SelfMe 0.1.0</span>
        <a class="guide-static-lang" :href="alternatePage" :lang="lang === 'en' ? 'zh-Hans' : 'en'">
          {{ lang === 'en' ? '简体中文' : 'English' }}
        </a>
      </div>
    </template>
  </DefaultTheme.Layout>
</template>
