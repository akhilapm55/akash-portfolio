import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useActiveSection, useScrollLock, useScrolled } from '../hooks'
import { contact, identity, navLinks } from '../data/site'
import { EASE } from '../lib/motion'

const SECTION_IDS = navLinks.map((l) => l.href.slice(1))

export function Navbar() {
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const reduced = useReducedMotion() ?? false

  useScrollLock(open)

  // Escape closes the fullscreen menu.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled && !open

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>

      <motion.header
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: reduced ? 0 : 1.55, ease: EASE.luxe }}
        /* Lifted above the menu while it is open — the toggle and wordmark live
           in here, and a child cannot escape its parent's stacking context. */
        className={`fixed inset-x-0 top-0 ${open ? 'z-[200]' : 'z-[100]'} border-b transition-[background-color,border-color,backdrop-filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          solid
            ? 'border-ink/10 bg-paper/80 backdrop-blur-xl supports-[backdrop-filter]:bg-paper/70'
            : 'border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="shell flex items-center justify-between gap-6 py-4 md:py-5"
        >
          {/* Identity ------------------------------------------------- */}
          <a
            href="#top"
            className={`group flex items-baseline gap-2.5 transition-colors duration-700 ${
              solid || open ? 'text-ink' : 'text-paper'
            } ${open ? '!text-paper' : ''}`}
          >
            {/* The wordmark carries the site's thin/thick pairing in miniature. */}
            <span className="type-bold text-[1.3rem] leading-none">
              {identity.name.split(' ')[0]}
            </span>
            <span className="t-label font-light opacity-55 transition-opacity group-hover:opacity-100">
              {identity.company}
            </span>
          </a>

          {/* Links ---------------------------------------------------- */}
          <ul
            className={`hidden items-center gap-8 lg:flex ${
              solid ? 'text-ink' : 'text-paper'
            } transition-colors duration-700`}
          >
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className="group relative text-[0.78rem] font-medium tracking-[0.04em] transition-opacity duration-300 hover:opacity-100"
                    style={{ opacity: isActive ? 1 : 0.62 }}
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className={`absolute -bottom-1.5 left-0 h-px w-full origin-right bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:origin-left group-hover:scale-x-100 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            {/* CTA ---------------------------------------------------- */}
            <a
              href="#contact"
              className={`group/btn hidden items-center gap-2 rounded-full border px-5 py-2.5 text-[0.72rem] font-medium uppercase tracking-[0.14em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inline-flex ${
                solid
                  ? 'border-ink/20 text-ink hover:border-accent hover:bg-accent hover:text-paper'
                  : 'border-paper/30 text-paper hover:border-accent hover:bg-accent'
              }`}
            >
              Let’s Talk
              <ArrowUpRight
                aria-hidden
                strokeWidth={1.6}
                className="size-3.5 transition-transform duration-500 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              />
            </a>

            <MenuToggle open={open} solid={solid} onClick={() => setOpen((v) => !v)} />
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>{open && <MobileMenu onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}

/* -------------------------------------------------------------------------- */

function MenuToggle({
  open,
  solid,
  onClick,
}: {
  open: boolean
  solid: boolean
  onClick: () => void
}) {
  const color = open ? 'bg-paper' : solid ? 'bg-ink' : 'bg-paper'

  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Close menu' : 'Open menu'}
      className="relative z-[160] flex size-11 items-center justify-center lg:hidden"
    >
      <span className="relative block h-3 w-6">
        <motion.span
          className={`absolute left-0 block h-px w-full origin-center ${color}`}
          animate={open ? { top: 6, rotate: 45 } : { top: 0, rotate: 0 }}
          transition={{ duration: 0.4, ease: EASE.luxe }}
        />
        <motion.span
          className={`absolute left-0 block h-px w-full origin-center ${color}`}
          animate={open ? { top: 6, rotate: -45 } : { top: 12, rotate: 0 }}
          transition={{ duration: 0.4, ease: EASE.luxe }}
        />
      </span>
    </button>
  )
}

/* -------------------------------------------------------------------------- */
/* Fullscreen menu — a designed panel, not a dropdown.                         */
/* -------------------------------------------------------------------------- */

function MobileMenu({ onClose }: { onClose: () => void }) {
  const reduced = useReducedMotion() ?? false

  return (
    <motion.div
      id="mobile-menu"
      className="grain grain-light fixed inset-0 z-[150] flex flex-col bg-ink text-paper lg:hidden"
      initial={reduced ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
      animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
      exit={reduced ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: reduced ? 0.2 : 0.75, ease: EASE.luxe }}
    >
      <div className="shell flex flex-1 flex-col justify-between pb-10 pt-28">
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {navLinks.map((link, i) => (
              <li key={link.href} className="overflow-hidden border-b border-paper/10">
                <motion.a
                  href={link.href}
                  onClick={onClose}
                  className="group flex items-baseline justify-between gap-4 py-4"
                  initial={reduced ? { opacity: 0 } : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: reduced ? 0 : 0.24 + i * 0.06,
                    ease: EASE.luxe,
                  }}
                >
                  <span className="type-thin text-[clamp(2rem,10vw,3.25rem)] leading-none">
                    {link.label}
                  </span>
                  <span className="t-label t-mono text-accent">0{i + 1}</span>
                </motion.a>
              </li>
            ))}
          </ul>
        </nav>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: reduced ? 0 : 0.6 }}
          className="flex flex-col gap-5"
        >
          <div className="flex flex-col gap-1.5">
            <span className="t-label text-warm-dark">Get in touch</span>
            <a href={`mailto:${contact.email}`} className="type-thin text-xl text-paper">
              {contact.email}
            </a>
          </div>

          <div className="rule-dark" />

          <div className="flex items-center justify-between gap-4">
            <span className="t-label text-warm-dark">{identity.locationShort}</span>
            <span className="t-label text-warm-dark">Since {identity.since}</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
