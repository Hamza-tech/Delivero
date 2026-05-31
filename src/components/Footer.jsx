import Reveal from './Reveal'
import { navSections } from '../lib/nav'

const columns = [
  { title: 'Platform', links: navSections.map((s) => s.label) },
  { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
  { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Cookies'] },
]

const socials = [
  { name: 'X', path: 'M4 4l16 16M20 4 4 20' },
  { name: 'LinkedIn', path: 'M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 17v-7' },
  { name: 'GitHub', path: 'M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.5 11.5 0 0 0-6 0C7.3 2 6.3 2.3 6.3 2.3a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 5 8.7c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V20' },
]

function Footer() {
  return (
    <footer className="border-t border-line">
      <Reveal as="div" className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <a href="#top" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-canvas">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                <path d="M3 13l2-5h9l3 5M5 13h14l-1.2 5.4A2 2 0 0 1 15.85 20H8.15a2 2 0 0 1-1.95-1.6L5 13Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-white">Delivero</span>
          </a>
          <p className="mt-4 max-w-xs text-sm text-zinc-500">
            The operating layer for modern delivery logistics.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map((s) => (
              <a key={s.name} href="#top" aria-label={s.name}
                className="grid h-9 w-9 place-items-center rounded-lg border border-line text-zinc-400 transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                  <path d={s.path} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-semibold text-white">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#top" className="text-sm text-zinc-500 transition-colors duration-200 hover:text-accent">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-zinc-600 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Delivero. A portfolio concept.</p>
          <p className="font-mono">Built with React · Tailwind · Framer Motion</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
