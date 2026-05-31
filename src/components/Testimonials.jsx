import Reveal from './Reveal'

const testimonials = [
  { quote: 'Dispatch that used to take three dashboards now happens on one screen. Our exception rate dropped overnight.', name: 'Marco Devlin', role: 'Head of Ops, NorthBound' },
  { quote: 'The live tracking alone cut our support tickets nearly in half. Customers stopped asking where their order was.', name: 'Aïcha Benali', role: 'COO, Mercato' },
  { quote: 'We scaled through a holiday peak with zero downtime. Delivero just held — no drama, no firefighting.', name: 'Sofia Marchetti', role: 'VP Logistics, Cargolux' },
  { quote: 'Drivers actually like the app. Routes make sense, payouts are clear, and onboarding is a single afternoon.', name: 'Daniel Okonkwo', role: 'Fleet Lead, Switchyard' },
  { quote: 'The analytics turned gut decisions into obvious ones. We rebalance regions before problems ever surface.', name: 'Priya Raghavan', role: 'Director, FleetOS' },
]

function Card({ t }) {
  return (
    <figure className="w-[340px] shrink-0 rounded-2xl border border-line bg-surface p-6 shadow-inset1 transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.02]">
      <div className="flex gap-1 text-accent">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path d="M12 2l2.9 6.26L21.5 9.27l-4.75 4.43 1.18 6.55L12 17.1l-5.93 3.15 1.18-6.55L2.5 9.27l6.6-1.01L12 2z" />
          </svg>
        ))}
      </div>
      <blockquote className="mt-4 text-sm leading-relaxed text-zinc-300">“{t.quote}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-accent/15 font-display text-sm font-bold text-accent">
          {t.name.charAt(0)}
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-medium text-white">{t.name}</span>
          <span className="block text-xs text-zinc-500">{t.role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

function Testimonials() {
  const loop = [...testimonials, ...testimonials]

  return (
    <section className="relative scroll-mt-24 border-t border-line py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="h-px w-6 bg-accent" />
            Testimonials
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Operations teams move faster on Delivero
          </h2>
        </Reveal>
      </div>

      <div className="group/marquee relative mt-14 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-canvas to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-canvas to-transparent" />
        <div className="flex w-max gap-5 animate-marquee group-hover/marquee:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <Card key={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
