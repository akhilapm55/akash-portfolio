import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { Variants } from 'motion/react'
import { calm, riseUp, stagger, viewportOnce } from '../../lib/motion'

type Props = {
  children: ReactNode
  variants?: Variants
  className?: string
  /** Stagger index — multiplied into the variant delay. */
  i?: number
  as?: 'div' | 'li' | 'section' | 'article' | 'span' | 'header' | 'figure'
}

/** Reveals its children once, when they scroll into view. */
export function Reveal({ children, variants = riseUp, className, i = 0, as = 'div' }: Props) {
  const reduced = useReducedMotion() ?? false
  const Tag = motion[as]

  return (
    <Tag
      className={className}
      variants={calm(variants, reduced)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      custom={i}
    >
      {children}
    </Tag>
  )
}

type GroupProps = {
  children: ReactNode
  className?: string
  gap?: number
  delay?: number
  as?: 'div' | 'ul' | 'ol' | 'dl' | 'section'
}

/** Parent for staggered children — children use `initial`/`animate` inherited. */
export function RevealGroup({ children, className, gap = 0.08, delay = 0, as = 'div' }: GroupProps) {
  const reduced = useReducedMotion() ?? false
  const Tag = motion[as]

  return (
    <Tag
      className={className}
      variants={stagger(reduced ? 0.02 : gap, reduced ? 0 : delay)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {children}
    </Tag>
  )
}

/** Child of a RevealGroup — inherits the parent's animation state. */
export function RevealItem({
  children,
  variants = riseUp,
  className,
  as = 'div',
}: Omit<Props, 'i'>) {
  const reduced = useReducedMotion() ?? false
  const Tag = motion[as]

  return (
    <Tag className={className} variants={calm(variants, reduced)}>
      {children}
    </Tag>
  )
}
