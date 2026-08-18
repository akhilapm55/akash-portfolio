import { useCallback, useEffect, useRef, useState } from 'react'
import { useMotionValue, useReducedMotion, useSpring } from 'motion/react'

/* -------------------------------------------------------------------------- */
/* Scroll position past a threshold — drives the navbar state change.          */
/* -------------------------------------------------------------------------- */

export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      setScrolled(window.scrollY > threshold)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [threshold])

  return scrolled
}

/* -------------------------------------------------------------------------- */
/* Pointer capability — the custom cursor and magnetic buttons are desktop-only */
/* -------------------------------------------------------------------------- */

export function useFinePointer() {
  const [fine, setFine] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    const sync = () => setFine(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return fine
}

/* -------------------------------------------------------------------------- */
/* Count-up — runs once, on entering the viewport, and respects reduced motion */
/* -------------------------------------------------------------------------- */

export function useCountUp(target: number, duration = 1600) {
  const [value, setValue] = useState(0)
  const [started, setStarted] = useState(false)
  const reduced = useReducedMotion()
  const ref = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node || started) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    if (reduced) {
      setValue(target)
      return
    }

    let raf = 0
    const start = performance.now()
    // Expo-out: fast arrival, long settle — reads as confident rather than busy.
    const ease = (p: number) => (p === 1 ? 1 : 1 - Math.pow(2, -10 * p))

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      setValue(Math.round(ease(p) * target))
      if (p < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [started, target, duration, reduced])

  return { ref, value }
}

/* -------------------------------------------------------------------------- */
/* Magnetic hover — the element leans toward the cursor, then springs back.    */
/* -------------------------------------------------------------------------- */

export function useMagnetic(strength = 0.28) {
  const ref = useRef<HTMLElement | null>(null)
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const active = fine && !reduced

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 260, damping: 22, mass: 0.5 })
  const y = useSpring(my, { stiffness: 260, damping: 22, mass: 0.5 })

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!active || !ref.current) return
      const r = ref.current.getBoundingClientRect()
      mx.set((e.clientX - (r.left + r.width / 2)) * strength)
      my.set((e.clientY - (r.top + r.height / 2)) * strength)
    },
    [active, mx, my, strength],
  )

  const onMouseLeave = useCallback(() => {
    mx.set(0)
    my.set(0)
  }, [mx, my])

  return { ref, x, y, onMouseMove, onMouseLeave, active }
}

/* -------------------------------------------------------------------------- */
/* Lock body scroll — used by the fullscreen mobile menu.                      */
/* -------------------------------------------------------------------------- */

export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    const { overflow, paddingRight } = document.body.style
    const gap = window.innerWidth - document.documentElement.clientWidth

    document.body.style.overflow = 'hidden'
    if (gap > 0) document.body.style.paddingRight = `${gap}px`

    return () => {
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
    }
  }, [locked])
}

/* -------------------------------------------------------------------------- */
/* Which section is currently in view — highlights the matching nav link.      */
/* -------------------------------------------------------------------------- */

export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((n): n is HTMLElement => n !== null)
    if (!nodes.length) return

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5] },
    )

    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [ids])

  return active
}
