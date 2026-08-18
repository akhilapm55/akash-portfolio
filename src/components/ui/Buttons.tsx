import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useMagnetic } from '../../hooks'

type Tone = 'solid' | 'outline' | 'ghost' | 'invert'

type Props = {
  children: ReactNode
  href?: string
  onClick?: () => void
  tone?: Tone
  icon?: 'right' | 'upright' | 'none'
  external?: boolean
  className?: string
  ariaLabel?: string
  cursor?: string
}

const TONES: Record<Tone, string> = {
  solid: 'bg-ink text-paper border-ink hover:bg-accent hover:border-accent',
  invert: 'bg-paper text-ink border-paper hover:bg-accent hover:border-accent hover:text-paper',
  outline: 'border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper',
  ghost: 'border-paper/25 text-paper hover:border-paper hover:bg-paper hover:text-ink',
}

/**
 * The site's primary action. On a fine pointer it leans toward the cursor and
 * springs back; on touch or with reduced motion it is a plain, solid button.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  tone = 'solid',
  icon = 'right',
  external = false,
  className = '',
  ariaLabel,
  cursor,
}: Props) {
  const { ref, x, y, onMouseMove, onMouseLeave } = useMagnetic(0.24)
  const Icon = icon === 'upright' ? ArrowUpRight : ArrowRight

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {icon !== 'none' && (
        <Icon
          aria-hidden
          strokeWidth={1.5}
          className="relative z-10 size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-1"
        />
      )}
    </>
  )

  const classes = `group/btn inline-flex items-center gap-2.5 rounded-full border px-6 py-3.5 text-[0.8rem] font-medium uppercase tracking-[0.14em] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${TONES[tone]} ${className}`

  const motionProps = {
    style: { x, y },
    onMouseMove,
    onMouseLeave,
    'aria-label': ariaLabel,
    'data-cursor': cursor,
  }

  if (href) {
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        {...motionProps}
      >
        {inner}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      onClick={onClick}
      className={classes}
      {...motionProps}
    >
      {inner}
    </motion.button>
  )
}

/* -------------------------------------------------------------------------- */
/* An understated text link with a rule that draws itself in on hover.         */
/* -------------------------------------------------------------------------- */

export function ArrowLink({
  children,
  href,
  external = false,
  tone = 'ink',
  className = '',
}: {
  children: ReactNode
  href: string
  external?: boolean
  tone?: 'ink' | 'paper'
  className?: string
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      className={`group/link inline-flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.16em] ${
        tone === 'ink' ? 'text-ink' : 'text-paper'
      } ${className}`}
    >
      <span className="relative">
        {children}
        <span
          aria-hidden
          className={`absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:origin-left group-hover/link:scale-x-100 ${
            tone === 'ink' ? 'bg-accent' : 'bg-accent'
          }`}
        />
      </span>
      <ArrowUpRight
        aria-hidden
        strokeWidth={1.5}
        className="size-3.5 text-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      />
    </a>
  )
}
