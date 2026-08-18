import { agency, identity } from '../data/site'
import { fadeIn, riseUp, slideLeft } from '../lib/motion'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'
import { SectionLabel, SplitLines } from './ui/Text'

/**
 * The editorial statement that follows the hero — one large idea, set in the
 * founder's own positioning, then the agency in a single paragraph.
 */
export function FounderIntro() {
  return (
    <section id="intro" className="section shell">
      <Reveal variants={fadeIn}>
        <SectionLabel>Introduction</SectionLabel>
      </Reveal>

      <SplitLines
        as="h2"
        className="t-h1 mt-8 max-w-[16ch]"
        lines={[
          <>Structured,</>,
          <>
            <span className="type-bold text-accent">digital-first</span> growth
          </>,
          <>for traditional</>,
          <>business.</>,
        ]}
      />

      <div className="mt-14 grid gap-x-14 gap-y-10 md:grid-cols-12">
        <Reveal variants={slideLeft} className="md:col-span-7 md:col-start-6">
          <p className="t-body max-w-[58ch] text-ink/72">{agency.intro}</p>

          <p className="t-body mt-6 max-w-[58ch] text-ink/72">
            {identity.name} founded {agency.name} in {identity.locationShort} in {identity.since}.
            The work is deliberately unglamorous: give an established local business the positioning,
            the systems and the paid media discipline that larger brands take for granted.
          </p>
        </Reveal>
      </div>

      {/* Methodology rail — the agency's own three words. */}
      <RevealGroup
        as="ul"
        gap={0.1}
        className="mt-16 grid grid-cols-1 border-t border-ink/12 sm:grid-cols-3"
      >
        {agency.methodology.map((word, i) => (
          <RevealItem
            key={word}
            as="li"
            variants={riseUp}
            className="group flex items-baseline gap-4 border-b border-ink/12 py-6 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:pr-6 sm:[&:not(:first-child)]:pl-6"
          >
            <span className="t-label t-mono text-accent">0{i + 1}</span>
            <span className="type-thin text-[clamp(1.6rem,3.4vw,2.6rem)] leading-none">{word}.</span>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  )
}
