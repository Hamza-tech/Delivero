import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../lib/motion'
import Reveal from './Reveal'
import riderImage from '../assets/rider.png'

const notifications = [
  { title: 'New order assigned', body: 'Pickup at Cafe Lumen · 0.8 km', tone: 'bg-accent text-canvas' },
  { title: 'Route optimized', body: '3 stops resequenced · -6 min', tone: 'bg-emerald-400 text-canvas' },
  { title: 'Delivered', body: 'Proof captured · tip $4.20', tone: 'bg-white text-canvas' },
]

const features = [
  { title: 'Turn-by-turn routing', body: 'Optimized multi-stop navigation that re-plans live.' },
  { title: 'One-tap actions', body: 'Accept, navigate, and confirm without leaving the road.' },
  { title: 'Instant notifications', body: 'New orders and route changes surface the moment they happen.' },
  { title: 'Earnings clarity', body: 'Live shift earnings, tips, and incentives, always visible.' },
]

function AppFeatures() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setActive((v) => (v + 1) % notifications.length), 2600)
    return () => clearInterval(id)
  }, [reduce])

  return (
    <section id="app" className="relative scroll-mt-24 border-t border-line py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal direction="right" className="lg:order-2">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="h-px w-6 bg-accent" />
            Driver App
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Built for the road, not the desk
          </h2>
          <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-zinc-400">
            Every shift runs through one focused app — clear instructions, smart routes, and the
            controls couriers actually need, exactly when they need them.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {features.map((f, i) => (
              <Reveal as="div" key={f.title} delay={i * 0.08} className="rounded-2xl border border-line bg-white/[0.03] p-4 transition-colors duration-200 hover:bg-white/[0.06]">
                <p className="font-medium text-white">{f.title}</p>
                <p className="mt-1 text-sm text-zinc-400">{f.body}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal direction="left" delay={0.1} className="lg:order-1">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="pointer-events-none absolute -inset-10 rounded-full bg-accent/10 blur-3xl" />

            <motion.div
              animate={reduce ? {} : { y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative mx-auto aspect-[9/19] w-[280px] overflow-hidden rounded-[2.75rem] border-[6px] border-surface2 bg-surface shadow-elevate"
            >
              <img src={riderImage} alt="Delivero driver app." className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent" />
              <div className="absolute left-1/2 top-3 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/40" />
              <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/75 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/55 p-3 backdrop-blur-md">
                <p className="text-xs text-zinc-300">Next drop</p>
                <p className="font-mono text-sm font-medium text-white">Rua Augusta 24 · 4 min</p>
              </div>
            </motion.div>

            <div className="pointer-events-none absolute -right-3 top-12 w-56 sm:-right-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-canvas/95 p-3 shadow-elevate backdrop-blur-md"
                >
                  <span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full ${notifications[active].tone}`}>
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                      <path d="M5 12l4 4L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-medium text-white">{notifications[active].title}</p>
                    <p className="mt-0.5 text-xs text-zinc-400">{notifications[active].body}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <motion.div
              animate={reduce ? {} : { y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-3 bottom-24 rounded-2xl border border-line bg-canvas/90 px-3 py-2 shadow-elevate backdrop-blur-md sm:-left-8"
            >
              <p className="text-[0.65rem] text-zinc-500">Shift earnings</p>
              <p className="font-mono text-sm font-semibold text-accent">$142.80</p>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default AppFeatures
