// Scroll reveal, side-nav highlight and pointer parallax. The page reads fine without this file.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const sections = document.querySelectorAll('main section')
const links = document.querySelectorAll('aside a')

if (!calm && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js')
  const reveal = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target) }
  }), { rootMargin: '0px 0px -10% 0px' })
  sections.forEach(s => reveal.observe(s))
}

if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id))
  }), { rootMargin: '-40% 0px -55% 0px' })
  sections.forEach(s => spy.observe(s))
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
