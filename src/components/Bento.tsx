import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";

export default function Bento() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="container-hapi">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
              Why Hikmah Academia
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-tight text-brand-ink md:text-5xl">
              Built Around Your Research
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-6">
          {/* Large feature tile */}
          <Reveal variant="scale" className="md:col-span-4 md:row-span-2">
            <a
              href="/journals"
              className="card-lift group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-[2rem] border border-brand-line/70"
            >
              <img
                src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1400&q=80"
                alt="Open books stacked in warm light"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-transparent" />
              <div className="relative p-9">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                  Multidisciplinary Portfolio
                </p>
                <h3 className="mt-3 max-w-md font-serif text-3xl leading-snug text-white md:text-4xl">
                  A trusted home for high-quality research
                </h3>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                  Browse the journals
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </a>
          </Reveal>

          {/* Stat tiles */}
          <Reveal delay={120} className="md:col-span-2">
            <div className="card-lift flex h-full flex-col justify-between rounded-[2rem] border border-brand-line/70 bg-brand-surface-alt p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
                Peer-Reviewed
              </p>
              <div>
                <CountUp
                  end={14}
                  className="font-serif text-6xl tracking-tight text-brand-ink"
                />
                <p className="mt-1 text-sm font-semibold text-brand-body">
                  active journals
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={240} className="md:col-span-2">
            <div className="card-lift flex h-full flex-col justify-between rounded-[2rem] border border-brand-line/70 bg-brand-tint-blue p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-blue">
                Global Presence
              </p>
              <div>
                <CountUp
                  end={5}
                  className="font-serif text-6xl tracking-tight text-brand-ink"
                />
                <p className="mt-1 text-sm font-semibold text-brand-body">
                  countries — UAE, Malaysia, UK, Saudi Arabia &amp; India
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="md:col-span-2">
            <div className="card-lift flex h-full flex-col justify-between rounded-[2rem] border border-brand-line/70 bg-brand-tint-teal p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-teal">
                Author Services
              </p>
              <div>
                <CountUp
                  end={6}
                  className="font-serif text-6xl tracking-tight text-brand-ink"
                />
                <p className="mt-1 text-sm font-semibold text-brand-body">
                  specialist services, from editing to career strategy
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={240} className="md:col-span-2">
            <div className="card-lift flex h-full flex-col justify-between rounded-[2rem] border border-brand-line/70 bg-brand-tint-amber p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-amber">
                Open Knowledge
              </p>
              <div>
                <p className="font-serif text-6xl tracking-tight text-brand-ink">
                  100%
                </p>
                <p className="mt-1 text-sm font-semibold text-brand-body">
                  open-access publishing platform
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={360} className="md:col-span-2">
            <a
              href="/books"
              className="card-lift group flex h-full flex-col justify-between rounded-[2rem] border border-brand-line/70 bg-brand-tint-rose p-8"
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-rose">
                Beyond Journals
              </p>
              <div>
                <p className="font-serif text-3xl leading-snug tracking-tight text-brand-ink">
                  Scholarly book publishing
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent-rose">
                  Publish a book
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
