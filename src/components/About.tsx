import { agency, founder, identity } from '../data/site'
import { fadeIn, riseUp, slideLeft } from '../lib/motion'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'
import { SectionLabel, SplitLines } from './ui/Text'
import { Figure } from './ui/Figure'

/** Editorial split: portrait held on the left, the biography set on the right. */
export function About() {
  return (
    <section id="about" className="section bg-paper-2">
      <div className="shell grid items-start gap-x-14 gap-y-12 lg:grid-cols-12">
        {/* ---- Portrait ---------------------------------------------- */}
        <div className="lg:col-span-5">
          <div className="group relative">
            <Figure
              media="founder-lifestyle"
              alt={`${identity.name} at work in ${identity.locationShort}`}
              ratio="3 / 4"
              parallax={7}
              className="rounded-[1.75rem]"
              slotNote="Lifestyle portrait — on location, working"
            />

            <Reveal
              variants={fadeIn}
              className="absolute -right-3 bottom-8 hidden origin-right md:block"
            >
              <div className="rounded-2xl border border-ink/10 bg-paper px-5 py-4 shadow-[0_18px_50px_-24px_rgba(11,11,12,0.45)]">
                <span className="t-label t-mono block text-accent">Est. {identity.since}</span>
                <span className="t-label mt-2 block text-warm">{identity.locationShort}</span>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ---- Biography --------------------------------------------- */}
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal variants={fadeIn}>
            <SectionLabel>The Founder</SectionLabel>
          </Reveal>

          <SplitLines
            as="h2"
            className="t-h2 mt-7 max-w-[15ch]"
            lines={[
              <>The person behind</>,
              <>
                the <span className="type-bold">businesses.</span>
              </>,
            ]}
          />

          <RevealGroup className="mt-8 flex flex-col gap-5" gap={0.09}>
            {founder.paragraphs.map((p) => (
              <RevealItem key={p} variants={slideLeft}>
                <p className="t-body max-w-[56ch] text-ink/72">{p}</p>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* Credentials */}
          <RevealGroup as="ul" className="mt-10 grid gap-px bg-ink/12 sm:grid-cols-2">
            {founder.credentials.map((c) => (
              <RevealItem key={c.label} as="li" variants={riseUp} className="bg-paper-2 py-4 sm:px-5 sm:first:pl-0">
                <span className="t-label block text-warm">{c.label}</span>
                <span className="mt-2 block text-[0.95rem] font-medium tracking-tight">
                  {c.value}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>

          {/* Signature mark */}
          <Reveal variants={fadeIn} className="mt-11">
            <div className="inline-flex flex-col gap-2">
              <span className="type-bold text-[clamp(1.5rem,3vw,2.1rem)] leading-none text-ink/85">
                {identity.name}
              </span>
              <svg
                aria-hidden
                viewBox="0 0 220 12"
                className="h-3 w-52 text-accent"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              >
                <path d="M2 8.5c34-6 68-8 104-5 30 2.5 58 5.5 87 1.5" />
              </svg>
              <span className="t-label mt-1 text-warm">
                {identity.role}, {agency.name}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
