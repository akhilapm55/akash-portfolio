import type { Transition, Variants } from 'motion/react'

/* Shared easing curves. Everything on the site uses one of these three so the
   whole page feels like it was choreographed by one hand. */
export const EASE = {
  /** Long, expensive deceleration — reveals, masks, big movement. */
  luxe: [0.22, 1, 0.36, 1] as const,
  /** Sharper settle — hovers, small UI. */
  out: [0.16, 1, 0.3, 1] as const,
  /** Symmetric — colour and opacity crossfades. */
  soft: [0.4, 0, 0.2, 1] as const,
}

export const DUR = {
  fast: 0.35,
  base: 0.7,
  slow: 1.1,
  reveal: 1.25,
}

export const viewportOnce = { once: true, amount: 0.25 } as const
export const viewportEarly = { once: true, amount: 0.1 } as const

const t = (d: number, delay = 0): Transition => ({
  duration: d,
  delay,
  ease: EASE.luxe,
})

/* --------------------------------------------------------------------------
   Directional reveals. Sections deliberately use different ones so the page
   has rhythm rather than one repeated fade-up.
   -------------------------------------------------------------------------- */

export const riseUp: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: t(DUR.base, i * 0.08) }),
}

export const riseLine: Variants = {
  hidden: { y: '110%' },
  show: (i = 0) => ({ y: '0%', transition: t(DUR.reveal, i * 0.075) }),
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: (i = 0) => ({ opacity: 1, transition: t(DUR.slow, i * 0.08) }),
}

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 48 },
  show: (i = 0) => ({ opacity: 1, x: 0, transition: t(DUR.base, i * 0.08) }),
}

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -48 },
  show: (i = 0) => ({ opacity: 1, x: 0, transition: t(DUR.base, i * 0.08) }),
}

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: (i = 0) => ({ opacity: 1, scale: 1, transition: t(DUR.base, i * 0.08) }),
}

/** Image mask reveal — the frame opens, the picture inside settles back to 1. */
export const maskFrame: Variants = {
  hidden: { clipPath: 'inset(0 0 100% 0)' },
  show: { clipPath: 'inset(0 0 0% 0)', transition: t(DUR.reveal) },
}

export const maskInner: Variants = {
  hidden: { scale: 1.24 },
  show: { scale: 1, transition: t(DUR.reveal + 0.25) },
}

/** Wrap a list; children inherit `hidden`/`show` and stagger. */
export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
})

/** Collapse every variant to a plain crossfade when the user asks for less motion. */
export const calm = (v: Variants, reduced: boolean): Variants =>
  reduced ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2 } } } : v
