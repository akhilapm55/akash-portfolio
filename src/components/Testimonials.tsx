import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import { isPending, testimonials } from '../data/site'
import type { Pending } from '../data/site'
import { EASE, fadeIn } from '../lib/motion'
import { Reveal } from './ui/Reveal'
import { PendingSlot, SectionLabel } from './ui/Text'

const text = (v: string | Pending) => (isPending(v) ? null : v)

/**
 * Quiet carousel. Every slot is currently a placeholder — the client has not
 * supplied approved quotes, and inventing one would be a fabricated endorsement.
 * Fill a testimonial in `site.ts` and it renders here immediately.
 */
export function Testimonials() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const reduced = useReducedMotion() ?? false

  const active = testimonials[index]
  const anyReal = testimonials.some((t) => !isPending(t.quote))

  const go = (delta: number) => {
    setDirection(delta)
    setIndex((i) => (i + delta + testimonials.length) % testimonials.length)
  }

  const shift = reduced ? 0 : 40

  return (
    <section className="section bg-paper-2">
      <div className="shell">
        <Reveal variants={fadeIn} className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>In Their Words</SectionLabel>
            <h2 className="type-thin mt-6 text-[clamp(1.6rem,3.4vw,2.6rem)] leading-none">
              What clients say.
            </h2>
          </div>

          {!anyReal && <PendingSlot label="Approved client quotes" />}
        </Reveal>

        <div className="mt-12 grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <Quote
              aria-hidden
              strokeWidth={1}
              className="size-9 text-accent/70"
            />

            <div className="relative mt-6 min-h-[13rem]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.figure
                  key={index}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * shift }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -shift }}
                  transition={{ duration: reduced ? 0.2 : 0.6, ease: EASE.luxe }}
                >
                  <blockquote>
                    {text(active.quote) ? (
                      <p className="type-thin text-[clamp(1.35rem,3.4vw,2.4rem)] leading-[1.22] text-ink/90">
                        “{text(active.quote)}”
                      </p>
                    ) : (
                      <div className="flex flex-col gap-3">
                        <p className="type-thin text-[clamp(1.35rem,3.4vw,2.4rem)] leading-[1.22] text-ink/25">
                          “ ”
                        </p>
                        <PendingSlot label="Client testimonial" />
                      </div>
                    )}
                  </blockquote>

                  <figcaption className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
                    {text(active.name) ? (
                      <span className="t-label text-ink">{text(active.name)}</span>
                    ) : (
                      <PendingSlot label="Name" />
                    )}
                    {text(active.role) && (
                      <>
                        <span aria-hidden className="size-1 rounded-full bg-accent" />
                        <span className="t-label text-warm">{text(active.role)}</span>
                      </>
                    )}
                    {text(active.company) && (
                      <>
                        <span aria-hidden className="size-1 rounded-full bg-accent" />
                        <span className="t-label text-warm">{text(active.company)}</span>
                      </>
                    )}
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>

          {/* ---- Controls --------------------------------------------- */}
          <div className="flex items-end gap-3 lg:col-span-3 lg:justify-end">
            <span className="t-label t-mono mr-auto text-warm lg:mr-4">
              {String(index + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex size-11 items-center justify-center rounded-full border border-ink/15 transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-paper"
            >
              <ArrowLeft aria-hidden strokeWidth={1.5} className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex size-11 items-center justify-center rounded-full border border-ink/15 transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-paper"
            >
              <ArrowRight aria-hidden strokeWidth={1.5} className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
