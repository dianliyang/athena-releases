function isZhDoc() {
  return document.documentElement.lang.toLowerCase().startsWith('zh')
}

// Theme management with smooth transition
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme)
}

const storedTheme = localStorage.getItem('athena-docs-theme')
if (storedTheme === 'dark' || storedTheme === 'light') {
  applyTheme(storedTheme)
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  applyTheme('dark')
} else {
  applyTheme('light')
}

function bindThemeToggle() {
  const themeBtn = document.querySelector('#theme-toggle')
  if (!themeBtn || themeBtn.dataset.bound) return
  themeBtn.dataset.bound = '1'
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
    localStorage.setItem('athena-docs-theme', next)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !prefersReduced) {
      document.startViewTransition(() => applyTheme(next))
    } else {
      applyTheme(next)
    }
  })
}

function bindMenuToggle() {
  const menuBtn = document.querySelector('#docs-menu-toggle')
  const sidebar = document.querySelector('#docs-sidebar')
  if (!menuBtn || !sidebar || menuBtn.dataset.bound) return
  menuBtn.dataset.bound = '1'
  menuBtn.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('is-open')
    menuBtn.setAttribute('aria-expanded', String(isOpen))
  })
}

function bindCopyButtons() {
  const isZh = isZhDoc()
  const copyLabel = isZh ? '复制' : 'Copy'
  const copiedLabel = isZh ? '已复制' : 'Copied'
  const failedLabel = isZh ? '失败' : 'Failed'

  for (const button of document.querySelectorAll('.code-copy')) {
    if (button.dataset.bound) continue
    button.dataset.bound = '1'
    button.addEventListener('click', async () => {
      const block = button.closest('.code-block')
      const code = block?.querySelector('pre code')?.textContent ?? ''
      if (!code) return
      try {
        await navigator.clipboard.writeText(code)
        button.textContent = copiedLabel
        button.classList.add('is-copied')
        setTimeout(() => {
          button.textContent = copyLabel
          button.classList.remove('is-copied')
        }, 1500)
      } catch {
        button.textContent = failedLabel
      }
    })
  }
}

let tocObserver = null
function buildToc() {
  tocObserver?.disconnect()
  tocObserver = null
  document.querySelector('.docs-toc')?.remove()

  const shell = document.querySelector('.docs-shell')
  const content = document.querySelector('.docs-content')
  const headings = content ? Array.from(content.querySelectorAll('h2')) : []
  if (!shell || headings.length === 0) return

  const isZh = isZhDoc()
  const toc = document.createElement('aside')
  toc.className = 'docs-toc'
  toc.setAttribute('aria-label', isZh ? '本页目录' : 'On this page')

  const label = document.createElement('div')
  label.className = 'docs-toc-label'
  label.textContent = isZh ? '本页目录' : 'On this page'
  toc.appendChild(label)

  const links = headings.map((h, i) => {
    if (!h.id) {
      h.id = h.textContent
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
        .replace(/^-+|-+$/g, '') || `section-${i + 1}`
    }
    const a = document.createElement('a')
    a.href = `#${h.id}`
    a.textContent = h.textContent
    toc.appendChild(a)
    return a
  })

  shell.appendChild(toc)

  const setActive = (id) => {
    for (const a of links) {
      a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`)
    }
  }

  if ('IntersectionObserver' in window) {
    tocObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter(e => e.isIntersecting)
      if (visible.length > 0) setActive(visible[0].target.id)
    }, { rootMargin: '-70px 0px -70% 0px', threshold: 0 })
    for (const h of headings) tocObserver.observe(h)
  }

  setActive(headings[0].id)
}

// Instant in-place navigation with prefetching & in-memory cache
const pageCache = new Map()
const inFlight = new Map()

function isInternalDocUrl(href) {
  try {
    const u = new URL(href, window.location.href)
    if (u.origin !== window.location.origin) return false
    return u.pathname.startsWith('/docs/') || u.pathname === '/privacy' || u.pathname === '/terms' || u.pathname === '/privacy.html' || u.pathname === '/terms.html'
  } catch {
    return false
  }
}

function normalizeCacheKey(url) {
  const u = new URL(url, window.location.href)
  return u.origin + u.pathname
}

async function fetchPageHtml(url) {
  const key = normalizeCacheKey(url)
  if (pageCache.has(key)) return pageCache.get(key)
  if (inFlight.has(key)) return inFlight.get(key)
  const promise = fetch(key, { credentials: 'same-origin' })
    .then(res => (res.ok ? res.text() : null))
    .then((html) => {
      if (html) pageCache.set(key, html)
      inFlight.delete(key)
      return html
    })
    .catch(() => {
      inFlight.delete(key)
      return null
    })
  inFlight.set(key, promise)
  return promise
}

async function navigateInPlace(url, { pushHistory = true, preserveScroll = false } = {}) {
  const target = new URL(url, window.location.href)
  const html = await fetchPageHtml(target.href)
  if (!html) {
    window.location.href = target.href
    return
  }

  const nextDoc = new DOMParser().parseFromString(html, 'text/html')
  const nextHeader = nextDoc.querySelector('.docs-header-inner')
  const nextSidebar = nextDoc.querySelector('#docs-sidebar')
  const nextContent = nextDoc.querySelector('.docs-content')
  if (!nextHeader || !nextSidebar || !nextContent) {
    window.location.href = target.href
    return
  }

  const swap = () => {
    document.documentElement.lang = nextDoc.documentElement.lang || 'en'
    document.title = nextDoc.title
    document.querySelector('.docs-header-inner')?.replaceWith(nextHeader)
    document.querySelector('#docs-sidebar')?.replaceWith(nextSidebar)
    document.querySelector('.docs-content')?.replaceWith(nextContent)
    if (!preserveScroll) {
      if (target.hash) {
        document.querySelector(target.hash)?.scrollIntoView({ behavior: 'auto' })
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }
    initDocPage()
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (document.startViewTransition && !prefersReduced) {
    document.startViewTransition(swap)
  } else {
    swap()
  }

  if (pushHistory && target.href !== window.location.href) {
    history.pushState({ url: target.href }, '', target.href)
  }
}

function bindInternalLinks() {
  const links = document.querySelectorAll('a[href]')
  for (const link of links) {
    if (link.dataset.spaBound) continue
    if (!isInternalDocUrl(link.href)) continue
    if (link.getAttribute('href')?.startsWith('#')) continue
    link.dataset.spaBound = '1'

    const isLangSwitch = link.classList.contains('lang-link')
    link.addEventListener('mouseenter', () => { void fetchPageHtml(link.href) }, { passive: true })
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
      event.preventDefault()
      navigateInPlace(link.href, { pushHistory: true, preserveScroll: isLangSwitch }).catch(() => {
        window.location.href = link.href
      })
    })
  }
}

function prefetchNearbyPages() {
  const urls = new Set()
  for (const link of document.querySelectorAll('.sidebar-nav a, .lang-link')) {
    if (isInternalDocUrl(link.href)) urls.add(normalizeCacheKey(link.href))
  }
  const run = () => {
    for (const url of urls) void fetchPageHtml(url)
  }
  if ('requestIdleCallback' in window) {
    requestIdleCallback(run, { timeout: 1200 })
  } else {
    setTimeout(run, 200)
  }
}

window.addEventListener('popstate', () => {
  navigateInPlace(window.location.href, { pushHistory: false, preserveScroll: false }).catch(() => {
    window.location.reload()
  })
})

function initDocPage() {
  bindThemeToggle()
  bindMenuToggle()
  bindCopyButtons()
  bindInternalLinks()
  buildToc()
}

// Cache current page & prefetch all sidebar + language links in background
pageCache.set(normalizeCacheKey(window.location.href), document.documentElement.outerHTML)
initDocPage()
prefetchNearbyPages()
