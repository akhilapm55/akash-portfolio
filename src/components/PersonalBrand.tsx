import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { getMedia } from '../lib/assets'
import { identity } from '../data/site'
import { fadeIn } from '../lib/motion'
import { Reveal } from './ui/Reveal'
import { SplitLines } from './ui/Text'

/**
 * The magazine moment: one full-bleed frame, the founder's own positioning set
 * as large as it will go. Background art is optional — without it the frame
 * falls back to a graded charcoal field rather than stock photography.
 */
export function PersonalBrand() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion() ?? false
  const src = getMedia('brand-editorial')

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-8%', '8%'])

  return (
    <section
      ref={ref}
      className="grain grain-light relative isolate flex min-h-[82svh] items-center overflow-hidden bg-ink text-paper"
    >
      {/* Background plate */}
      <motion.div aria-hidden className="absolute inset-0 -z-10 gpu" style={{ y, scale: 1.18 }}>
        {src ? (
          <img
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover opacity-45"
          />
        ) : (
          <div className="size-full bg-[radial-gradient(110%_80%_at_70%_25%,#26262b_0%,#0b0b0c_62%)]" />
        )}
      </motion.div>

      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,11,12,0.85)_0%,rgba(11,11,12,0.5)_45%,rgba(11,11,12,0.92)_100%)]"
      />

      <div className="shell relative w-full py-24">
        <Reveal variants={fadeIn}>
          <span className="t-label flex items-center gap-3 text-warm-dark">
            <span aria-hidden className="h-px w-8 bg-accent" />
            The Brief, in one line
          </span>
        </Reveal>

        <SplitLines
          as="p"
          className="type-thin mt-9 max-w-[18ch] text-[clamp(2.1rem,6.6vw,5.5rem)] leading-[0.98] tracking-[-0.035em]"
          lines={[
            <>Helping Kerala’s</>,
            <>traditional businesses</>,
            <>
              grow through <span className="italic text-accent-soft">digital-first</span>
            </>,
            <>strategy.</>,
          ]}
        />

        <Reveal variants={fadeIn}>
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-paper/15 pt-6">
            <span className="t-label text-paper/85">{identity.name}</span>
            <span aria-hidden className="size-1 rounded-full bg-accent" />
            <span className="t-label text-warm-dark">{identity.role}, {identity.company}</span>
            <span aria-hidden className="size-1 rounded-full bg-accent" />
            <span className="t-label text-warm-dark">Since {identity.since}</span>
          </div>
        </Reveal>

      </div>
    </section>
  )
}
