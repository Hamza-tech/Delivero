import { motion } from 'framer-motion'
import Reveal from './Reveal'

const timeline = [
  { t: '09:41', label: 'Order confirmed', done: true },
  { t: '09:46', label: 'Courier assigned', done: true },
  { t: '09:58', label: 'Picked up', done: true },
  { t: '10:12', label: 'Out for delivery', done: false },
]

function Tracking() {
  return (
    <section id="tracking" className="relative scroll-mt-24 border-t border-line py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="h-px w-6 bg-accent" />
            Tracking
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Every order, visible from confirmation to doorstep
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-zinc-400">
            Precise live location, accurate ETAs, and a clean status timeline — for your team and
            your customers alike.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <Reveal direction="up" className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-elevate">
            <div className="absolute inset-0 bg-grid-faint [background-size:32px_32px] opacity-50" />
            <svg viewBox="0 0 400 280" className="relative h-full w-full" role="img" aria-label="Live delivery route map">
              <defs>
                <linearGradient id="route-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFC53D" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
              </defs>

              <path id="dv-route" d="M48 232 C 120 200, 110 120, 190 130 S 300 120, 352 56"
                fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="10" strokeLinecap="round" />
              <motion.path
                d="M48 232 C 120 200, 110 120, 190 130 S 300 120, 352 56"
                fill="none" stroke="url(#route-grad)" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 8"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              />

              <circle cx="48" cy="232" r="6" fill="#fff" />
              <circle cx="352" cy="56" r="7" fill="#FFB020" />
              <circle cx="352" cy="56" r="7" fill="none" stroke="#FFB020" strokeWidth="2">
                <animate attributeName="r" values="7;16;7" dur="2.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.9;0;0.9" dur="2.4s" repeatCount="indefinite" />
              </circle>

              <g>
                <circle r="5" fill="#0A0A0C" stroke="#FFB020" strokeWidth="3" />
                <animateMotion dur="6s" repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
                  <mpath href="#dv-route" />
                </animateMotion>
              </g>
            </svg>

            <div className="absolute right-4 top-4 rounded-2xl border border-line bg-canvas/90 px-4 py-3 shadow-elevate backdrop-blur-md">
              <p className="text-[0.65rem] uppercase tracking-wider text-zinc-500">Arriving in</p>
              <p className="font-display text-2xl font-bold text-accent">06:42</p>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1} className="rounded-[1.75rem] border border-line bg-surface p-6 shadow-elevate">
            <p className="text-sm font-medium text-white">Order #DV-4821</p>
            <ol className="mt-5 space-y-5">
              {timeline.map((step, i) => (
                <li key={step.label} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className={`grid h-6 w-6 place-items-center rounded-full ${step.done ? 'bg-accent text-canvas' : 'border border-line text-zinc-500'}`}>
                      {step.done ? (
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                          <path d="M5 12l4 4L19 7" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                        <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-accent" />
                      )}
                    </span>
                    {i < timeline.length - 1 && <span className="mt-1 w-px flex-1 bg-line" />}
                  </div>
                  <div className="pb-1">
                    <p className={`text-sm font-medium ${step.done ? 'text-white' : 'text-zinc-300'}`}>{step.label}</p>
                    <p className="font-mono text-xs text-zinc-500">{step.t}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Tracking
