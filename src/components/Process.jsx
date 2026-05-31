import { motion } from 'framer-motion'
import { fadeUp, staggerContainer, viewportOnce, EASE } from '../lib/motion'
import Reveal from './Reveal'

const steps = [
  { n: '01', title: 'Order placed', body: 'Checkout pings dispatch the instant it happens.' },
  { n: '02', title: 'Smart dispatch', body: 'The best-positioned courier is assigned automatically.' },
  { n: '03', title: 'In transit', body: 'Live routing adapts to traffic and new pickups.' },
  { n: '04', title: 'Delivered', body: 'Proof of delivery captured and synced instantly.' },
]

function Process() {
  return (
    <section id="process" className="relative scroll-mt-24 border-t border-line py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="h-px w-6 bg-accent" />
            How it works
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            From checkout to doorstep, one continuous flow
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="pointer-events-none absolute inset-x-0 top-5 hidden lg:block">
            <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="h-10 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="proc-line" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#FFC53D" />
                </linearGradient>
              </defs>
              <line x1="125" y1="20" x2="875" y2="20" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
              <motion.line
                x1="125" y1="20" x2="875" y2="20"
                stroke="url(#proc-line)" strokeWidth="2" strokeDasharray="750" strokeDashoffset="750"
                whileInView={{ strokeDashoffset: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 2, ease: EASE }}
              />
              <g>
                <rect x="-7" y="13" width="14" height="14" rx="3" fill="#0A0A0C" stroke="#FFB020" strokeWidth="2" />
                <animateMotion dur="6s" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
                  <mpath href="#proc-path" />
                </animateMotion>
              </g>
              <path id="proc-path" d="M125 20 H875" fill="none" stroke="none" />
            </svg>
          </div>

          <motion.ol
            variants={staggerContainer(0.15)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="relative grid gap-6 lg:grid-cols-4"
          >
            {steps.map((s) => (
              <motion.li key={s.n} variants={fadeUp} className="rounded-2xl border border-line bg-surface p-6 shadow-inset1">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-accent font-display text-sm font-bold text-canvas">
                  {s.n}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.body}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}

export default Process
