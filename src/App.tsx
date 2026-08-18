import { motion, useReducedMotion } from 'motion/react'
import { EASE } from './lib/motion'
import { Cursor } from './components/Cursor'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { FounderIntro } from './components/FounderIntro'
import { About } from './components/About'
import { Businesses } from './components/Businesses'
import { Journey } from './components/Journey'
import { Philosophy } from './components/Philosophy'
import { Agency } from './components/Agency'
import { CaseStudies } from './components/CaseStudies'
import { Clients } from './components/Clients'
import { Stats } from './components/Stats'
// Testimonials is switched off until approved client quotes are supplied.
// Restore by un-commenting this import and <Testimonials /> below.
// import { Testimonials } from './components/Testimonials'
// Insights is switched off until real articles are published.
// Restore by un-commenting this import and <Insights /> below.
// import { Insights } from './components/Insights'
import { PersonalBrand } from './components/PersonalBrand'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <Curtain />
      <Cursor />
      <Navbar />

      <main id="main">
        <Hero />
        <FounderIntro />
        <About />
        <Businesses />
        <Journey />
        <Philosophy />
        <Agency />
        <CaseStudies />
        <Clients />
        <Stats />
        {/* <Testimonials /> */}
        {/* <Insights /> */}
        <PersonalBrand />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

/**
 * Entry transition. Short by design — it clears the viewport before the hero
 * sequence starts, so nobody waits on an animation to read the page.
 */
function Curtain() {
  const reduced = useReducedMotion() ?? false
  if (reduced) return null

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[300] bg-ink"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      animate={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.75, delay: 0.12, ease: EASE.luxe }}
    />
  )
}
