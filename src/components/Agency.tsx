import { agency } from '../data/site'
import { fadeIn, riseUp } from '../lib/motion'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'
import { SectionLabel, SplitLines } from './ui/Text'
import { Services } from './Services'
import { ArrowLink } from './ui/Buttons'

/** The agency's own section — what it is, then what it can actually do. */
export function Agency() {
  return (
    <section id="agency" className="section bg-paper-2">
      <div className="shell">
        <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal variants={fadeIn}>
              <SectionLabel>The Agency</SectionLabel>
            </Reveal>

            <SplitLines
              as="h2"
              className="t-h1 mt-8"
              lines={[
                <>Strategy.</>,
                <>
                  <span className="type-bold">Creativity.</span>
                </>,
                <>Performance.</>,
              ]}
            />
          </div>

          <Reveal variants={fadeIn} className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
            <p className="t-body max-w-sm text-ink/70">{agency.intro}</p>
            <div className="mt-6">
              <ArrowLink href="https://parakku.in/" external>
                parakku.in
              </ArrowLink>
            </div>
          </Reveal>
        </div>

        {/* ---- Registered facts ---------------------------------------- */}
        <RevealGroup
          as="ul"
          gap={0.07}
          className="mt-16 grid grid-cols-2 gap-px border-y border-ink/12 bg-ink/12 md:grid-cols-5"
        >
          {agency.facts.map((f) => (
            <RevealItem
              key={f.label}
              as="li"
              variants={fadeIn}
              className="bg-paper-2 px-1 py-6 md:px-5"
            >
              <span className="t-label block text-warm">{f.label}</span>
              <span className="mt-2.5 block text-[0.9rem] font-medium leading-snug tracking-[-0.015em]">
                {f.value}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* ---- Capabilities -------------------------------------------- */}
        <div className="mt-20">
          <Reveal variants={riseUp} className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="type-thin text-[clamp(1.5rem,2.8vw,2.2rem)] leading-none">Capabilities</h3>
            <p className="t-label text-warm">Six disciplines, delivered in-house</p>
          </Reveal>

          <Services />
        </div>
      </div>
    </section>
  )
}
