import Reveal from './Reveal'
import deliveroVideo from '../assets/delivero.mp4'

function VideoShowcase() {
  return (
    <section id="demo" className="relative scroll-mt-24 border-t border-line py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="h-px w-6 bg-accent" />
            See it in motion
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Delivero, end to end
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-zinc-400">
            Watch the full journey — from order to doorstep — move as one fluid system.
          </p>
        </Reveal>

        <Reveal direction="up" delay={0.1} className="relative mt-12">
          <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-accent/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface shadow-elevate shadow-inset1">
            <div className="pointer-events-none absolute inset-0 z-10 rounded-[2rem] ring-1 ring-inset ring-white/5" />
            <video
              className="aspect-video w-full object-cover"
              src={deliveroVideo}
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default VideoShowcase
