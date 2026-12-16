;(() => {
  'use strict'
  const release = window.SelfMeRelease
  const model = window.SelfMeReleaseModel
  const picker = document.querySelector('#installers')
  if (!release || !model || !picker.showModal || model.releasesURL(release) !== picker.querySelector('.releases').href)
    return

  const t = (zh, en) => (document.documentElement.lang === 'en' ? en : zh)
  const introduction = document.querySelector('.lead .acquire')
  const edition = document.querySelector('.lead .edition')
  const compact = document.querySelector('.acquire.compact')
  const closing = document.querySelector('#get')
  const systems = ['macos', 'windows'].map((id) => model.platform(release, id))
  if (!systems.some((os) => os.available)) {
    edition.textContent = t('安装包尚未发布', 'Installers not yet available')
    return
  }

  const platform = model.detectPlatform({
    platform: navigator.platform,
    uaDataPlatform: navigator.userAgentData?.platform,
    userAgent: navigator.userAgent,
    maxTouchPoints: navigator.maxTouchPoints
  })
  const local = systems.find((os) => os.id === platform)
  const label = t('所有下载选项', 'All download options')
  const sprite = new URL('../assets/icons.svg', document.currentScript.src)
  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    const use = document.createElementNS(svg.namespaceURI, 'use')
    use.setAttribute('href', `${sprite}#${name}`)
    svg.append(use)
    svg.setAttribute('class', 'icon')
    svg.setAttribute('width', '18')
    svg.setAttribute('height', '18')
    svg.setAttribute('aria-hidden', 'true')
    return svg
  }
  function el(tag, text, className) {
    const node = document.createElement(tag)
    if (className) node.className = className
    if (text) node.textContent = text
    return node
  }

  function packageName(item) {
    if (item.label === 'Apple silicon') return t('Apple 芯片', item.label)
    return item.label
  }

  function platformList(os, match) {
    const section = el('section')
    const heading = el('h3')
    heading.append(icon(os.id), os.name)
    section.append(heading)
    if (!os.available) section.append(el('p', t('暂无安装包', 'No installer available')))
    for (const item of os.packages) {
      const { version, format, size, minimumSystem } = model.displayInfo(release, os, item)
      const row = el('div', null, 'package')
      const link = el('a')
      link.href = item.url
      const title = el('strong', packageName(item))
      if (item === match) row.classList.add('matched')
      const meta = [version, format.slice(1).toUpperCase(), size, minimumSystem].filter(Boolean).join(' · ')
      link.setAttribute('aria-label', [t('下载', 'Download'), os.name, packageName(item), meta].filter(Boolean).join(' · '))
      link.append(title, el('span', meta), icon('download'))
      row.append(link)
      section.append(row)
    }
    return section
  }

  let trigger
  function position() {
    if (!picker.open) return
    const anchor = trigger.closest('.split') || trigger
    const rect = anchor.getBoundingClientRect()
    const gap = 10
    const above = rect.top - 2 * gap
    const below = innerHeight - rect.bottom - 2 * gap
    const room = Math.max(above, below)
    // Stay beside the button on short screens. Only centre when neither side has room for a choice.
    picker.style.setProperty('--room', room >= 245 ? Math.floor(room) + 'px' : '100dvh')
    const { offsetWidth: width, offsetHeight: height } = picker
    const edge = trigger.closest('.compact') ? rect.right - width : rect.left
    const x = Math.max(gap, Math.min(edge, document.documentElement.clientWidth - width - gap))
    const y = height <= below ? rect.bottom + gap : height <= above ? rect.top - gap - height : (innerHeight - height) / 2
    picker.style.left = `${x}px`
    picker.style.top = `${y}px`
  }
  function showOptions(button) {
    button.setAttribute('aria-haspopup', 'dialog')
    button.setAttribute('aria-controls', picker.id)
    button.setAttribute('aria-expanded', 'false')
    button.addEventListener('click', () => {
      trigger = button
      trigger.setAttribute('aria-expanded', 'true')
      picker.showModal()
      picker.scrollTop = 0
      position()
    })
  }
  window.addEventListener('resize', position)
  new ResizeObserver(position).observe(picker)
  picker.addEventListener('close', () => {
    trigger?.setAttribute('aria-expanded', 'false')
    trigger?.focus({ preventScroll: true })
  })
  picker.querySelector('.packages').addEventListener('click', (event) => {
    if (event.target.closest('a')) picker.close()
  })

  function render(architecture) {
    const match = local && model.choosePackage(local, null, architecture)
    const usePlatform = local?.available && (match || !architecture)
    const action = usePlatform
      ? t('下载 ' + local.name + ' 版', 'Download for ' + local.name)
      : t('下载 SelfMe', 'Download SelfMe')
    let hint = 'macOS · Windows'
    if (match) {
      const { version, format, size } = model.displayInfo(release, local, match)
      hint = [packageName(match), version, format.slice(1).toUpperCase(), size].filter(Boolean).join(' · ')
    } else if (local && (!local.available || architecture))
      hint = t('暂未提供匹配的安装包', 'No matching installer available')
    else if (local)
      hint =
        local.id === 'macos'
          ? t('在「关于本机」查看芯片', 'Check your chip in About This Mac')
          : t('在系统信息中查看处理器', 'Check System type in Settings')
    edition.textContent = hint
    const lists = systems.map((os) => platformList(os, match))
    catalog.replaceChildren(...lists)
    const choices = lists.map((list) => list.cloneNode(true))
    picker.querySelector('.packages').replaceChildren(...(platform === 'windows' ? choices.reverse() : choices))
    for (const container of [introduction, compact]) {
      const small = container === compact
      const button = el(match ? 'a' : 'button', null, 'button primary')
      const shortLabel = t('下载', 'Download')
      button.append(icon(!small && usePlatform ? local.id : 'download'))
      if (!small) button.append(el('span', action, 'full-label'))
      button.append(el('span', shortLabel, 'short-label'))
      if (match) {
        button.href = match.url
        const target = `${action} · ${packageName(match)}`
        button.setAttribute('aria-label', target)
        if (small) button.title = target
        const split = el('div', null, 'split')
        const arrow = el('button', null, 'button primary')
        arrow.append(icon('chevron'))
        arrow.title = label
        arrow.setAttribute('aria-label', label)
        showOptions(arrow)
        split.append(button, arrow)
        container.replaceChildren(split)
      } else {
        if (small) {
          button.title = label
          button.setAttribute('aria-label', label)
        } else button.append(icon('chevron'))
        showOptions(button)
        container.replaceChildren(button)
      }
    }
  }

  // The footer always lists both platforms. The picker puts this computer first.
  closing.classList.add('available')
  closing.firstElementChild.append(picker.querySelector('.downloads-help').cloneNode(true))
  const catalog = closing.querySelector('.acquire')
  catalog.className = 'packages'

  // MacIntel also appears on Apple silicon. Only explicit browser hints can pick a chip.
  async function getArchitecture() {
    if (!local?.available || model.choosePackage(local)) return null
    try {
      const hints = await navigator.userAgentData?.getHighEntropyValues?.(['architecture', 'bitness'])
      return model.architecture(hints)
    } catch {
      return null
    }
  }
  getArchitecture().then(render)
})()
