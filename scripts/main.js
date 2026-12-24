;(() => {
  'use strict'
  const one = (selector) => document.querySelector(selector)
  const all = (selector) => [...document.querySelectorAll(selector)]
  const languages = one('.language')
  const languageToggle = languages.querySelector('summary')
  const language = languages.querySelector('a:not([aria-current])')
  const alternate = new URL(language.href)
  const current = new URL(location.href)
  const header = one('.topbar')
  const mobile = matchMedia('(max-width: 900px)')
  const compact = one('.acquire.compact')
  const firstAction = one('.lead .acquire')
  const lastAction = one('#get')
  function syncHeader() {
    const edge = header.offsetHeight
    const pastIntro = firstAction.getBoundingClientRect().bottom < edge
    const closing = lastAction.getBoundingClientRect()
    const closingVisible = closing.top < innerHeight && closing.bottom > edge
    header.classList.toggle('pinned', scrollY > 14)
    compact.hidden = !pastIntro || closingVisible
  }
  function syncLanguage() {
    alternate.hash = location.hash
    language.href = alternate.href
  }
  // Keep the section a visitor is interacting with, even if it sits near the fold.
  let lastControl
  one('main').addEventListener('click', (event) => {
    lastControl = event.target.closest('button, summary, .capture, .watch')
  })
  function updateDestination() {
    const sections = all('#demo, #tools, #features, #review, #methods, #awaken, #extensions, #open-source, #get')
    const rect = lastControl?.getBoundingClientRect()
    const focused =
      rect && rect.top >= header.offsetHeight && rect.bottom <= innerHeight && lastControl.closest('section[id]')
    const visible = sections.filter((section) => section.getBoundingClientRect().top < innerHeight * 0.5)
    const active = scrollY > 80 && (focused || visible.at(-1))
    alternate.hash = active ? active.id : ''
    language.href = alternate.href
  }
  function closeLanguages() {
    languages.open = false
    languageToggle.focus({ preventScroll: true })
  }
  languages.addEventListener('toggle', () => {
    if (languages.open) updateDestination()
  })
  language.addEventListener('click', () => {
    updateDestination()
    languages.open = false
  })
  languages.querySelector('a[aria-current]').addEventListener('click', (event) => {
    event.preventDefault()
    closeLanguages()
  })
  languages.addEventListener('keydown', (event) => {
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return
    event.preventDefault()
    languages.open = true
    const options = all('.language a')
    const index = options.indexOf(event.target)
    const down = event.key === 'ArrowDown'
    const next = index < 0 ? (down ? 0 : options.length - 1) : (index + (down ? 1 : -1) + options.length) % options.length
    options[next].focus({ preventScroll: true })
  })
  document.addEventListener('keydown', (event) => {
    if (languages.open && event.key === 'Escape') closeLanguages()
  })
  function dismissLanguageList(event) {
    if (languages.open && !languages.contains(event.target)) languages.open = false
  }
  document.addEventListener('pointerdown', dismissLanguageList)
  document.addEventListener('focusin', dismissLanguageList)
  window.addEventListener('resize', syncHeader)
  window.addEventListener('pageshow', syncHeader)
  window.addEventListener('scroll', syncHeader, { passive: true })
  window.addEventListener('hashchange', syncLanguage)
  syncHeader()
  syncLanguage()
  // A chapter stays open so that the illustration and its explanation always match.
  const choices = all('.choice')
  function explain(active) {
    choices.forEach((choice) => {
      const open = choice === active
      choice.querySelector('button').disabled = false
      choice.querySelector('button').setAttribute('aria-expanded', String(open))
      choice.querySelector('button').setAttribute('aria-disabled', String(open))
      choice.querySelector('.explanation').hidden = !open
    })
    alternate.searchParams.set('detail', active.dataset.detail)
    if (active === choices[0]) alternate.searchParams.delete('detail')
    syncLanguage()
  }
  choices.forEach((choice) =>
    choice.querySelector('button').addEventListener('click', () => {
      if (choice.querySelector('button').getAttribute('aria-disabled') === 'true') return
      explain(choice)
      if (mobile.matches) revealDetails(choice)
    })
  )
  explain(choices.find((c) => c.dataset.detail === current.searchParams.get('detail')) || choices[0])
  one('.chapter').classList.add('ready')

  // Keep each set of choices independent. With scripts off all panels are visible.
  function panels(selector, key) {
    const toolbar = one(selector)
    const buttons = Array.from(toolbar.querySelectorAll('button'))
    function select(active) {
      for (const item of buttons) {
        const chosen = active === item
        item.setAttribute('aria-pressed', String(chosen))
        document.getElementById(item.getAttribute('aria-controls')).hidden = !chosen
      }
      if (active === buttons[0]) alternate.searchParams.delete(key)
      else alternate.searchParams.set(key, active.getAttribute('aria-controls'))
      syncLanguage()
    }
    for (const [index, button] of buttons.entries()) {
      button.addEventListener('click', () => {
        button.focus({ preventScroll: true })
        select(button)
      })
      button.addEventListener('keydown', (event) => {
        const keys = {
          ArrowLeft: (index + buttons.length - 1) % buttons.length,
          ArrowRight: (index + 1) % buttons.length,
          Home: 0,
          End: buttons.length - 1
        }
        if (!Object.hasOwn(keys, event.key)) return
        event.preventDefault()
        const next = buttons[keys[event.key]]
        select(next)
        next.focus()
      })
    }
    select(buttons.find((button) => button.getAttribute('aria-controls') === current.searchParams.get(key)) || buttons[0])
    toolbar.parentElement.classList.add('ready')
    toolbar.hidden = false
  }
  panels('.flow-tools', 'flow')
  panels('.compare-tools', 'check')

  // Closing a longer panel above the selection can put its heading behind the sticky bar.
  function revealDetails(panel) {
    const box = panel.getBoundingClientRect()
    if (box.top < header.offsetHeight + 8) panel.scrollIntoView({ block: 'start' })
    else if (box.bottom > innerHeight) panel.scrollIntoView({ block: 'nearest' })
  }
  for (const step of all('.flow details')) {
    step.querySelector('summary').addEventListener('click', () => {
      requestAnimationFrame(() => {
        if (step.open) revealDetails(step)
      })
    })
  }

  const viewer = one('.viewer')
  const pan = one('.pan')
  const image = pan.querySelector('img')
  const cinema = one('.cinema')
  const modified = (event) => event.metaKey || event.ctrlKey || event.altKey || event.shiftKey
  if (viewer.showModal) {
    const zoom = viewer.querySelector('.zoom-level')
    let enlarged = false
    let drag = null
    let moved = false
    // Keep the selected detail near the centre when switching scales.
    function sizeImage(large, x = 0.5, y = 0.5) {
      if (!viewer.open || !image.naturalWidth) return
      const fit = Math.min(
        image.naturalWidth,
        innerWidth - 32,
        ((innerHeight - 100) * image.naturalWidth) / image.naturalHeight
      )
      const width = Math.min(image.naturalWidth, Math.max(fit * 1.6, image.naturalWidth / 2))
      zoom.hidden = width <= fit
      enlarged = large && !zoom.hidden
      viewer.classList.toggle('enlarged', enlarged)
      zoom.title = enlarged ? zoom.dataset.fit : zoom.dataset.zoom
      zoom.setAttribute('aria-label', zoom.title)
      image.style.width = Math.round(enlarged ? width : fit) + 'px'
      pan.scrollLeft = image.offsetWidth * x - pan.clientWidth / 2
      pan.scrollTop = image.offsetHeight * y - pan.clientHeight / 2
    }
    zoom.addEventListener('click', () => sizeImage(!enlarged))
    window.addEventListener('resize', () => sizeImage(enlarged))
    for (const link of all('.capture')) {
      link.setAttribute('aria-haspopup', 'dialog')
      link.addEventListener('click', (event) => {
        if (modified(event)) return
        event.preventDefault()
        const source = link.querySelector('img')
        const workspace = link.classList.contains('workspace')
        image.alt = source.alt
        const rect = source.getBoundingClientRect()
        const detail = workspace && event.detail && innerWidth > 700
        const x = detail ? (event.clientX - rect.left) / rect.width : workspace ? 0.37 : 0
        const y = detail ? (event.clientY - rect.top) / rect.height : workspace ? 0.38 : 0
        image.onload = () => sizeImage(workspace || innerWidth <= 700, x, y)
        image.src = workspace ? link.href : source.currentSrc || link.href
        viewer.showModal()
        if (image.complete) image.onload()
      })
    }
    // Touch uses native scrolling and pinch zoom. Mouse dragging must not also trigger a click.
    pan.addEventListener('pointerdown', (event) => {
      moved = false
      if (!enlarged || event.pointerType !== 'mouse' || event.button !== 0 || event.target !== image) return
      pan.setPointerCapture(event.pointerId)
      drag = { x: event.clientX, y: event.clientY, left: pan.scrollLeft, top: pan.scrollTop }
    })
    pan.addEventListener('pointermove', (event) => {
      if (!drag || !pan.hasPointerCapture(event.pointerId)) return
      const dx = drag.x - event.clientX
      const dy = drag.y - event.clientY
      if (!moved && Math.hypot(dx, dy) < 4) return
      moved = true
      pan.scrollTo(drag.left + dx, drag.top + dy)
    })
    pan.addEventListener('lostpointercapture', () => {
      drag = null
    })
    pan.addEventListener('click', (event) => {
      if (moved) return
      if (event.target !== image) return
      if (enlarged || zoom.hidden) return viewer.close()
      const rect = image.getBoundingClientRect()
      sizeImage(true, (event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height)
    })
    viewer.addEventListener('close', () => {
      image.removeAttribute('src')
      image.style.removeProperty('width')
      drag = null
      moved = false
    })
    for (const dialog of [viewer, cinema, one('.downloads')]) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return
        const bounds = dialog.getBoundingClientRect()
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        )
          dialog.close()
      })
    }
  }
})()
