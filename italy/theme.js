// Light or dark follows the system until the visitor picks one with the button.
const root = document.documentElement
const toggle = document.querySelector('.theme')
if (toggle) {
  const system = matchMedia('(prefers-color-scheme: dark)')
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : system.matches
  const sync = () => {
    toggle.setAttribute('aria-pressed', isDark())
    document.querySelector('meta[name="theme-color"]').content = isDark() ? '#0a0c12' : '#faf9f5'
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
