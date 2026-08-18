import type { ElementType, ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { Variants } from 'motion/react'
import { EASE, DUR, viewportOnce } from '../../lib/motion'

/* -------------------------------------------------------------------------- */
/* SplitLines — masked, line-by-line reveal for large headings.                */
/* Lines are authored explicitly rather than measured, so the break points are  */
/* a design decision instead of whatever the browser happens to do.            */
/* -------------------------------------------------------------------------- */

type SplitProps = {
  lines: ReactNode[]
  as?: ElementType
  className?: string
  /** Seconds before the first line moves. */
  delay?: number
  /** Play immediately (hero) instead of waiting for the viewport. */
  immediate?: boolean
}

export function SplitLines({
  lines,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: SplitProps) {
  const reduced = useReducedMotion() ?? false

  /* The trigger lives on this unclipped container, never on the masked lines
     themselves: a line sitting at y:112% is clipped entirely out of its own
     overflow-hidden wrapper, so an observer on it would never report it as
     visible and the reveal would deadlock. */
  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduced ? 0 : 0.09, delayChildren: delay },
    },
  }

  const line: Variants = reduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.25 } } }
    : {
        hidden: { y: '112%' },
        show: { y: '0%', transition: { duration: DUR.reveal, ease: EASE.luxe } },
      }

  const trigger = immediate
    ? { animate: 'show' as const }
    : { whileInView: 'show' as const, viewport: viewportOnce }

  return (
    <Tag className={className}>
      <motion.span className="block" variants={container} initial="hidden" {...trigger}>
        {lines.map((content, idx) => (
          <span className="mask-line" key={idx}>
            <motion.span className="block gpu" variants={line}>
              {content}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

/* -------------------------------------------------------------------------- */
/* SectionLabel — the small tracked-out eyebrow above every section heading.   */
/* -------------------------------------------------------------------------- */

export function SectionLabel({
  children,
  tone = 'ink',
  className = '',
}: {
  children: ReactNode
  tone?: 'ink' | 'paper'
  className?: string
}) {
  return (
    <span
      className={`t-label inline-flex items-center gap-3 ${
        tone === 'ink' ? 'text-warm' : 'text-warm-dark'
      } ${className}`}
    >
      <span aria-hidden className="h-px w-8 bg-accent" />
      {children}
    </span>
  )
}

/* -------------------------------------------------------------------------- */
/* PendingSlot — an honest, designed placeholder for content not yet supplied. */
/* Never fabricates copy; states exactly what it is waiting for.               */
/* -------------------------------------------------------------------------- */

export function PendingSlot({
  label,
  tone = 'ink',
  block = false,
  className = '',
}: {
  label: string
  tone?: 'ink' | 'paper'
  block?: boolean
  className?: string
}) {
  const border = tone === 'ink' ? 'border-ink/20' : 'border-paper/25'
  const text = tone === 'ink' ? 'text-warm' : 'text-warm-dark'

  return (
    <span
      className={`t-label ${block ? 'flex w-full' : 'inline-flex'} items-center gap-2 rounded-full border border-dashed ${border} ${text} px-2.5 py-1.5 ${className}`}
      data-pending={label}
    >
      <span aria-hidden className="size-1 rounded-full bg-accent" />
      {label} — to be supplied
    </span>
  )
}
