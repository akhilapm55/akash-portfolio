import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { identity } from '../data/site'
import { EASE } from '../lib/motion'
import { SplitLines } from './ui/Text'
import { MagneticButton } from './ui/Buttons'
import { Figure } from './ui/Figure'

/**
 * Full-height opening frame. The load sequence is deliberately staggered —
 * ground, then portrait, then eyebrow, headline, description, actions, nav —
 * rather than everything arriving at once.
 */
export function Hero() {
  const reduced = useReducedMotion() ?? false
  const step = (delay: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: reduced ? 0 : delay, ease: EASE.luxe },
  })

  return (
    <section
      id="top"
      className="grain grain-light relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper"
    >
      {/* Ground: a slow warm bloom behind the type, then the page fades up. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE.soft }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_18%_12%,#232327_0%,#0b0b0c_58%)]" />
        <div className="absolute -left-40 top-1/3 size-[38rem] rounded-full bg-accent/12 blur-[130px]" />
      </motion.div>

      <div className="shell relative flex flex-1 flex-col justify-center pb-24 pt-32 md:pb-28 md:pt-36">
        <div className="grid items-center gap-y-12 lg:grid-cols-12 lg:gap-x-12">
          {/* ---- Typography ------------------------------------------- */}
          <div className="order-1 lg:col-span-7">
            <motion.div {...step(0.85)} className="mb-7 flex flex-wrap items-center gap-x-3 gap-y-2">
              {identity.eyebrow.map((word, i) => (
                <span key={word} className="t-label flex items-center gap-3 text-warm-dark">
                  {i > 0 && <span aria-hidden className="size-1 rounded-full bg-accent" />}
                  {word}
                </span>
              ))}
            </motion.div>

            <SplitLines
              as="h1"
              immediate
              delay={reduced ? 0 : 1.0}
              className="t-display"
              lines={['Akash', 'A Ashok']}
            />

            <motion.p
              {...step(1.32)}
              className="type-bold mt-6 text-[clamp(1.25rem,2.4vw,2rem)] leading-tight text-accent-soft"
            >
              Founder &amp; CEO, Parakku
            </motion.p>

            <motion.div {...step(1.42)} className="mt-8 max-w-xl">
              <p className="t-lead text-paper/72">{identity.positioning}</p>

              <div className="mt-8 flex flex-col gap-3 border-l border-paper/15 pl-4">
                <span className="t-label text-warm-dark">{identity.location}</span>
                <span className="t-label text-warm-dark">
                  {identity.companyLong.split('—')[1]?.trim()}
                </span>
              </div>
            </motion.div>

            <motion.div {...step(1.56)} className="mt-10 flex flex-wrap items-center gap-3">
              <MagneticButton href="#work" tone="invert">
                View Our Work
              </MagneticButton>
              <MagneticButton href="#contact" tone="ghost" icon="upright">
                Contact
              </MagneticButton>
            </motion.div>
          </div>

          {/* ---- Portrait --------------------------------------------- */}
          <motion.div
            className="order-2 lg:col-span-5"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: reduced ? 0 : 0.35, ease: EASE.luxe }}
          >
            <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
              <Figure
                media="founder-portrait"
                alt={`${identity.name}, Founder and CEO of Parakku`}
                ratio="3 / 4"
                parallax={5}
                priority
                immediate
                hoverZoom={false}
                slotNote="Founder portrait — editorial, cinematic"
                className="rounded-[1.75rem]"
              />

              {/* Floating credential plate */}
              <motion.div
                initial={reduced ? { opacity: 0 } : { opacity: 0, x: -14, y: 14 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.9, delay: reduced ? 0 : 1.15, ease: EASE.luxe }}
                className="absolute -bottom-5 -left-4 flex items-center gap-3 border border-paper/12 bg-charcoal/85 px-4 py-3 backdrop-blur-md sm:-left-6"
              >
                <span aria-hidden className="size-1.5 rounded-full bg-accent" />
                <span className="t-label text-paper/85">Founder / Entrepreneur</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ---- Scroll indicator ---------------------------------------- */}
      <motion.div
        {...{
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.8, delay: reduced ? 0 : 1.8 },
        }}
        className="shell relative pb-8"
      >
        <a
          href="#intro"
          className="group inline-flex items-center gap-3 text-warm-dark transition-colors hover:text-paper"
        >
          <span className="t-label">Scroll to explore</span>
          <motion.span
            aria-hidden
            animate={reduced ? {} : { y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex size-7 items-center justify-center rounded-full border border-paper/20 group-hover:border-accent"
          >
            <ArrowDown strokeWidth={1.5} className="size-3.5 text-accent" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  )
}
