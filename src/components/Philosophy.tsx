import { agency, principles } from '../data/site'
import { fadeIn, riseUp } from '../lib/motion'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'
import { SectionLabel, SplitLines } from './ui/Text'

/**
 * High-contrast break in the page. The three words are Parakku's own stated
 * operating methodology, so the section is the philosophy rather than a
 * restatement of it.
 */
export function Philosophy() {
  return (
    <section className="grain grain-light relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 size-[34rem] rounded-full bg-accent/10 blur-[140px]"
      />

      <div className="section shell relative">
        <Reveal variants={fadeIn}>
          <SectionLabel tone="paper">Operating Methodology</SectionLabel>
        </Reveal>

        <SplitLines
          as="h2"
          className="t-h1 mt-8 max-w-[13ch]"
          lines={[
            <>
              {agency.methodology[0]}.
            </>,
            <>
              <span className="type-bold text-accent-soft">{agency.methodology[1]}.</span>
            </>,
            <>
              {agency.methodology[2]}.
            </>,
          ]}
        />

        <Reveal variants={fadeIn}>
          <p className="t-lead mt-10 max-w-2xl text-paper/68">
            Three moves, always in that order. Most local businesses do not need more marketing —
            they need less noise, a system that holds, and only then, volume.
          </p>
        </Reveal>

        <RevealGroup as="ol" gap={0.12} className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-paper/12 bg-paper/12 md:grid-cols-3">
          {principles.map((p) => (
            <RevealItem
              key={p.n}
              as="li"
              variants={riseUp}
              className="group relative flex flex-col gap-5 bg-ink p-7 transition-colors duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-charcoal sm:p-9"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="t-label t-mono text-accent">{p.n}</span>
                <span
                  aria-hidden
                  className="h-px w-8 origin-right scale-x-0 bg-accent transition-transform duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:origin-left group-hover:scale-x-100"
                />
              </div>

              <h3 className="type-thin text-[clamp(1.6rem,2.6vw,2.1rem)] leading-none">{p.title}</h3>
              <p className="t-body text-paper/65">{p.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
