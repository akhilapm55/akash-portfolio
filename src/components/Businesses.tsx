import { flagship, ventures } from '../data/site'
import { fadeIn, riseUp, scaleIn } from '../lib/motion'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'
import { SectionLabel, SplitLines } from './ui/Text'
import { BusinessCard, FeaturedBusinessCard } from './BusinessCard'

/**
 * The agency first, at full width, then the owned ventures. The two groups are
 * separated by their own headings so a visitor can never mistake an owned
 * venture for a client Parakku manages.
 */
export function Businesses() {
  return (
    <section id="businesses" className="section shell">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Reveal variants={fadeIn}>
            <SectionLabel>Businesses</SectionLabel>
          </Reveal>
          <SplitLines
            as="h2"
            className="t-h2 mt-7"
            lines={[
              <>Businesses</>,
              <>
                I’ve <span className="type-bold">built.</span>
              </>,
            ]}
          />
        </div>

        <Reveal variants={fadeIn} className="max-w-sm">
          <p className="t-body text-ink/68">
            One agency and three owned ventures — built and operated directly, alongside the client
            work.
          </p>
        </Reveal>
      </div>

      {/* ---- The agency ---------------------------------------------- */}
      <Reveal variants={scaleIn} className="mt-14">
        <FeaturedBusinessCard business={flagship} />
      </Reveal>

      {/* ---- Owned ventures ------------------------------------------ */}
      <div className="mt-20">
        <Reveal variants={fadeIn} className="flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="type-thin text-[clamp(1.5rem,2.8vw,2.2rem)] leading-none">Owned Ventures</h3>
          <p className="t-label max-w-md text-warm">
            Businesses Akash owns and runs — not client accounts
          </p>
        </Reveal>

        <div className="rule mt-6" />

        <RevealGroup gap={0.11} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ventures.map((v) => (
            <RevealItem key={v.slug} variants={riseUp} className="h-full">
              <BusinessCard business={v} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
