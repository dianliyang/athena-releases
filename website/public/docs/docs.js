const menuBtn = document.querySelector('#docs-menu-toggle')
const sidebar = document.querySelector('#docs-sidebar')

if (menuBtn && sidebar) {
  menuBtn.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('is-open')
    menuBtn.setAttribute('aria-expanded', String(isOpen))
  })
}

for (const button of document.querySelectorAll('.code-copy')) {
  button.addEventListener('click', async () => {
    const block = button.closest('.code-block')
    const code = block?.querySelector('pre code')?.textContent ?? ''
    if (!code) return
    try {
      await navigator.clipboard.writeText(code)
      button.textContent = 'Copied'
      button.classList.add('is-copied')
      setTimeout(() => {
        button.textContent = 'Copy'
        button.classList.remove('is-copied')
      }, 1500)
    } catch {
      button.textContent = 'Failed'
    }
  })
}

const shell = document.querySelector('.docs-shell')
const content = document.querySelector('.docs-content')
const headings = content ? Array.from(content.querySelectorAll('h2')) : []

if (shell && headings.length > 0) {
  const toc = document.createElement('aside')
  toc.className = 'docs-toc'
  toc.setAttribute('aria-label', 'On this page')

  const label = document.createElement('div')
  label.className = 'docs-toc-label'
  label.textContent = 'On this page'
  toc.appendChild(label)

  const links = headings.map((h, i) => {
    if (!h.id) {
      h.id = h.textContent
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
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
