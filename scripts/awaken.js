// Illustrative playback only. No microphone, capture or model connection.
;(() => {
  'use strict'
  const demo = document.querySelector('.wake-demo')
  if (!demo) return
  const stage = demo.querySelector('.wake-stage')
  const toggle = demo.querySelector('.wake-toggle')
  const label = toggle.querySelector('span')
  const eye = stage.querySelector('.wake-eye svg')
  const caption = stage.querySelector('.wake-eye span')
  const listening = caption.textContent
  const pointer = stage.querySelector('.wake-pointer')
  const values = [...stage.querySelectorAll('.wake-receipt b')]
  const fields = [...stage.querySelectorAll('.wake-report b')]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const duration = 8600
  let frame = 0
  let elapsed = 0
  let last = 0
  let points = []
  let visible = false
  let started = false
  let requested = false

  function measure() {
    const box = stage.getBoundingClientRect()
    const hotspot = pointer.getBoundingClientRect().width
    points = [eye, ...fields].map((element, i) => {
      const r = element.getBoundingClientRect()
      return [r.left - box.left + r.width * (i ? .72 : .5) - hotspot * 4 / 22,
        r.top - box.top + r.height / 2 - hotspot * 4 / 22]
    })
  }

  function toggleLabel(mode) {
    toggle.dataset.mode = mode
    label.textContent = toggle.dataset[mode]
  }

  function paint(t) {
    const done = t >= duration
    const saying = done || t < 380 ? listening : caption.dataset.busy
    if (caption.textContent !== saying) caption.textContent = saying
    values.forEach((n, i) => n.classList.toggle('active', t >= 850 + i * 850 && t < 3000))
    fields.forEach((n, i) => {
      const at = 3830 + i * 1910
      n.classList.toggle('active', t >= at && t < at + 1500)
      n.classList.toggle('empty', t < at + 500)
    })
    const fly = t >= 2900 && t < 8070 && !reduced.matches
    pointer.style.visibility = fly ? 'visible' : 'hidden'
    if (!fly) return
    const leg = t < 5010 ? 0 : t < 7110 ? 1 : 2
    const a = points[leg]
    const b = points[(leg + 1) % 3]
    const progress = Math.max(0, Math.min(1, (t - [2900, 5010, 7110][leg]) / [930, 730, 960][leg]))
    const ease = progress * progress * (3 - 2 * progress)
    const arc = Math.sin(Math.PI * ease) * [22, -7, -25][leg]
    pointer.style.left = a[0] + (b[0] - a[0]) * ease + arc + 'px'
    pointer.style.top = a[1] + (b[1] - a[1]) * ease + 'px'
    const scale = Math.min(1, (t - 2900) / 260, (8070 - t) / 260)
    const press = [3830, 5740].some(at => t >= at && t < at + 120)
    pointer.style.transform = 'scale(' + (press ? .85 : scale) + ')'
  }

  function tick(now) {
    elapsed = Math.min(duration, elapsed + (last ? now - last : 0))
    last = now
    paint(elapsed)
    if (elapsed < duration) frame = requestAnimationFrame(tick)
    else {
      frame = 0
      requested = false
      toggleLabel('replay')
    }
  }

  function sync() {
    cancelAnimationFrame(frame)
    frame = last = 0
    if (requested && visible && !document.hidden) {
      toggleLabel('pause')
      frame = requestAnimationFrame(tick)
    } else toggleLabel(elapsed >= duration ? 'replay' : elapsed ? 'resume' : 'start')
  }
  function reset() {
    started = requested = false
    elapsed = reduced.matches ? duration : 0
    paint(elapsed)
    sync()
  }
  toggle.addEventListener('click', () => {
    started = true
    if (elapsed >= duration) elapsed = 0
    requested = !requested
    sync()
  })
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', reset)
  new ResizeObserver(() => {
    pointer.style.transform = ''
    measure()
    paint(elapsed)
  }).observe(stage)
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .45
    if (visible && !started && !reduced.matches) started = requested = true
    sync()
  }, { threshold: [0, .45] }).observe(stage)
  measure()
  reset()
  toggle.hidden = false
})()
