const dayBlocks = [
  { title: 'Linear Algebra', shortMeta: 'Linear Algebra · Room 104', kind: 'Lecture · MTH 101', start: 540, end: 630, time: '09:00 – 10:30', location: 'Room 104', next: 'Problem set 4 · Oct 16' },
  { title: 'Cognitive Science', shortMeta: 'Cognitive Science · Lab B', kind: 'Lab · PSY 202', start: 720, end: 810, time: '12:00 – 13:30', location: 'Science Hall B', next: 'Memory lab report · Today 18:00' },
  { title: 'Ways of Seeing', shortMeta: 'Ways of Seeing · Chapter 3', kind: 'Reading · PDF', start: 840, end: 915, time: '14:00 – 15:15', location: 'Desk', next: 'Bauhaus case study · Oct 15' },
  { title: 'Lap swimming', shortMeta: 'Lap swimming · Aquatics', kind: 'Workout · Water Sport', start: 960, end: 1050, time: '16:00 – 17:30', location: 'University Pool', next: 'Morning run · Thu 08:00' },
]

const mcpSnippets = {
  'claude-code': `claude mcp add athena \\
  -e ATHENA_USER_DATA_DIR="$HOME/Library/Application Support/Athena" \\
  -e ELECTRON_RUN_AS_NODE=1 \\
  -- /Applications/Athena.app/Contents/MacOS/Athena \\
  /Applications/Athena.app/Contents/Resources/app.asar/dist-electron/mcp-server.js`,
  'claude-desktop': `{
  "mcpServers": {
    "athena": {
      "command": "/Applications/Athena.app/Contents/MacOS/Athena",
      "args": [
        "/Applications/Athena.app/Contents/Resources/app.asar/dist-electron/mcp-server.js"
      ],
      "env": {
        "ATHENA_USER_DATA_DIR": "/Users/<you>/Library/Application Support/Athena",
        "ELECTRON_RUN_AS_NODE": "1"
      }
    }
  }
}`,
  'codex': `codex mcp add athena \\
  --env ATHENA_USER_DATA_DIR="$HOME/Library/Application Support/Athena" \\
  --env ELECTRON_RUN_AS_NODE=1 \\
  -- /Applications/Athena.app/Contents/MacOS/Athena \\
  /Applications/Athena.app/Contents/Resources/app.asar/dist-electron/mcp-server.js`,
}

// Live date in top bar
const liveDate = document.querySelector('#live-date')
if (liveDate) {
  liveDate.textContent = new Intl.DateTimeFormat('en-US', {
    weekday: 'short', month: 'short', day: 'numeric',
  }).format(new Date())
}

// Scroll reveal
const revealTargets = document.querySelectorAll('.day-section, .two-up, .index-section, .closing')
for (const el of revealTargets) el.classList.add('reveal')
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' })
  for (const el of revealTargets) observer.observe(el)
} else {
  for (const el of revealTargets) el.classList.add('is-visible')
}

// Screens captured from the desktop renderer with sample data.
const caption = document.querySelector('#caption')
const windowLabel = document.querySelector('#window-label')
const windowEl = document.querySelector('.window')
const tourTabs = Array.from(document.querySelectorAll('[data-view]'))
const appNavItems = Array.from(document.querySelectorAll('[data-app-view]'))
const screenImage = document.querySelector('#app-screen')
const indicator = document.querySelector('#ruler-indicator')
let currentViewIndex = 0

function moveIndicator(tab) {
  if (!indicator || !tab) return
  indicator.style.width = `${tab.offsetWidth}px`
  indicator.style.transform = `translateX(${tab.offsetLeft}px)`
}

function selectViewByKey(key) {
  const idx = tourTabs.findIndex(tab => tab.dataset.view === key)
  if (idx !== -1) selectView(idx)
}

function selectView(index) {
  const normalized = (index + tourTabs.length) % tourTabs.length
  const tab = tourTabs[normalized]
  if (!tab) return
  currentViewIndex = normalized

  for (const other of tourTabs) {
    other.setAttribute('aria-selected', String(other === tab))
  }
  screenImage.src = '/' + tab.dataset.view + '.webp'
  screenImage.alt = 'Athena ' + tab.textContent + ' with sample data'
  moveIndicator(tab)
  windowLabel.textContent = tab.textContent
  caption.textContent = tab.dataset.caption
}

for (let i = 0; i < tourTabs.length; i++) {
  tourTabs[i].addEventListener('click', () => selectView(i))
  tourTabs[i].addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    selectView(i + (event.key === 'ArrowRight' ? 1 : -1))
    tourTabs[currentViewIndex].focus()
  })
}
for (const item of appNavItems) {
  item.addEventListener('click', () => selectViewByKey(item.dataset.appView))
}

windowEl?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') { event.preventDefault(); selectView(currentViewIndex + 1) }
  else if (event.key === 'ArrowLeft') { event.preventDefault(); selectView(currentViewIndex - 1) }
})

window.addEventListener('resize', () => moveIndicator(tourTabs[currentViewIndex]))
requestAnimationFrame(() => moveIndicator(tourTabs[0]))

// Interactive Day Scrubber
const timelineWrap = document.querySelector('#timeline-wrap')
const timelineTrack = document.querySelector('#timeline-track')
const timelineTicks = document.querySelector('.timeline-ticks')
const scrubber = document.querySelector('#day-scrubber')
const needle = document.querySelector('#timeline-needle')
const scrubTime = document.querySelector('#scrub-time')
const scrubStatus = document.querySelector('#scrub-status')
const scrubActiveTitle = document.querySelector('#scrub-active-title')
const inspector = document.querySelector('.inspector')
const insKind = document.querySelector('#ins-kind')
const insTime = document.querySelector('#ins-time')
const insLocation = document.querySelector('#ins-location')
const insNext = document.querySelector('#ins-next')
const blockButtons = Array.from(document.querySelectorAll('[data-block]'))
let lastFocusIndex = -1

if (timelineWrap && scrubber) {
  const rail = document.createElement('div')
  rail.className = 'scrubber-rail'
  rail.appendChild(scrubber)
  timelineWrap.appendChild(rail)
}

function formatMinutes(total) {
  const h = Math.floor(total / 60)
  const m = total % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

function updateDayAt(minutes) {
  const min = 480
  const max = 1200
  const clamped = Math.max(min, Math.min(max, Number(minutes)))
  const pct = ((clamped - min) / (max - min)) * 100
  if (needle) needle.style.left = `${pct}%`
  if (scrubber) scrubber.value = String(clamped)
  if (scrubTime) scrubTime.textContent = formatMinutes(clamped)

  const liveIndex = dayBlocks.findIndex(b => clamped >= b.start && clamped < b.end)
  const nextIndex = dayBlocks.findIndex(b => b.start > clamped)
  const focusIndex = liveIndex !== -1 ? liveIndex : (nextIndex !== -1 ? nextIndex : dayBlocks.length - 1)
  const block = dayBlocks[focusIndex]

  for (let i = 0; i < blockButtons.length; i++) {
    blockButtons[i].classList.toggle('is-active', i === focusIndex)
  }

  if (scrubStatus) {
    scrubStatus.classList.toggle('is-live', liveIndex !== -1)
    if (liveIndex !== -1) scrubStatus.textContent = `Live · ${block.end - clamped}m left`
    else if (nextIndex !== -1) scrubStatus.textContent = `Next in ${block.start - clamped}m`
    else scrubStatus.textContent = 'Day complete'
  }

  if (block && focusIndex !== lastFocusIndex) {
    lastFocusIndex = focusIndex
    if (inspector) inspector.classList.add('is-updating')
    setTimeout(() => {
      if (scrubActiveTitle) scrubActiveTitle.textContent = block.shortMeta
      if (insKind) insKind.textContent = block.kind
      if (insTime) insTime.textContent = block.time
      if (insLocation) insLocation.textContent = block.location
      if (insNext) insNext.textContent = block.next
      inspector?.classList.remove('is-updating')
    }, 90)
  }
}

function scrubFromPointer(clientX) {
  if (!timelineTrack) return
  const rect = timelineTrack.getBoundingClientRect()
  const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
  updateDayAt(Math.round((480 + ratio * 720) / 5) * 5)
}

let dragging = false
function startDrag(event) {
  if (event.target.closest('.block')) return
  dragging = true
  timelineWrap?.classList.add('is-dragging')
  scrubFromPointer(event.clientX)
}
timelineTrack?.addEventListener('pointerdown', startDrag)
timelineTicks?.addEventListener('pointerdown', startDrag)
window.addEventListener('pointermove', (event) => { if (dragging) scrubFromPointer(event.clientX) })
window.addEventListener('pointerup', () => {
  if (!dragging) return
  dragging = false
  timelineWrap?.classList.remove('is-dragging')
})
scrubber?.addEventListener('input', (event) => updateDayAt(event.target.value))
for (const btn of blockButtons) {
  btn.addEventListener('click', (event) => {
    event.stopPropagation()
    const block = dayBlocks[Number(btn.dataset.block)]
    if (block) updateDayAt(Math.round((block.start + 20) / 5) * 5)
  })
}
updateDayAt(560)

// MCP client tabs & copy
const codeTabs = document.querySelectorAll('[data-client]')
const snippetEl = document.querySelector('#mcp-snippet')
const snippetPre = snippetEl?.parentElement
const copyBtn = document.querySelector('#copy-snippet')

for (const tab of codeTabs) {
  tab.addEventListener('click', () => {
    const client = tab.dataset.client
    if (!mcpSnippets[client] || !snippetEl) return
    for (const other of codeTabs) other.setAttribute('aria-selected', String(other === tab))
    snippetPre?.classList.add('is-changing')
    setTimeout(() => {
      snippetEl.textContent = mcpSnippets[client]
      snippetPre?.classList.remove('is-changing')
    }, 100)
    if (copyBtn) { copyBtn.textContent = 'Copy'; copyBtn.classList.remove('is-copied') }
  })
}

copyBtn?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(snippetEl?.textContent || '')
    copyBtn.textContent = 'Copied'
    copyBtn.classList.add('is-copied')
    setTimeout(() => { copyBtn.textContent = 'Copy'; copyBtn.classList.remove('is-copied') }, 1500)
  } catch {
    copyBtn.textContent = 'Failed'
  }
})

// Live GitHub Releases metadata
async function showLatestRelease() {
  const repo = 'dianliyang/athena-releases'
  const base = `https://github.com/${repo}/releases`
  const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(6000),
  })
  if (!response.ok) return
  const release = await response.json()
  if (release.draft || release.prerelease || !/^v\d+\.\d+\.\d+$/.test(release.tag_name)) return
  const version = release.tag_name.slice(1)
  const urls = {}
  for (const arch of ['arm64', 'x64']) {
    const name = `Athena-${version}-mac-${arch}.dmg`
    const url = `${base}/download/v${version}/${name}`
    if (release.assets?.some(a => a.name === name && a.state === 'uploaded' && a.size > 0 && a.browser_download_url === url)) {
      urls[arch] = url
    }
  }
  if (!urls.arm64 || !urls.x64) return
  for (const [arch, url] of Object.entries(urls)) document.getElementById(arch).href = url
  document.querySelector('#availability').textContent = 'v' + version + ' · Apple silicon and Intel · macOS 12 or later'
  document.querySelector('#notes').href = `${base}/tag/v${version}`
}

showLatestRelease().catch(() => {})
