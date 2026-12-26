const i18n = {
  en: {
    pageTitle: 'Athena — Semester workspace for Mac',
    'nav.day': 'Day',
    'nav.specs': 'Specs',
    'nav.docs': 'Docs',
    'nav.download': 'Download',
    'hero.line1': 'Plan the term.',
    'hero.line2': 'Keep the day.',
    'hero.subtitle': 'Courses, readings, workouts, and schedules in one local-first Mac app.',
    'hero.cta': 'Download for Mac',
    'hero.docs': 'Documentation',
    'hero.meta': 'macOS 13 or later · Apple silicon and Intel',
    'day.title': 'Everything shares one clock.',
    'day.sub': 'Scrub across a day to see how lectures, readings, and training coexist on a single timeline.',
    'day.kind': 'Kind',
    'day.time': 'Time',
    'day.location': 'Location',
    'day.next': 'Next',
    'specs.title': 'Built local-first.',
    'specs.storage': 'Storage',
    'specs.storageVal': 'SQLite on disk',
    'specs.location': 'Location',
    'specs.offline': 'Offline',
    'specs.offlineVal': 'Full workspace & PDFs',
    'specs.export': 'Export',
    'specs.exportVal': 'Portable JSON snapshots',
    'specs.integrations': 'Integrations',
    'specs.languages': 'Languages',
    'specs.languagesVal': '9 built-in locales',
    'specs.updates': 'Updates',
    'specs.updatesVal': 'In-app check · Signed DMG · Homebrew',
    'mcp.title': 'Local MCP server.',
    'mcp.guide': 'Setup guide',
    'mcp.copy': 'Copy',
    'mcp.copied': 'Copied',
    'mcp.failed': 'Failed',
    'mcp.foot': 'Enable in Extensions → MCP. Reads and writes sync live to the open window over local stdio.',
    'docs.title': 'Documentation',
    'docs.start': 'Getting Started',
    'docs.workspace': 'Workspace',
    'docs.mcp': 'MCP Server',
    'docs.storage': 'Storage & Sync',
    'docs.updates': 'Updates',
    'faq.title': 'Questions',
    'faq.q1': 'Which Macs can run Athena?',
    'faq.a1': 'Apple silicon and Intel Macs running macOS 13 Ventura or later.',
    'faq.q2': 'Is my data uploaded anywhere?',
    'faq.a2': 'Athena stores your workspace locally. Backups, connected accounts, links and MCP clients can share data. See the <a href="/privacy">privacy notice</a>.',
    'faq.q3': 'How do updates work?',
    'faq.a3': 'Open Settings → General and click Check for Updates. Replacing Athena.app leaves your local database intact.',
    'faq.q4': 'Can I verify the installer?',
    'faq.a4': 'Yes. Builds are signed with Developer ID, notarized by Apple, and published with SHA-256 checksums.',
    'dl.title': 'Athena for Mac',
    'dl.availability': 'Apple silicon and Intel · macOS 13 or later',
    'dl.arm64': 'Apple silicon DMG',
    'dl.x64': 'Intel DMG',
    'dl.brew': 'Or install with Homebrew',
    'dl.notes': 'Release notes and SHA-256 checksums',
    'footer.docs': 'Docs',
    'footer.releases': 'Releases',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms of Use',
    'footer.top': 'Top',
    views: {
      overview: { label: 'Overview', caption: 'See your current session, upcoming commitments and tasks.' },
      calendar: { label: 'Calendar', caption: 'Review the day, week or month across all your activities.' },
      profile: { label: 'Profile', caption: 'Review your credits and learning profile.' },
      studies: { label: 'Studies', caption: 'Organize courses, schedules, assignments and notes.' },
      workouts: { label: 'Workouts', caption: 'Plan training alongside classes and track completed sessions.' },
      reading: { label: 'Readings', caption: 'Keep assigned chapters and papers in due-date order.' },
      plugin: { label: 'Extensions', caption: 'Connect a trusted MCP client to your local workspace.' },
      settings: { label: 'Settings', caption: 'Choose your language, time zone and preferences.' },
    },
    live: m => `Live · ${m}m left`,
    nextIn: m => `Next in ${m}m`,
    done: 'Day complete',
    versionAvailability: v => `v${v} · Apple silicon and Intel · macOS 13 or later`,
  },
  'zh-CN': {
    pageTitle: 'Athena — 面向 Mac 的学期工作区',
    'nav.day': '日程',
    'nav.specs': '特性',
    'nav.docs': '文档',
    'nav.download': '下载',
    'hero.line1': '规划整个学期，',
    'hero.line2': '专注当下每一天',
    'hero.subtitle': '课程、阅读、运动与日程，尽在本地优先的 Mac 应用',
    'hero.cta': '下载 Mac 版',
    'hero.docs': '查看文档',
    'hero.meta': 'macOS 13 及以上 · 支持 Apple 芯片与 Intel',
    'day.title': '一切共享同一条时间线',
    'day.sub': '拖动时间刻度，查看课程、阅读与训练如何在一天之中协同安排',
    'day.kind': '类型',
    'day.time': '时间',
    'day.location': '地点',
    'day.next': '下一项',
    'specs.title': '本地优先架构',
    'specs.storage': '存储',
    'specs.storageVal': '本地 SQLite 数据库',
    'specs.location': '路径',
    'specs.offline': '离线',
    'specs.offlineVal': '完整工作区与 PDF 阅读',
    'specs.export': '导出',
    'specs.exportVal': '可移植 JSON 快照',
    'specs.integrations': '集成',
    'specs.languages': '语言',
    'specs.languagesVal': '内置 9 种语言',
    'specs.updates': '更新',
    'specs.updatesVal': '应用内检查 · 已签名 DMG · Homebrew',
    'mcp.title': '本地 MCP 服务',
    'mcp.guide': '配置指南',
    'mcp.copy': '复制',
    'mcp.copied': '已复制',
    'mcp.failed': '失败',
    'mcp.foot': '在「扩展 → MCP」中启用，读写操作通过本地 stdio 与已打开的窗口实时同步',
    'docs.title': '文档',
    'docs.start': '快速开始',
    'docs.workspace': '工作区',
    'docs.mcp': 'MCP 服务',
    'docs.storage': '存储与同步',
    'docs.updates': '更新与升级',
    'faq.title': '常见问题',
    'faq.q1': '哪些 Mac 可以运行 Athena？',
    'faq.a1': '支持运行 macOS 13 Ventura 及以上版本的 Apple 芯片与 Intel Mac',
    'faq.q2': '我的数据会上传到云端吗？',
    'faq.a2': 'Athena 将工作区存储在本地。备份、已连接账户、链接与 MCP 客户端可能涉及数据共享，详见<a href="/privacy">隐私说明</a>',
    'faq.q3': '如何更新 Athena？',
    'faq.a3': '打开「设置 → 常规」点击检查更新。替换 Athena.app 不会影响本地数据库',
    'faq.q4': '是否支持校验安装包？',
    'faq.a4': '支持。正式版本均使用 Developer ID 签名、通过 Apple 公证并附带 SHA-256 校验值',
    'dl.title': 'Athena Mac 版',
    'dl.availability': 'Apple 芯片与 Intel · macOS 13 及以上',
    'dl.arm64': 'Apple 芯片 DMG',
    'dl.x64': 'Intel DMG',
    'dl.brew': '或通过 Homebrew 安装',
    'dl.notes': '版本说明与 SHA-256 校验值',
    'footer.docs': '文档',
    'footer.releases': '版本发布',
    'footer.privacy': '隐私',
    'footer.terms': '使用条款',
    'footer.top': '回到顶部',
    views: {
      overview: { label: '概览', caption: '查看当前日程、即将到来的安排与待办任务' },
      calendar: { label: '日历', caption: '按日、周或月视图统筹所有学习与运动安排' },
      profile: { label: '档案', caption: '查看已获学分与个人学习档案' },
      studies: { label: '学习', caption: '集中管理课程、课表、作业与笔记' },
      workouts: { label: '运动', caption: '结合课表安排训练并记录完成情况' },
      reading: { label: '阅读', caption: '按截止日期整理必读书目与论文' },
      plugin: { label: '扩展', caption: '将可信的 MCP 客户端接入本地工作区' },
      settings: { label: '设置', caption: '自定义语言、时区与偏好设置' },
    },
    live: m => `进行中 · 剩余 ${m} 分钟`,
    nextIn: m => `${m} 分钟后开始`,
    done: '今日日程已结束',
    versionAvailability: v => `v${v} · Apple 芯片与 Intel · macOS 13 及以上`,
  },
}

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

let currentLang = localStorage.getItem('athena-site-lang') === 'zh-CN' ? 'zh-CN' : 'en'
let latestVersion = null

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
const langToggle = document.querySelector('#lang-toggle')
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
  const viewMeta = i18n[currentLang].views[tab.dataset.view]

  for (const other of tourTabs) {
    other.setAttribute('aria-selected', String(other === tab))
  }
  screenImage.src = '/' + tab.dataset.view + '.webp'
  screenImage.alt = 'Athena ' + (viewMeta?.label || tab.textContent) + ' with sample data'
  moveIndicator(tab)
  if (windowLabel) windowLabel.textContent = viewMeta?.label || tab.textContent
  if (caption) caption.textContent = viewMeta?.caption || tab.dataset.caption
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
let currentMinutes = 560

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
  currentMinutes = clamped
  const pct = ((clamped - min) / (max - min)) * 100
  if (needle) needle.style.left = `${pct}%`
  if (scrubber) scrubber.value = String(clamped)
  if (scrubTime) scrubTime.textContent = formatMinutes(clamped)

  const liveIndex = dayBlocks.findIndex(b => clamped >= b.start && clamped < b.end)
  const nextIndex = dayBlocks.findIndex(b => b.start > clamped)
  const focusIndex = liveIndex !== -1 ? liveIndex : (nextIndex !== -1 ? nextIndex : dayBlocks.length - 1)
  const block = dayBlocks[focusIndex]
  const t = i18n[currentLang]

  for (let i = 0; i < blockButtons.length; i++) {
    blockButtons[i].classList.toggle('is-active', i === focusIndex)
  }

  if (scrubStatus) {
    scrubStatus.classList.toggle('is-live', liveIndex !== -1)
    if (liveIndex !== -1) scrubStatus.textContent = t.live(block.end - clamped)
    else if (nextIndex !== -1) scrubStatus.textContent = t.nextIn(block.start - clamped)
    else scrubStatus.textContent = t.done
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
    if (copyBtn) {
      copyBtn.textContent = i18n[currentLang]['mcp.copy']
      copyBtn.classList.remove('is-copied')
    }
  })
}

copyBtn?.addEventListener('click', async () => {
  const t = i18n[currentLang]
  try {
    await navigator.clipboard.writeText(snippetEl?.textContent || '')
    copyBtn.textContent = t['mcp.copied']
    copyBtn.classList.add('is-copied')
    setTimeout(() => {
      copyBtn.textContent = i18n[currentLang]['mcp.copy']
      copyBtn.classList.remove('is-copied')
    }, 1500)
  } catch {
    copyBtn.textContent = t['mcp.failed']
  }
})

// Apply language across homepage
function applyLanguage(lang) {
  currentLang = lang === 'zh-CN' ? 'zh-CN' : 'en'
  const t = i18n[currentLang]
  document.documentElement.lang = currentLang
  document.title = t.pageTitle
  localStorage.setItem('athena-site-lang', currentLang)

  if (langToggle) {
    langToggle.textContent = currentLang === 'zh-CN' ? 'EN' : '中文'
  }

  for (const el of document.querySelectorAll('[data-i18n]')) {
    const key = el.dataset.i18n
    if (key in t) el.textContent = t[key]
  }
  for (const el of document.querySelectorAll('[data-i18n-html]')) {
    const key = el.dataset.i18nHtml
    if (key in t) el.innerHTML = t[key]
  }
  for (const el of document.querySelectorAll('[data-doc-link]')) {
    const enPath = el.dataset.docLink
    el.href = currentLang === 'zh-CN' ? enPath.replace(/^\/docs\//, '/docs/zh/') : enPath
  }
  for (const el of document.querySelectorAll('[data-zh-href]')) {
    el.href = currentLang === 'zh-CN' ? el.dataset.zhHref : el.dataset.enHref
  }
  for (const tab of tourTabs) {
    const meta = t.views[tab.dataset.view]
    if (meta) {
      tab.textContent = meta.label
      tab.dataset.caption = meta.caption
    }
  }

  const activeTab = tourTabs[currentViewIndex]
  if (activeTab) {
    const meta = t.views[activeTab.dataset.view]
    if (windowLabel && meta) windowLabel.textContent = meta.label
    if (caption && meta) caption.textContent = meta.caption
    requestAnimationFrame(() => moveIndicator(activeTab))
  }

  if (latestVersion) {
    const avail = document.querySelector('#availability')
    if (avail) avail.textContent = t.versionAvailability(latestVersion)
  }

  updateDayAt(currentMinutes)
}

langToggle?.addEventListener('click', () => {
  applyLanguage(currentLang === 'zh-CN' ? 'en' : 'zh-CN')
})

applyLanguage(currentLang)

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
  // A cached GitHub response can briefly trail the deployed download links.
  const bundled = document.getElementById('arm64').href.match(/\/download\/v(\d+\.\d+\.\d+)\//)?.[1]
  if (bundled && version.localeCompare(bundled, 'en', { numeric: true }) < 0) return
  const urls = {}
  for (const arch of ['arm64', 'x64']) {
    const name = `Athena-${version}-mac-${arch}.dmg`
    const url = `${base}/download/v${version}/${name}`
    if (release.assets?.some(a => a.name === name && a.state === 'uploaded' && a.size > 0 && a.browser_download_url === url)) {
      urls[arch] = url
    }
  }
  if (!urls.arm64 || !urls.x64) return
  latestVersion = version
  for (const [arch, url] of Object.entries(urls)) document.getElementById(arch).href = url
  document.querySelector('#availability').textContent = i18n[currentLang].versionAvailability(version)
  document.querySelector('#notes').href = `${base}/tag/v${version}`
}

showLatestRelease().catch(() => {})
