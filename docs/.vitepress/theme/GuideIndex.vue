<script setup>
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { chapters } from '../navigation.mjs'
import { data } from './sections.data.mjs'

const { lang } = useData()
const english = computed(() => lang.value === 'en')
const filter = ref('')
const terms = computed(() => filter.value.toLowerCase().trim().split(/\s+/).filter(Boolean))
const groups = computed(() => {
  const i = english.value ? 1 : 0
  const prefix = english.value ? '/en/docs/' : '/docs/'
  return chapters.map(group => {
    const name = group[i]
    const pages = []
    for (const article of group.slice(2)) {
      const [slug] = article
      if (slug === 'index') continue
      const title = article[i + 1]
      const sections = data[prefix + slug].filter(([label]) => {
        const target = [name, title, label].join(' ').toLowerCase()
        return terms.value.every(term => target.includes(term))
      })
      if (sections.length) pages.push({ title, href: withBase(prefix + slug + '.html'), sections })
    }
    return { name, pages }
  }).filter(group => group.pages.length)
})
const count = computed(() => groups.value.reduce((n, g) => n + g.pages.length, 0))
</script>

<template>
  <nav class="guide-index" :aria-label="english ? 'Browse by feature' : '按功能查找'">
    <div class="section-filter">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5" stroke-linecap="round"/>
      </svg>
      <input v-model="filter" type="search" :aria-label="english ? 'Filter sections' : '筛选功能与操作'"
        :placeholder="english ? 'Permissions, preview, model…' : '权限、预览、模型等'" @keydown.esc="filter = ''" />
      <span role="status">{{ english ? count + (count === 1 ? ' article' : ' articles') : count + ' 篇' }}</span>
    </div>
    <p v-if="!count">{{ english ? 'No matching sections. Try a shorter term or use full-text search.' : '没有匹配的小节。试试更短的词，或在顶部搜索全文。' }}</p>
    <details v-for="group in groups" :key="group.name" :open="terms.length > 0">
      <summary>{{ group.name }}<span>{{ group.pages.length }}</span></summary>
      <section v-for="item in group.pages" :key="item.href">
        <a :href="item.href">{{ item.title }}</a>
        <ul>
          <li v-for="[title, hash] in item.sections" :key="hash"><a :href="item.href + '#' + hash">{{ title }}</a></li>
        </ul>
      </section>
    </details>
  </nav>
</template>

<style scoped>
.section-filter { display:flex; align-items:center; gap:.65rem; padding:.6rem .85rem; border:1px solid var(--vp-c-divider); border-radius:10px; margin:1rem 0; color:var(--vp-c-text-2); }
.section-filter:focus-within { border-color:var(--vp-c-brand-1); }
.section-filter input { flex:1; min-width:0; color:var(--vp-c-text-1); font:inherit; }
.section-filter span, summary span { font-size:.82rem; font-weight:400; color:var(--vp-c-text-2); margin-left:auto; }
details { border-bottom:1px solid var(--vp-c-divider); }
summary { display:flex; gap:.75rem; align-items:center; cursor:pointer; font-weight:600; padding-block:.92rem; list-style:none; }
summary::-webkit-details-marker { display:none; }
summary::before { content:''; width:.42rem; height:.42rem; border-right:1.5px solid; border-bottom:1.5px solid; transform:rotate(-45deg); color:var(--vp-c-brand-1); }
details[open] summary::before { transform:rotate(45deg); }
summary:hover { color:var(--vp-c-brand-1); }
section { padding:.65rem 1.2rem 1.2rem; }
section a { text-decoration:none; font-weight:600; font-size:.94rem; }
section a:hover { text-decoration:underline; }
section ul { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); list-style:none; margin:.45rem 0 0; padding:0; gap:.3rem 1.2rem; }
section li, section li + li { margin:0; line-height:1.6; }
li a { display:block; color:var(--vp-c-text-2); font-weight:400; font-size:.9rem; }
li a:hover { color:var(--vp-c-brand-1); }
@media (max-width:38rem) { section ul { grid-template-columns:1fr; gap:.55rem; } }
@media (scripting:none) { .section-filter { display:none; } }
</style>
