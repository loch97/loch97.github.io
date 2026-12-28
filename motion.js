// Scroll reveal, pointer parallax and the contents overlay. The page reads fine without this file.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const sections = document.querySelectorAll('main section')

if (!calm && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js')
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target) }
  }), { rootMargin: '0px 0px -10% 0px' })
  sections.forEach(s => reveal.observe(s))
}

const graph = document.querySelector('.graph')
if (graph && !calm) {
  const clusters = graph.querySelectorAll('.cluster')
  const move = (x, y) => clusters.forEach(c => {
    c.style.transform = `translate(${x * c.dataset.depth}px, ${y * c.dataset.depth}px)`
  })
  graph.addEventListener('pointermove', e => {
    const r = graph.getBoundingClientRect()
    move((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5)
  })
  graph.addEventListener('pointerleave', () => move(0, 0))
}

const menu = document.querySelector('#menu')
if (menu && menu.showModal) {
  const stage = menu.querySelector('.stage'), svg = stage.querySelector('svg')
  const items = [...stage.querySelectorAll('li')], count = stage.querySelector('.count')
  const pad = n => String(n).padStart(2, '0')
  let timer

  // Lines are measured from the laid-out entries, so they fit any screen.
  const draw = () => {
    const box = stage.getBoundingClientRect(), x = 24, y = box.height / 2
    let out = `<path class="axis" pathLength="1" d="M0 ${y}H${box.width}"/>`
    items.forEach((li, i) => {
      const r = li.firstElementChild.getBoundingClientRect()
      const ex = r.left - box.left - 4, ey = r.top - box.top + r.height / 2, mid = (x + ex) / 2
      out += `<path class="branch" style="--i:${i}" pathLength="1" d="M${x} ${y}C${mid} ${y} ${mid} ${ey} ${ex} ${ey}"/>`
    })
    for (let i = 0; i < 5; i++) out += `<rect class="bit" x="${x}" y="${y - 4}" width="8" height="8" style="--to:${box.width * (.2 + i * .18)}px;animation-delay:${i * .06}s"/>`
    svg.innerHTML = out + `<circle class="node" cx="${x}" cy="${y}" r="7"/>`
  }

  const open = () => {
    menu.classList.remove('closing')
    items.forEach((li, i) => li.style.setProperty('--i', i))
    svg.innerHTML = ''
    items.forEach(li => li.style.animation = 'none')
    menu.showModal()
    draw()
    items.forEach(li => li.style.animation = '')
    let n = calm ? items.length : 0
    const show = () => count.textContent = `${pad(n)} / ${pad(items.length)}`
    show()
    clearInterval(timer)
    timer = setInterval(() => { if (n >= items.length) return clearInterval(timer); n++; show() }, 180)
  }
  const close = then => {
    menu.classList.add('closing')
    setTimeout(() => { menu.close(); menu.classList.remove('closing'); then && then() }, calm ? 0 : 220)
  }

  document.documentElement.classList.add('js-menu')
  document.querySelector('.burger').addEventListener('click', open)
  menu.querySelector('.close').addEventListener('click', () => close())
  menu.addEventListener('cancel', e => { e.preventDefault(); close() })
  addEventListener('resize', () => menu.open && draw())
  items.forEach((li, i) => {
    const a = li.firstElementChild
    const hot = on => svg.querySelectorAll('.branch')[i]?.classList.toggle('hot', on)
    a.addEventListener('pointerenter', () => hot(true))
    a.addEventListener('pointerleave', () => hot(false))
    a.addEventListener('click', e => {
      e.preventDefault()
      close(() => { document.querySelector(a.hash).scrollIntoView(); history.replaceState(null, '', a.hash) })
    })
  })
}

// The short year beside the logo follows the visitor's clock; the HTML value is the fallback.
const year = '’' + String(new Date().getFullYear()).slice(-2)
document.querySelectorAll('.year').forEach(e => e.textContent = year)

// Light or dark follows the system until the visitor picks one with the button.
const root = document.documentElement
const toggle = document.querySelector('.theme')
if (toggle) {
  const system = matchMedia('(prefers-color-scheme: dark)')
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : system.matches
  const sync = () => {
    toggle.setAttribute('aria-pressed', isDark())
    document.querySelector('meta[name="theme-color"]').content = isDark() ? '#0a0c12' : '#ffffff'
  }
  toggle.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark'
    // Choosing what the system already shows goes back to following it.
    const follow = (next === 'dark') === system.matches
    if (follow) delete root.dataset.theme
    else root.dataset.theme = next
    try { follow ? localStorage.removeItem('theme') : localStorage.theme = next } catch {}
    sync()
  })
  system.addEventListener('change', sync)
  sync()
}

// The photo card shows the newest picture, whatever the gallery sync has published.
const cover = document.querySelector('#photo-cover')
if (cover) fetch('/photography/photos.json').then(r => r.json()).then(list => {
  cover.style.backgroundImage = `url("/photography/${encodeURIComponent(list[0].file)}")`
}).catch(() => {})
