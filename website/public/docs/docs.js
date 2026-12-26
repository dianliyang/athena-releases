const isZh = document.documentElement.lang.toLowerCase().startsWith('zh')

// Apply saved theme or system preference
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

const themeBtn = document.querySelector('#theme-toggle')
if (themeBtn) {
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

const menuBtn = document.querySelector('#docs-menu-toggle')
const sidebar = document.querySelector('#docs-sidebar')

if (menuBtn && sidebar) {
  menuBtn.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('is-open')
    menuBtn.setAttribute('aria-expanded', String(isOpen))
  })
}

const copyLabel = isZh ? '复制' : 'Copy'
const copiedLabel = isZh ? '已复制' : 'Copied'
const failedLabel = isZh ? '失败' : 'Failed'

for (const button of document.querySelectorAll('.code-copy')) {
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

// Auto-build right-hand TOC with scroll-spy
const shell = document.querySelector('.docs-shell')
const content = document.querySelector('.docs-content')
const headings = content ? Array.from(content.querySelectorAll('h2')) : []

if (shell && headings.length > 0) {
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
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter(e => e.isIntersecting)
      if (visible.length > 0) setActive(visible[0].target.id)
    }, { rootMargin: '-70px 0px -70% 0px', threshold: 0 })
    for (const h of headings) observer.observe(h)
  }

  setActive(headings[0].id)
}
