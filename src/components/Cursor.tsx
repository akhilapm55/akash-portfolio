import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useFinePointer } from '../hooks'

type Mode = { kind: 'dot' } | { kind: 'ring' } | { kind: 'label'; text: string }

/**
 * A restrained two-part cursor: a small dot that tracks precisely, and a soft
 * ring that trails it and swells over interactive elements. Cards can request a
 * word — VIEW, EXPLORE — via `data-cursor`.
 *
 * Never mounts on touch devices or when the visitor prefers reduced motion, and
 * the native cursor is only hidden once this is actually on screen.
 */
export function Cursor() {
  const fine = useFinePointer()
  const reduced = useReducedMotion() ?? false
  const enabled = fine && !reduced

  const [mode, setMode] = useState<Mode>({ kind: 'dot' })
  const [visible, setVisible] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 320, damping: 32, mass: 0.4 })
  const ringY = useSpring(y, { stiffness: 320, damping: 32, mass: 0.4 })

  useEffect(() => {
    if (!enabled) return

    document.body.dataset.cursor = 'on'

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element | null
      if (!target || typeof target.closest !== 'function') return

      const labelled = target.closest<HTMLElement>('[data-cursor]')
      if (labelled?.dataset.cursor) {
        setMode({ kind: 'label', text: labelled.dataset.cursor })
        return
      }

      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select, summary',
      )
      setMode(interactive ? { kind: 'ring' } : { kind: 'dot' })
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      delete document.body.dataset.cursor
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [enabled, visible, x, y])

  if (!enabled) return null

  const isLabel = mode.kind === 'label'
  const ringSize = isLabel ? 86 : mode.kind === 'ring' ? 46 : 26

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[999] hidden lg:block">
      {/* Trailing ring */}
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border border-ink/25 backdrop-blur-[1px]"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor: isLabel ? 'rgba(200,100,45,1)' : 'rgba(11,11,12,0)',
          borderColor: isLabel ? 'rgba(200,100,45,1)' : 'rgba(11,11,12,0.25)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 26, mass: 0.4 }}
      >
        <AnimatePresence>
          {isLabel && (
            <motion.span
              key={mode.text}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="t-label text-paper"
            >
              {mode.text}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Precise dot */}
      <motion.div
        className="absolute left-0 top-0 size-1.5 rounded-full bg-accent"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible && !isLabel ? 1 : 0, scale: mode.kind === 'ring' ? 0.6 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  )
}
