import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'

const trustedBy = ['NorthBound', 'Cargolux', 'FleetOS', 'Mercato', 'Switchyard', 'Portly']

const services = [
  {
    title: 'Smart dispatch',
    body: 'Auto-assign every order to the best-positioned courier in milliseconds.',
    icon: 'M3 13l2-5h9l3 5M5 13h14l-1.2 5.4A2 2 0 0 1 15.85 20H8.15a2 2 0 0 1-1.95-1.6L5 13Z',
  },
  {
    title: 'Route optimization',
    body: 'Multi-stop routes that re-plan live as traffic and demand shift.',
    icon: 'M5 19V5m0 0 4 4m-4-4-4 4M19 5v14m0 0 4-4m-4 4-4-4',
  },
  {
    title: 'Proof of delivery',
    body: 'Photo, signature, and geo-stamp captured at every drop-off.',
    icon: 'M5 12l4 4L19 7',
  },
  {
    title: 'Fleet telemetry',
    body: 'Live vehicle health, location, and capacity across the whole network.',
    icon: 'M12 3a9 9 0 1 0 9 9M12 7v5l3 3',
  },
]

const featureRows = [
  {
    eyebrow: 'For operations',
    title: 'Run the whole network from one screen',
    body: 'Balance load, resolve exceptions, and rebalance dispatch without touching a spreadsheet. Delivero keeps every order moving.',
    points: ['Live exception alerts', 'Demand heatmaps', 'SLA monitoring'],
  },
  {
    eyebrow: 'For scale',
    title: 'Built to handle peak without breaking',
    body: 'From a hundred orders to a hundred thousand, the same fluid system holds — fast, reliable, and predictable under pressure.',
    points: ['Elastic dispatch', 'Zero-downtime peaks', 'Regional failover'],
  },
]

function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            Trusted by modern logistics teams
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {trustedBy.map((name) => (
              <span key={name} className="font-display text-lg font-semibold text-zinc-600 transition-colors duration-300 hover:text-zinc-300">
                {name}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="mx-auto mt-20 max-w-2xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="h-px w-6 bg-accent" />
            The platform
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Everything delivery needs, in one fluid system
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((s) => (
            <motion.div key={s.title} variants={fadeUp}>
              <SpotlightCard className="h-full rounded-2xl border border-line bg-surface p-6 shadow-inset1">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent transition-transform duration-300 group-hover/spot:scale-110">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                    <path d={s.icon} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.body}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-24 space-y-20">
          {featureRows.map((row, i) => (
            <div key={row.title} className="grid items-center gap-10 lg:grid-cols-2">
              <Reveal direction={i % 2 === 0 ? 'right' : 'left'} className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{row.eyebrow}</p>
                <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{row.title}</h3>
                <p className="mt-4 max-w-[52ch] text-zinc-400">{row.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {row.points.map((p) => (
                    <li key={p} className="rounded-full border border-line bg-white/5 px-3 py-1.5 text-sm text-zinc-300">{p}</li>
                  ))}
                </ul>
              </Reveal>

              <Reveal direction={i % 2 === 0 ? 'left' : 'right'} delay={0.1} className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-elevate">
                  <div className="absolute inset-0 bg-grid-faint [background-size:30px_30px] opacity-50" />
                  <div className="absolute inset-0 bg-radial-amber opacity-50" />
                  <div className="absolute inset-0 grid place-items-center p-8">
                    <div className="w-full max-w-sm rounded-2xl border border-line bg-canvas/70 p-5 backdrop-blur-md">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-zinc-500">Network status</span>
                        <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                          <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-emerald-400" /> Operational
                        </span>
                      </div>
                      <div className="mt-4 space-y-3">
                        {[78, 92, 64].map((w, k) => (
                          <div key={k}>
                            <div className="h-2 overflow-hidden rounded-full bg-white/10">
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${w}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.2 + k * 0.15, ease: [0.16, 1, 0.3, 1] }}
                                className="h-full rounded-full bg-gradient-to-r from-accent-deep to-accent"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
