import Reveal from './Reveal'

const badges = [
  { caption: 'Download on the', label: 'App Store' },
  { caption: 'Get it on', label: 'Google Play' },
  { caption: 'Explore it on', label: 'AppGallery' },
]

function CTA() {
  return (
    <section className="relative scroll-mt-24 px-4 py-24 sm:px-6 sm:py-28">
      <Reveal direction="up" className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.25rem] border border-accent/25 bg-surface px-6 py-16 text-center shadow-elevate sm:px-12">
        <div className="pointer-events-none absolute inset-0 bg-radial-amber opacity-90" />
        <div className="pointer-events-none absolute inset-0 animate-shimmer bg-[linear-gradient(110deg,transparent,rgba(255,176,32,0.18),transparent)] bg-[length:220%_100%]" />
        <div className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-[120%] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold tracking-tight text-white text-balance sm:text-5xl">
            Put your whole delivery operation in one place
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-zinc-400">
            Download the app and feel logistics that finally moves at your pace.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            {badges.map((b) => (
              <button key={b.label} type="button"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-left text-canvas transition duration-200 hover:-translate-y-0.5 active:scale-[0.97]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M15.08 4.54c.79-.96 1.32-2.27 1.18-3.54-1.14.08-2.5.76-3.31 1.72-.73.84-1.36 2.2-1.19 3.49 1.27.1 2.54-.65 3.32-1.67ZM18.24 12.61c.03-2.7 2.2-4 2.3-4.06-1.25-1.82-3.2-2.07-3.88-2.1-1.63-.18-3.22.98-4.05.98-.85 0-2.13-.95-3.5-.92-1.79.03-3.46 1.06-4.38 2.67-1.89 3.28-.48 8.1 1.33 10.73.88 1.29 1.93 2.72 3.33 2.67 1.34-.06 1.84-.86 3.46-.86 1.61 0 2.06.86 3.49.83 1.45-.02 2.36-1.3 3.24-2.6 1.02-1.47 1.43-2.92 1.45-2.99Z" />
                </svg>
                <span className="leading-tight">
                  <span className="block text-[0.6rem] font-medium uppercase tracking-wide text-zinc-500">{b.caption}</span>
                  <span className="block text-sm font-semibold">{b.label}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default CTA
