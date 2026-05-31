import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, viewportOnce, EASE } from '../lib/motion'
import Reveal from './Reveal'
import CountUp from './CountUp'

const stats = [
  { to: 12408, label: 'Orders today', accent: true },
  { to: 97.3, decimals: 1, suffix: '%', label: 'On-time rate' },
  { to: 1284, label: 'Active drivers' },
  { to: 8.2, decimals: 1, prefix: '+', suffix: '%', label: 'Week over week' },
]

const bars = [42, 58, 35, 72, 64, 88, 54, 76, 61, 90]

const progress = [
  { label: 'Fleet utilization', value: 86 },
  { label: 'First-attempt success', value: 94 },
  { label: 'Customer satisfaction', value: 91 },
]

function Analytics() {
  return (
    <section id="analytics" className="relative scroll-mt-24 border-t border-line py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="h-px w-6 bg-accent" />
            Analytics
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Decisions backed by live numbers
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-zinc-400">
            Every metric that matters, updating in real time — so the right call is always obvious.
          </p>
        </Reveal>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              className="rounded-2xl border border-line bg-surface p-6 shadow-inset1 transition-transform duration-300 hover:-translate-y-1"
            >
              <p className={`font-display text-3xl font-bold sm:text-4xl ${s.accent ? 'text-accent' : 'text-white'}`}>
                <CountUp to={s.to} decimals={s.decimals ?? 0} prefix={s.prefix ?? ''} suffix={s.suffix ?? ''} />
              </p>
              <p className="mt-2 text-sm text-zinc-500">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
          <Reveal direction="right" className="rounded-[1.75rem] border border-line bg-surface p-6 shadow-elevate">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-500">Throughput · last 10 weeks</p>
                <p className="font-display text-2xl font-bold text-white">
                  <CountUp to={92480} /> orders
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-emerald-400" /> Trending up
              </span>
            </div>
            <div className="mt-6 flex h-40 items-end gap-2 sm:gap-3">
              {bars.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.7, delay: i * 0.05, ease: EASE }}
                  style={{ height: `${h}%`, transformOrigin: 'bottom' }}
                  className={`flex-1 rounded-md ${i === bars.length - 1 ? 'bg-accent' : 'bg-white/10'}`}
                />
              ))}
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1} className="rounded-[1.75rem] border border-line bg-surface p-6 shadow-elevate">
            <p className="text-sm text-zinc-500">Operational health</p>
            <div className="mt-6 space-y-5">
              {progress.map((p, i) => (
                <div key={p.label}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-zinc-300">{p.label}</span>
                    <span className="font-mono text-white">
                      <CountUp to={p.value} suffix="%" />
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${p.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: 0.2 + i * 0.15, ease: EASE }}
                      className="h-full rounded-full bg-gradient-to-r from-accent-deep to-accent"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Analytics
