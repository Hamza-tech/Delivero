import { useEffect, useState } from 'react'
import { navSections } from '../lib/nav'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(navSections[0].id)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    navSections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <nav
        className={`flex w-full max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-5 ${
          scrolled
            ? 'border-line bg-canvas/80 shadow-elevate backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-canvas">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
              <path
                d="M3 13l2-5h9l3 5M5 13h14l-1.2 5.4A2 2 0 0 1 15.85 20H8.15a2 2 0 0 1-1.95-1.6L5 13Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle cx="9" cy="20" r="0.6" fill="currentColor" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">Delivero</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navSections.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  active === item.id ? 'text-white' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {active === item.id && (
                  <span className="absolute inset-0 -z-10 rounded-full bg-white/8 ring-1 ring-white/10" />
                )}
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#app"
            className="hidden rounded-full bg-accent px-4 py-2 text-sm font-semibold text-canvas transition duration-200 hover:bg-accent-soft active:scale-[0.97] sm:inline-flex"
          >
            Get started
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line text-zinc-300 transition hover:text-white active:scale-95 md:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
              <path
                d={isOpen ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'}
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        className={`absolute inset-x-3 top-[4.5rem] overflow-hidden rounded-2xl border border-line bg-canvas/95 backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <ul className="space-y-1 p-3">
          {navSections.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={() => setIsOpen(false)}
                className={`block rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active === item.id ? 'bg-white/8 text-white' : 'text-zinc-300 hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#app"
              onClick={() => setIsOpen(false)}
              className="mt-1 block rounded-xl bg-accent px-4 py-3 text-center text-sm font-semibold text-canvas"
            >
              Get started
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Navbar
