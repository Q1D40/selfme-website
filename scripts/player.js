;(() => {
  'use strict'
  const dialog = document.querySelector('.cinema')
  if (!dialog?.showModal) return
  const watch = document.querySelector('.watch')
  const find = (selector) => dialog.querySelector(selector)
  const stage = find('.film-stage')
  const video = find('video')
  const fallback = find('.film-fallback')
  const controls = find('.film-controls')
  const captions = find('.film-caption')
  const play = find('.film-toggle')
  const mute = find('.film-mute')
  const seek = find('.film-seek')
  const tip = find('.film-time-tip')
  const elapsed = find('.elapsed')
  const duration = find('.duration')
  const volume = find('.film-volume')
  const subtitles = find('.film-subtitles')
  const fullscreen = find('.film-fullscreen')
  const source = find('track[default]')
  const track = source.track
  const forcedColors = matchMedia('(forced-colors: active)')
  const supportsPlayer =
    CSS.supports('selector(video:not(:fullscreen)::cue)') && track && getComputedStyle(stage).display === 'flex'
  const fullPage = () => document.fullscreenElement === stage
  let firstOpen = true
  let lastVolume = 1
  let resumeSeek = false
  let frame

  function setButton(button, icon, label) {
    const use = button.querySelector('use')
    use.setAttribute('href', use.getAttribute('href').replace(/#.+$/, '#' + icon))
    button.setAttribute('aria-label', label)
    button.title = label
  }
  const playLabel = play.getAttribute('aria-label')
  const muteLabel = mute.getAttribute('aria-label')
  const fullLabel = fullscreen.getAttribute('aria-label')

  // The page language selects the only track. The native player shares its on/off state.
  function syncCue() {
    const cue = track.activeCues?.[0]
    captions.hidden = controls.hidden || track.mode !== 'showing'
    // Chinese cues can wrap at their authored break without adding a space on wide screens.
    if (cue && track.language === 'zh-Hans') {
      captions.replaceChildren(
        ...cue.text.split('\n').map((line) => {
          const part = document.createElement('span')
          part.textContent = line
          return part
        })
      )
    } else captions.textContent = cue?.text || ''
    video.classList.toggle('with-caption', !captions.hidden && !!cue)
  }
  function syncCaptions() {
    const enabled = track.mode === 'showing'
    subtitles.setAttribute('aria-pressed', String(enabled))
    subtitles.title = enabled ? subtitles.dataset.hide : subtitles.dataset.show
    syncCue()
  }
  function toggleCaptions() {
    if (subtitles.hidden) return
    track.mode = track.mode === 'showing' ? 'disabled' : 'showing'
    syncCaptions()
  }
  function captionsUnavailable() {
    subtitles.hidden = true
    track.mode = 'disabled'
    syncCaptions()
  }
  subtitles.addEventListener('click', toggleCaptions)
  track.addEventListener('cuechange', syncCue)
  video.textTracks.addEventListener('change', syncCaptions)
  source.addEventListener('error', captionsUnavailable)
  if (source.readyState === HTMLTrackElement.ERROR) captionsUnavailable()

  function syncPlayer() {
    const systemPlayer =
      document.fullscreenElement === video ||
      document.pictureInPictureElement === video ||
      video.webkitDisplayingFullscreen ||
      (video.webkitPresentationMode && video.webkitPresentationMode !== 'inline')
    const custom = supportsPlayer && !forcedColors.matches && !systemPlayer && fallback.hidden && dialog.open
    controls.hidden = !custom
    video.controls = !custom
    fullscreen.hidden = !document.fullscreenEnabled && !video.webkitEnterFullscreen
    setButton(fullscreen, fullPage() ? 'collapse' : 'expand', fullPage() ? fullscreen.dataset.exit : fullLabel)
    syncCaptions()
  }
  forcedColors.addEventListener('change', syncPlayer)
  document.addEventListener('fullscreenchange', syncPlayer)
  for (const name of [
    'webkitpresentationmodechanged',
    'webkitbeginfullscreen',
    'webkitendfullscreen',
    'enterpictureinpicture',
    'leavepictureinpicture'
  ]) {
    video.addEventListener(name, syncPlayer)
  }
  async function toggleScreen() {
    try {
      if (fullPage()) await document.exitFullscreen()
      else if (document.fullscreenEnabled) await stage.requestFullscreen()
      else video.webkitEnterFullscreen()
    } catch {
      // A host may disallow fullscreen even if its browser normally supports it.
      fullscreen.hidden = true
    }
  }
  fullscreen.addEventListener('click', toggleScreen)

  const time = (n) => Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0')
  function paintRange(slider) {
    slider.style.setProperty('--fill', (slider.valueAsNumber / slider.max) * 100 + '%')
  }
  function syncPosition() {
    const now = video.currentTime
    const clock = time(Math.min(now, Number(seek.max)))
    if (clock !== elapsed.textContent) elapsed.textContent = clock
    if (Math.abs(seek.valueAsNumber - now) >= 0.05 || video.paused) {
      seek.value = now
      paintRange(seek)
      seek.setAttribute('aria-valuetext', clock + ' / ' + duration.textContent)
    }
  }
  function follow() {
    syncPosition()
    if (dialog.open && !video.paused && !video.ended && !controls.hidden) frame = requestAnimationFrame(follow)
  }
  function syncPlayback() {
    const action = video.ended ? 'replay' : video.paused && !resumeSeek ? 'play' : 'pause'
    setButton(play, 'media-' + action, action === 'play' ? playLabel : play.dataset[action])
    stage.classList.toggle('playing', action === 'pause')
    cancelAnimationFrame(frame)
    follow()
  }
  video.addEventListener('waiting', () => {
    if (dialog.open && !video.paused && !controls.hidden) stage.classList.add('buffering')
  })
  for (const name of ['playing', 'pause', 'error', 'ended']) {
    video.addEventListener(name, () => stage.classList.remove('buffering'))
  }
  for (const name of ['play', 'pause', 'ended']) video.addEventListener(name, syncPlayback)
  video.addEventListener('timeupdate', syncPosition)
  video.addEventListener('loadedmetadata', () => {
    if (Number.isFinite(video.duration)) {
      seek.max = video.duration.toFixed(1)
      duration.textContent = time(Number(seek.max))
    }
    seek.disabled = false
    syncPosition()
  })
  seek.addEventListener('input', () => {
    video.currentTime = seek.valueAsNumber
    paintRange(seek)
  })
  // A frame stays still under the thumb. Releasing a paused seek must not start playback.
  seek.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !event.isPrimary || video.paused || seek.disabled) return
    resumeSeek = true
    video.pause()
  })
  function finishSeek(event) {
    if (!resumeSeek || !event.isPrimary) return
    resumeSeek = false
    if (dialog.open && !document.hidden && !video.ended && video.currentTime < video.duration) start()
    else syncPlayback()
  }
  window.addEventListener('pointerup', finishSeek)
  window.addEventListener('pointercancel', finishSeek)
  seek.addEventListener('pointermove', (event) => {
    if (seek.disabled || event.pointerType === 'touch') return
    const rect = seek.getBoundingClientRect()
    const fraction = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
    tip.textContent = time(fraction * seek.max)
    tip.style.left = fraction * 100 + '%'
    tip.hidden = false
  })
  seek.addEventListener('pointerleave', () => {
    tip.hidden = true
  })

  function syncVolume() {
    const silent = video.muted || !video.volume
    if (video.volume) lastVolume = video.volume
    volume.value = silent ? 0 : Math.round(video.volume * 100)
    volume.setAttribute('aria-valuetext', volume.value + '%')
    paintRange(volume)
    setButton(mute, silent ? 'mute' : 'sound', silent ? mute.dataset.unmute : muteLabel)
  }
  function toggleMute() {
    if (!video.volume) {
      video.volume = lastVolume
      video.muted = false
    } else video.muted = !video.muted
  }
  video.addEventListener('volumechange', syncVolume)
  mute.addEventListener('click', toggleMute)
  volume.addEventListener('input', () => {
    video.volume = volume.valueAsNumber / 100
    video.muted = false
  })

  const still = fallback.querySelector('a')
  const preview = still.querySelector('img')
  preview.addEventListener('error', () => {
    still.hidden = true
  })
  function showStill() {
    if (!dialog.open || !fallback.hidden) return
    if (fullPage()) document.exitFullscreen().catch(() => {})
    stage.classList.remove('buffering')
    video.hidden = true
    still.hidden = false
    preview.src = still.href
    fallback.hidden = false
    syncPlayer()
  }
  video.querySelector('source:last-of-type').addEventListener('error', showStill)
  video.addEventListener('error', showStill)
  function start() {
    video.play().catch((error) => {
      if (error.name !== 'AbortError' && error.name !== 'NotAllowedError') showStill()
    })
  }
  function togglePlay() {
    if (video.paused || video.ended) start()
    else video.pause()
  }
  play.addEventListener('click', togglePlay)
  video.addEventListener('click', () => {
    if (!controls.hidden) togglePlay()
  })

  dialog.addEventListener('keydown', (event) => {
    if (controls.hidden || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return
    const key = event.key.toLowerCase()
    if (key === ' ' && event.target.closest('button')) return
    if (key === ' ' || key === 'k') togglePlay()
    else if (key === 'm') toggleMute()
    else if (key === 'f' && !fullscreen.hidden) toggleScreen()
    else if (key === 'c') toggleCaptions()
    else if ((key === 'arrowleft' || key === 'arrowright') && event.target !== volume && !seek.disabled) {
      video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + (key === 'arrowleft' ? -5 : 5)))
    } else return
    event.preventDefault()
  })

  watch.setAttribute('aria-haspopup', 'dialog')
  function playTour() {
    if (!fallback.hidden) {
      fallback.hidden = true
      video.hidden = false
      video.load()
    }
    if (firstOpen) {
      if (!subtitles.hidden) track.mode = 'showing'
      firstOpen = false
    }
    seek.disabled = !video.readyState
    syncPlayer()
    syncVolume()
    syncPlayback()
    start()
  }
  find('.film-retry').addEventListener('click', playTour)
  watch.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    if (![...video.querySelectorAll('source')].some((s) => video.canPlayType(s.type))) return
    event.preventDefault()
    dialog.showModal()
    playTour()
  })
  dialog.addEventListener('close', () => {
    resumeSeek = false
    if (fullPage()) document.exitFullscreen().catch(() => {})
    video.pause()
    video.currentTime = 0
    tip.hidden = true
    syncPlayer()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      resumeSeek = false
      video.pause()
      syncPlayback()
    }
  })
})()
