import riderImage from '../assets/rider.png'
import merchantsImage from '../assets/merchants.png'
import careersImage from '../assets/careers.png'
import Reveal from './Reveal'

const opportunityItems = [
  { id: 'riders', title: 'Riders', body: 'Flexible shifts, clear routes, fair pay.', image: riderImage, alt: 'Delivery rider.' },
  { id: 'merchants', title: 'Merchants', body: 'Reach more customers, fulfil faster.', image: merchantsImage, alt: 'Merchant preparing food.' },
  { id: 'career', title: 'Career', body: 'Build the future of logistics with us.', image: careersImage, alt: 'Delivero team member.' },
]

function OpportunityShowcase() {
  return (
    <section id="opportunity" className="relative scroll-mt-24 border-t border-line py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="h-px w-6 bg-accent" />
            Join Delivero
          </p>
          <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            There&apos;s a place for everyone
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {opportunityItems.map((item, i) => (
            <Reveal as="article" key={item.id} delay={i * 0.1}
              className="group/card relative flex min-h-[300px] flex-col items-center justify-end overflow-hidden rounded-[1.75rem] border border-line bg-surface px-5 pb-8 pt-16 text-center transition-colors duration-500 md:min-h-[440px]">
              <div className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:opacity-100">
                <div className="absolute inset-x-0 top-0 h-[58%] overflow-hidden rounded-b-[5.8rem]">
                  <img src={item.image} alt={item.alt} loading="lazy"
                    className="absolute inset-x-0 top-0 h-[172.5%] w-full scale-105 object-cover object-center transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-100" />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-[44%] overflow-hidden rounded-t-[5.8rem]">
                  <img src={item.image} alt="" loading="lazy"
                    className="absolute inset-x-0 bottom-0 h-[227.3%] w-full scale-105 object-cover object-center transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-100" />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-[64%] bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-canvas transition-transform duration-300 group-hover/card:scale-110">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">{item.title}</h3>
                <p className="mt-2 max-w-[24ch] text-sm text-zinc-400 transition-colors duration-300 group-hover/card:text-zinc-200">{item.body}</p>
                <button type="button"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-accent hover:text-canvas active:scale-[0.97]">
                  Read more
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
                    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OpportunityShowcase
