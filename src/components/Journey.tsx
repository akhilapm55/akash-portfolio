import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { journey } from '../data/site'
import { fadeIn, slideLeft } from '../lib/motion'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'
import { SectionLabel, SplitLines } from './ui/Text'

/**
 * Vertical timeline. The rule draws itself down the page as you scroll.
 * Markers are years only where the client has confirmed a year — undated
 * milestones carry a phase label instead of an invented date.
 */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion() ?? false

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 65%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 30, mass: 0.4 })

  return (
    <section id="journey" className="section shell">
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Reveal variants={fadeIn}>
              <SectionLabel>Journey</SectionLabel>
            </Reveal>

            <SplitLines
              as="h2"
              className="t-h2 mt-7"
              lines={[
                <>From two</>,
                <>
                  people to <span className="type-bold">this.</span>
                </>,
              ]}
            />

            <Reveal variants={fadeIn}>
              <p className="t-body mt-6 max-w-sm text-ink/68">
                Parakku is young. The milestones below are the confirmed ones — nothing rounded up,
                nothing back-dated.
              </p>
            </Reveal>
          </div>
        </div>

        {/* ---- Timeline ------------------------------------------------ */}
        <div ref={ref} className="relative lg:col-span-7 lg:col-start-6">
          {/* Static rail + drawn progress */}
          <div aria-hidden className="absolute bottom-0 left-0 top-2 w-px bg-ink/12" />
          <motion.div
            aria-hidden
            className="absolute bottom-0 left-0 top-2 w-px origin-top bg-accent"
            style={{ scaleY: reduced ? 1 : progress }}
          />

          <RevealGroup as="ol" gap={0.1} className="flex flex-col">
            {journey.map((m) => (
              <RevealItem
                key={m.title}
                as="li"
                variants={slideLeft}
                className="group relative pb-12 pl-8 last:pb-0 sm:pl-12"
              >
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 size-2.5 -translate-x-1/2 rounded-full border border-paper bg-ink transition-colors duration-500 group-hover:bg-accent"
                />

                <span className="t-label t-mono block text-accent">{m.marker}</span>
                <h3 className="t-h3 mt-3">{m.title}</h3>
                <p className="t-body mt-3 max-w-[52ch] text-ink/68">{m.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
