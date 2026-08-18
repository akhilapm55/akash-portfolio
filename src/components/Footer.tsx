import { agency, contact, flagship, identity, isPending, navLinks, ventures } from '../data/site'
import { ArrowLink } from './ui/Buttons'

/** Minimal close. Navigation, the ventures, contact, and one closing line. */
export function Footer() {
  const year = new Date().getFullYear()
  const allVentures = [flagship, ...ventures]

  return (
    <footer className="grain grain-light relative overflow-hidden border-t border-paper/12 bg-ink text-paper">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-y-12 md:grid-cols-12 md:gap-x-10">
          {/* Identity */}
          <div className="md:col-span-4">
            <a href="#top" className="type-thin text-[clamp(1.5rem,2.6vw,2rem)] leading-none">
              {identity.name}
            </a>
            <p className="t-label mt-4 text-warm-dark">
              {identity.role}, {agency.name}
            </p>
            <p className="t-body mt-5 max-w-xs text-paper/55">{identity.location}</p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="t-label text-warm-dark">Navigate</h2>
            <ul className="mt-5 flex flex-col gap-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[0.9rem] font-light text-paper/70 transition-colors duration-400 hover:text-accent"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Businesses */}
          <div className="md:col-span-2">
            <h2 className="t-label text-warm-dark">Businesses</h2>
            <ul className="mt-5 flex flex-col gap-2.5">
              {allVentures.map((v) => (
                <li key={v.slug}>
                  {v.cta ? (
                    <a
                      href={v.cta.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-[0.9rem] font-light text-paper/70 transition-colors duration-400 hover:text-accent"
                    >
                      {v.name}
                    </a>
                  ) : (
                    <span className="text-[0.9rem] font-light text-paper/70">{v.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h2 className="t-label text-warm-dark">Get in touch</h2>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-[0.9rem] font-light text-paper/70 transition-colors duration-400 hover:text-accent"
                >
                  {contact.email}
                </a>
              </li>
              {contact.socials.map((s) => (
                <li key={s.label}>
                  {s.href ? (
                    <ArrowLink href={s.href} external tone="paper">
                      {s.label}
                    </ArrowLink>
                  ) : (
                    <span className="text-[0.9rem] font-light text-warm-dark/70">
                      {s.label} —{' '}
                      {isPending(s.handle) ? `${s.handle.__pending} to be supplied` : s.handle}
                    </span>
                  )}
                </li>
              ))}
              <li>
                <ArrowLink href={contact.websiteUrl} external tone="paper">
                  {contact.website}
                </ArrowLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="rule-dark mt-14" />

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="t-label text-warm-dark">
            © {year} {identity.name}. All rights reserved.
          </p>
          <p className="type-bold text-[1.05rem] text-paper/60">Built with purpose.</p>
          <p className="t-label t-mono text-warm-dark/70">
            UDYAM-KL-05-0031228
          </p>
        </div>
      </div>
    </footer>
  )
}
