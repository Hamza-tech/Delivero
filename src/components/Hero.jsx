import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { EASE } from '../lib/motion'
import CountUp from './CountUp'
import LogisticsMap from './LogisticsMap'
import s5Image from '../assets/s-5.png'

const kpis = [
  { to: 2.4, decimals: 1, suffix: 'M', label: 'deliveries / month' },
  { to: 47, suffix: 's', label: 'avg dispatch time' },
  { to: 180, suffix: '+', label: 'cities live' },
  { to: 99.3, decimals: 1, suffix: '%', label: 'on-time rate' },
]

const wordReveal = {
  hidden: { y: '110%' },
  show: (i) => ({ y: '0%', transition: { duration: 0.8, delay: 0.1 + i * 0.08, ease: EASE } }),
}

const line1 = ['Move', 'every', 'order']
const line2 = ['at', 'the', 'speed', 'of', 'now']

function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const mapY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140])
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden pt-28">
      <motion.div style={{ y: mapY, opacity: fade }} className="pointer-events-none absolute inset-0 opacity-70">
        <LogisticsMap />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:52px_52px] mask-fade-y opacity-40" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-radial-amber" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300"
          >
            <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-accent" />
            The operating layer for delivery
          </motion.span>

          <h1 className="mt-5 font-display text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {[line1, line2].map((line, li) => (
              <span key={li} className="block overflow-hidden py-[0.04em]">
                <span className="flex flex-wrap gap-x-[0.25em]">
                  {line.map((word, wi) => (
                    <motion.span
                      key={word + wi}
                      custom={li * 4 + wi}
                      variants={wordReveal}
                      initial="hidden"
                      animate="show"
                      className={`inline-block ${li === 1 && word === 'now' ? 'bg-gradient-to-r from-accent-soft to-accent bg-clip-text text-transparent' : ''}`}
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5, ease: EASE }}
            className="mt-6 max-w-[52ch] text-lg leading-relaxed text-zinc-400"
          >
            Dispatch, driver tools, and live tracking working as one fluid system — from the moment
            an order lands to the moment it reaches the door.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.6, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#services"
              className="group relative inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-canvas shadow-glow transition duration-200 hover:bg-accent-soft active:scale-[0.97]"
            >
              Explore the platform
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-white/10 active:scale-[0.97]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch demo
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.72, ease: EASE }}
            className="mt-12 grid max-w-xl grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 sm:grid-cols-4"
          >
            {kpis.map((k) => (
              <div key={k.label}>
                <dt className="font-display text-2xl font-bold text-white sm:text-3xl">
                  <CountUp to={k.to} decimals={k.decimals ?? 0} suffix={k.suffix} />
                </dt>
                <dd className="mt-1 text-xs text-zinc-500">{k.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          className="relative hidden lg:block"
        >
          <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-accent/10 blur-3xl" />
          <motion.div
            animate={reduce ? {} : { y: [0, -14, 0], rotate: [0, -0.6, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={reduce ? {} : { scale: 1.02 }}
            className="relative overflow-hidden rounded-[2rem] border border-line bg-surface shadow-elevate shadow-inset1"
          >
            <img src={s5Image} alt="Delivero app screens." className="w-full object-cover" loading="eager" />
            <div className="pointer-events-none absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.08),transparent)] bg-[length:220%_100%]" />
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#services"
        style={{ opacity: fade }}
        className="absolute inset-x-0 bottom-6 mx-auto flex w-fit flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-500"
      >
        Scroll
        <span className="flex h-8 w-5 justify-center rounded-full border border-line pt-1.5">
          <motion.span
            animate={reduce ? {} : { y: [0, 8, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1 rounded-full bg-accent"
          />
        </span>
      </motion.a>
    </section>
  )
}

export default Hero
