<script setup>
import { computed, nextTick, ref } from 'vue'
import { useData, withBase } from 'vitepress'
const { lang, isDark, page } = useData()
const props = defineProps({
  image: String, alt: String, width: String, height: String, eager: Boolean,
  points: { type: Array, default: () => [] },
})
const en = computed(() => lang.value === 'en')
const src = computed(() => withBase('/guide-images/' + props.image
  + (en.value ? '-en' : '-zh') + (isDark.value ? '-dark' : '-light') + '.webp'))
const dialog = ref(null)
const expanded = ref(false)
const zoom = ref(false)

function relativePosition(event) {
  if (!event.detail) return [.5, .5]
  const box = event.currentTarget.getBoundingClientRect()
  return [(event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height]
}

function centerOn([x, y]) {
  const pane = dialog.value
  if (!pane) return
  pane.scrollLeft = x * pane.scrollWidth - pane.clientWidth / 2
  pane.scrollTop = y * pane.scrollHeight - pane.clientHeight / 2
}

async function enlarge(event) {
  const target = relativePosition(event)
  expanded.value = true
  // On narrow screens a fit-to-window view barely enlarges desktop captures.
  zoom.value = window.matchMedia('(max-width: 36rem)').matches && Number(props.width) / 2 > window.innerWidth
  await nextTick()
  dialog.value?.showModal()
  if (zoom.value) centerOn(target)
}

async function toggleSize(event) {
  const target = relativePosition(event)
  zoom.value = !zoom.value
  await nextTick()
  if (zoom.value) centerOn(target)
}
</script>
<template>
  <figure class="guide-shot" :class="{ 'guide-map': points.length }"
    :style="{ '--capture-width': Math.round(Number(width) / 2) + 'px' }">
    <button type="button" class="thumb" aria-haspopup="dialog" :aria-label="(en ? 'Enlarge image. ' : '放大图片。') + alt" @click="enlarge">
      <img :key="page.relativePath + src" :src="src" :alt="alt" :width="width" :height="height"
        :loading="eager ? 'eager' : 'lazy'" decoding="async" />
      <span v-for="([x, y], i) in points" :key="i" class="shot-point" aria-hidden="true"
        :style="{ left: x + '%', top: y + '%' }">{{ i + 1 }}</span>
      <svg class="zoom-cue" width="25" height="25" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
        <circle cx="10" cy="10" r="6.75"/><path d="M15 15l5 5M7 10h6m-3-3v6"/>
      </svg>
    </button>
    <figcaption>{{ alt }}</figcaption>
    <dialog v-if="expanded" ref="dialog" :aria-label="alt" @click.self="dialog.close()" @close="expanded=false">
      <button type="button" class="dismiss" :aria-label="en ? 'Close' : '关闭'" @click="dialog.close()">×</button>
      <button type="button" class="full" :class="{ zoom }" :aria-pressed="zoom" :aria-label="en ? 'Zoom in' : '放大查看'" @click="toggleSize">
        <img :src="src" :alt="alt" :width="width" :height="height" />
        <span v-for="([x, y], i) in points" :key="i" class="shot-point" aria-hidden="true"
          :style="{ left: x + '%', top: y + '%' }">{{ i + 1 }}</span>
      </button>
    </dialog>
  </figure>
</template>
