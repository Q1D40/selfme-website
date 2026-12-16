import { createContentLoader } from 'vitepress'

// Index only public headings. Markdown remains the single source for links and labels.
export default createContentLoader(['docs/*.md', 'en/docs/*.md'], {
  includeSrc: true,
  transform(pages) {
    return Object.fromEntries(pages.map(({ url, src }) => {
      const headings = [...src.matchAll(/^##+ (.+) \{#([a-z0-9-]+)\}$/gm)]
      return [url.replace(/\.html$/, ''), headings.map(([, title, id]) => [title.replaceAll('`', ''), id])]
    }))
  }
})
