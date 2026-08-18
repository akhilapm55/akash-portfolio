import { clientOverview, clients } from '../data/site'
import { fadeIn, riseUp, scaleIn } from '../lib/motion'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'
import { SectionLabel, SplitLines } from './ui/Text'
import { ClientLogo } from './ui/ClientLogo'

/**
 * The client wall. Each cell shows a real logo once the asset is dropped into
 * src/assets/logos/; until then the client's real name is set as a wordmark.
 * No logo is ever drawn or approximated.
 */
export function Clients() {
  return (
    <section id="clients" className="section shell">
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal variants={fadeIn}>
            <SectionLabel>Client Portfolio</SectionLabel>
          </Reveal>

          <SplitLines
            as="h2"
            className="t-h2 mt-7 max-w-[14ch]"
            lines={[
              <>17+ active monthly</>,
              <>
                retainer <span className="type-bold">clients.</span>
              </>,
            ]}
          />
        </div>

        <Reveal variants={fadeIn} className="lg:col-span-5 lg:col-start-8 lg:self-end">
          <p className="t-body text-ink/70">{clientOverview.body}</p>
        </Reveal>
      </div>

      {/* ---- Sectors -------------------------------------------------- */}
      <RevealGroup as="ul" gap={0.05} className="mt-12 flex flex-wrap gap-2">
        {clientOverview.sectors.map((s) => (
          <RevealItem key={s} as="li" variants={scaleIn}>
            <span className="inline-flex rounded-full border border-ink/15 px-4 py-2 text-[0.75rem] tracking-[0.04em] text-ink/70 transition-colors duration-500 hover:border-accent hover:text-ink">
              {s}
            </span>
          </RevealItem>
        ))}
      </RevealGroup>

      {/* ---- Selected clients ----------------------------------------- */}
      <div className="mt-16">
        <Reveal variants={fadeIn} className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="type-thin text-[clamp(1.4rem,2.4vw,1.9rem)] leading-none">Selected Clients</h3>
          <span className="t-label text-warm">A sample of the current roster</span>
        </Reveal>

        <RevealGroup
          as="ul"
          gap={0.06}
          className="grid gap-px overflow-hidden rounded-[2rem] border border-ink/12 bg-ink/12 sm:grid-cols-2 lg:grid-cols-5"
        >
          {clients.map((c) => (
            <RevealItem
              key={c.name}
              as="li"
              variants={riseUp}
              className="group flex min-h-[11rem] flex-col justify-between gap-4 bg-paper p-6 transition-colors duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-paper-2"
            >
              <span className="t-label text-warm">{c.sector}</span>

              <span className="flex flex-1 items-center justify-center px-1 py-2">
                <ClientLogo name={c.name} logo={c.logo} />
              </span>

              <span className="t-label text-warm opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                {c.note}
              </span>
            </RevealItem>
          ))}

          {/* Full-width closing strip: ten client cells tile the columns exactly
              at every breakpoint, and this row seals the grid underneath them. */}
          <RevealItem
            as="li"
            variants={riseUp}
            className="group flex min-h-[5rem] flex-wrap items-center justify-between gap-x-8 gap-y-3 bg-paper px-6 py-5 transition-colors duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-paper-2 sm:col-span-2 lg:col-span-5"
          >
            <span className="flex items-baseline gap-4">
              <span className="t-label text-warm">And more</span>
              <span className="type-thin text-[clamp(0.9rem,1.2vw,1.1rem)] leading-tight text-ink/45">
                17+ active retainers
              </span>
            </span>
            <a
              href="#contact"
              className="t-label text-accent transition-opacity duration-500 hover:opacity-70"
            >
              Full roster on request
            </a>
          </RevealItem>
        </RevealGroup>

        <Reveal variants={fadeIn}>
          <p className="t-label mt-6 text-warm">
            Client logos are shown where the brand has supplied its assets.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
