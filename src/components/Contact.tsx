import { motion, useReducedMotion } from 'motion/react'
import { contact, identity, isPending } from '../data/site'
import { fadeIn, riseUp } from '../lib/motion'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'
import { PendingSlot, SectionLabel, SplitLines } from './ui/Text'
import { MagneticButton } from './ui/Buttons'

/** The closing call to action. Dark, quiet, with a slow living gradient behind. */
export function Contact() {
  const reduced = useReducedMotion() ?? false

  return (
    <section
      id="contact"
      className="grain grain-light relative isolate overflow-hidden bg-ink text-paper"
    >
      {/* A very slow drift — decorative only, stopped under reduced motion. */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-1/4 top-0 -z-10 size-[46rem] rounded-full bg-accent/12 blur-[150px]"
        animate={reduced ? {} : { x: ['0%', '18%', '0%'], y: ['0%', '12%', '0%'] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_80%_90%,#1c1c20_0%,transparent_60%)]"
      />

      <div className="section shell relative">
        <Reveal variants={fadeIn}>
          <SectionLabel tone="paper">Contact</SectionLabel>
        </Reveal>

        <SplitLines
          as="h2"
          className="t-h1 mt-8 max-w-[14ch]"
          lines={[
            <>Have an idea</>,
            <>
              worth <span className="type-bold text-accent-soft">building?</span>
            </>,
          ]}
        />

        <Reveal variants={fadeIn}>
          <p className="t-lead mt-8 max-w-2xl text-paper/70">
            Whether you’re looking to grow a brand, build a business or explore a new opportunity,
            let’s start a conversation.
          </p>
        </Reveal>

        <Reveal variants={riseUp}>
          <div className="mt-11 flex flex-wrap items-center gap-3">
            <MagneticButton href={`mailto:${contact.email}`} tone="invert">
              Let’s Talk
            </MagneticButton>
            <MagneticButton
              href={`mailto:${contact.email}`}
              tone="ghost"
              icon="none"
              ariaLabel={`Email ${identity.name} at ${contact.email}`}
            >
              Email Me
            </MagneticButton>
            {contact.socials.map((s) =>
              s.href ? (
                <MagneticButton key={s.label} href={s.href} tone="ghost" icon="upright" external>
                  {s.label}
                </MagneticButton>
              ) : (
                <span key={s.label} className="inline-flex items-center gap-2">
                  <PendingSlot label={`${s.label} URL`} tone="paper" />
                </span>
              ),
            )}
          </div>
        </Reveal>

        {/* ---- Direct details ------------------------------------------ */}
        <RevealGroup
          as="ul"
          gap={0.08}
          className="mt-16 grid gap-px border-t border-paper/15 bg-paper/12 sm:grid-cols-3"
        >
          <RevealItem as="li" variants={fadeIn} className="bg-ink px-1 py-7 sm:px-6 sm:first:pl-0">
            <span className="t-label block text-warm-dark">Email</span>
            <a
              href={`mailto:${contact.email}`}
              className="mt-3 block text-[clamp(1rem,1.6vw,1.2rem)] font-light tracking-[-0.015em] transition-colors duration-500 hover:text-accent"
            >
              {contact.email}
            </a>
          </RevealItem>

          <RevealItem as="li" variants={fadeIn} className="bg-ink px-1 py-7 sm:px-6">
            <span className="t-label block text-warm-dark">Studio</span>
            <span className="mt-3 block text-[clamp(1rem,1.6vw,1.2rem)] font-light tracking-[-0.015em]">
              {identity.location}
            </span>
          </RevealItem>

          <RevealItem as="li" variants={fadeIn} className="bg-ink px-1 py-7 sm:px-6">
            <span className="t-label block text-warm-dark">Direct line</span>
            <span className="mt-3 block">
              {isPending(contact.phone) ? (
                <PendingSlot label="Phone number" tone="paper" />
              ) : (
                contact.phone
              )}
            </span>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  )
}
