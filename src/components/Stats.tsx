import { growthStat, stats } from '../data/site'
import { useCountUp } from '../hooks'
import { fadeIn, riseUp } from '../lib/motion'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'
import { SectionLabel } from './ui/Text'

/**
 * Only figures the client has confirmed. The 2 → 10 team-growth number is set
 * apart so it always reads with its six-month window attached, never as a bare
 * headcount stat.
 */
export function Stats() {
  return (
    <section className="grain grain-light relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-0 size-[30rem] rounded-full bg-accent/10 blur-[130px]"
      />

      <div className="section shell relative">
        <Reveal variants={fadeIn} className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel tone="paper">By the Numbers</SectionLabel>
            <h2 className="type-thin mt-6 text-[clamp(1.75rem,4vw,3rem)] leading-none">
              Traction, as it actually stands.
            </h2>
          </div>
          <p className="t-label max-w-xs text-warm-dark">
            Figures current as reported by the agency
          </p>
        </Reveal>

        <RevealGroup as="ul" gap={0.1} className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-paper/12 bg-paper/12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <RevealItem key={s.label} as="li" variants={riseUp} className="bg-ink px-1 py-8 sm:px-6">
              <StatValue value={s.value} suffix={s.suffix} />
              <span className="mt-4 block text-[0.95rem] font-medium leading-snug tracking-[-0.015em]">
                {s.label}
              </span>
              {s.note && <span className="t-label mt-2 block text-warm-dark">{s.note}</span>}
            </RevealItem>
          ))}
        </RevealGroup>

        {/* ---- Team growth, always with its context --------------------- */}
        <Reveal variants={riseUp}>
          <div className="mt-10 flex flex-col gap-6 rounded-[2rem] border border-paper/15 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="flex items-baseline gap-4">
              <span className="type-thin text-[clamp(2.25rem,6vw,4rem)] leading-none text-paper/45">
                {growthStat.from}
              </span>
              <span aria-hidden className="text-[clamp(1.25rem,3vw,2rem)] text-accent">
                &rarr;
              </span>
              <span className="type-thin text-[clamp(2.25rem,6vw,4rem)] leading-none text-accent">
                {growthStat.to}
              </span>
            </div>

            <div className="sm:text-right">
              <span className="t-label block text-warm-dark">{growthStat.label}</span>
              <p className="mt-2 text-[clamp(1rem,1.6vw,1.2rem)] font-light tracking-[-0.015em] text-paper/85">
                Team grew from {growthStat.from} members to {growthStat.to} {growthStat.window}.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */

function StatValue({ value, suffix }: { value: number; suffix: string }) {
  const { ref, value: current } = useCountUp(value)

  return (
    <span
      ref={ref}
      className="type-thin t-mono block text-[clamp(2.75rem,6vw,4.25rem)] leading-none"
      aria-label={`${value}${suffix}`}
    >
      <span aria-hidden>
        {current}
        <span className="text-accent">{suffix}</span>
      </span>
    </span>
  )
}
