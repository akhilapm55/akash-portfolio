import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import type { Variants } from 'motion/react'
import { ImageIcon } from 'lucide-react'
import { getMedia, mediaHint } from '../../lib/assets'
import { DUR, EASE, viewportEarly } from '../../lib/motion'

type Props = {
  /** Filename stem inside src/assets/media/ */
  media: string
  alt: string
  /** CSS aspect-ratio, e.g. '4 / 5'. Ignored when `fill` is set. */
  ratio?: string
  /** Stretch to the parent box instead of holding an aspect ratio. The parent
   *  must be `relative` and give the box a height. */
  fill?: boolean
  /** Parallax travel as a percentage of the image height. 0 disables. */
  parallax?: number
  /** Zoom the image on hover of the nearest group. */
  hoverZoom?: boolean
  /** Skip lazy loading for above-the-fold art. */
  priority?: boolean
  /** Play the mask reveal immediately rather than on scroll. */
  immediate?: boolean
  className?: string
  /** Extra caption shown under the placeholder while the asset is missing. */
  slotNote?: string
}

/**
 * An image frame with a clip-path mask reveal, optional parallax and hover zoom.
 * When the real photograph has not been supplied yet it renders a designed slot
 * naming the exact file it expects — so no stock imagery ever ships.
 */
export function Figure({
  media,
  alt,
  ratio = '4 / 5',
  fill = false,
  parallax = 0,
  hoverZoom = true,
  priority = false,
  immediate = false,
  className = '',
  slotNote,
}: Props) {
  const src = getMedia(media)
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion() ?? false

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  // Smoothed so the parallax lags the page rather than tracking it exactly.
  const eased = useSpring(scrollYProgress, { stiffness: 90, damping: 30, mass: 0.4 })
  const travel = reduced ? 0 : parallax
  const y = useTransform(eased, [0, 1], [`${-travel}%`, `${travel}%`])

  /* The trigger sits on the outer, unclipped element. A frame masked to
     inset(0 0 100% 0) has no visible area for an observer to detect, so
     watching it directly would leave it closed forever. */
  const container: Variants = { hidden: {}, show: {} }

  const frame: Variants = reduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { clipPath: 'inset(0 0 100% 0)' },
        show: {
          clipPath: 'inset(0 0 0% 0)',
          transition: { duration: DUR.reveal, ease: EASE.luxe },
        },
      }

  const trigger = immediate
    ? { animate: 'show' as const }
    : { whileInView: 'show' as const, viewport: viewportEarly }

  return (
    <motion.div
      ref={ref}
      className={fill ? `absolute inset-0 ${className}` : `relative ${className}`}
      style={fill ? undefined : { aspectRatio: ratio }}
      variants={container}
      initial="hidden"
      {...trigger}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden rounded-[inherit] bg-charcoal"
        variants={frame}
      >
        {src ? (
          <motion.div
            className="absolute inset-0 gpu"
            style={{ y, scale: travel ? 1 + travel / 45 : 1 }}
          >
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={priority ? 'high' : 'auto'}
              className={`size-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                hoverZoom ? 'group-hover:scale-[1.06]' : ''
              }`}
            />
          </motion.div>
        ) : (
          <ImageSlot media={media} ratio={fill ? null : ratio} note={slotNote} />
        )}
      </motion.div>
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */

function ImageSlot({
  media,
  ratio,
  note,
}: {
  media: string
  ratio: string | null
  note?: string
}) {
  return (
    <div className="grain grain-light absolute inset-0 flex flex-col justify-between bg-[linear-gradient(155deg,#232327_0%,#141416_55%,#0b0b0c_100%)] p-5 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <span className="t-label text-warm-dark">Image slot</span>
        <span aria-hidden className="h-px w-10 translate-y-[0.35em] bg-accent" />
      </div>

      <div className="flex flex-col items-center justify-center gap-3 text-center">
        <ImageIcon aria-hidden className="size-5 text-warm-dark/60" strokeWidth={1.25} />
        <p className="t-label text-paper/70">{note ?? titleize(media)}</p>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-2">
        <code className="t-label t-mono normal-case tracking-[0.08em] text-warm-dark/80">
          {mediaHint(media)}
        </code>
        {ratio && (
          <span className="t-label t-mono text-warm-dark/60">{ratio.replace(/\s/g, '')}</span>
        )}
      </div>
    </div>
  )
}

const titleize = (media: string) =>
  media.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
