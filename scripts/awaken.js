// A silent, local recording. The result image also works without JavaScript.
;(() => {
  'use strict'
  const demo = document.querySelector('.wake-demo')
  if (!demo) return
  const stage = demo.querySelector('.wake-stage')
  const video = stage.querySelector('video')
  const toggle = demo.querySelector('.wake-toggle')
  const label = toggle.querySelector('span')
  const expand = demo.querySelector('.wake-expand')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const narrow = matchMedia(video.querySelector('source').media)
  const canExpand = document.fullscreenEnabled && video.requestFullscreen
  let small = narrow.matches
  let visible = false
  let wanted = !reduced.matches && !navigator.connection?.saveData
  let failed = false

  function update() {
    const mode = video.ended ? 'replay' : !video.paused ? 'pause' : video.currentTime ? 'resume' : 'start'
    toggle.dataset.mode = mode
    label.textContent = toggle.dataset[mode]
  }

  function sync() {
    if (failed) return
    if (!wanted || document.hidden || !(visible || video.controls)) {
      video.pause()
    } else if (video.paused && !video.ended) {
      video.play().catch((error) => {
        // A browser may require a gesture. Keep the still and the play button.
        if (error.name !== 'AbortError') wanted = false
        update()
      })
    }
    update()
  }

  function play() {
    if (video.ended) video.currentTime = 0
    // A manual play request also works when only the controls are in view.
    visible = true
    wanted = true
    sync()
  }

  function fallback() {
    failed = true
    stage.classList.remove('show-video')
    toggle.hidden = expand.hidden = true
  }

  video.addEventListener('error', fallback)
  video.querySelector('source:last-of-type').addEventListener('error', fallback)
  video.addEventListener('playing', () => {
    stage.classList.add('show-video')
    wanted = true
    update()
  })
  video.addEventListener('pause', () => {
    if (video.controls && !document.hidden) wanted = false
    update()
  })
  video.addEventListener('ended', () => {
    wanted = false
    update()
  })
  toggle.addEventListener('click', () => {
    if (video.paused || video.ended) play()
    else {
      wanted = false
      sync()
    }
  })

  // The mobile cut comes from a narrower notebook, with the same timeline.
  function fit() {
    if (small === narrow.matches || video.controls || failed) return
    small = narrow.matches
    const time = video.currentTime
    const resume = time && !video.ended && stage.classList.contains('show-video')
    stage.classList.remove('show-video')
    video.load()
    if (resume) {
      video.currentTime = time
      video.addEventListener('seeked', () => stage.classList.add('show-video'), { once: true })
    }
    sync()
  }
  narrow.addEventListener('change', fit)
  function exitFullscreen() {
    video.controls = false
    fit()
    sync()
  }
  expand.addEventListener('click', async () => {
    video.controls = true
    play()
    try {
      if (canExpand) await video.requestFullscreen()
      else video.webkitEnterFullscreen()
    } catch {
      exitFullscreen()
    }
  })
  video.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement !== video) exitFullscreen()
  })
  video.addEventListener('webkitendfullscreen', exitFullscreen)

  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', () => {
    if (reduced.matches && !video.controls) {
      wanted = false
      sync()
      stage.classList.remove('show-video')
      video.load()
      update()
    }
  })
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      // Start once there is enough to see. Avoid toggling on small scrolls.
      visible = entry.isIntersecting && (visible || entry.intersectionRatio >= .45)
      sync()
    }, { threshold: [0, .45] }).observe(stage)
  } else {
    visible = true
    wanted = false
  }
  update()
  toggle.hidden = false
  expand.hidden = !(canExpand || video.webkitEnterFullscreen)
})()
