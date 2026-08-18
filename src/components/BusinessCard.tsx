import { ArrowUpRight } from 'lucide-react'
import type { Venture } from '../data/site'
import { getLogo, logoHint } from '../lib/assets'
import { Figure } from './ui/Figure'

const TRANSITION =
  'transition-[transform,border-color,background-color,color,opacity] duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)]'

/* -------------------------------------------------------------------------- */
/* Featured — the agency. Full width, dark, image and content side by side.    */
/* -------------------------------------------------------------------------- */

export function FeaturedBusinessCard({ business }: { business: Venture }) {
  const Wrapper = business.cta ? 'a' : 'div'

  return (
    <Wrapper
      {...(business.cta
        ? { href: business.cta.href, target: '_blank', rel: 'noreferrer noopener' }
        : {})}
      data-cursor={business.cta ? 'Explore' : undefined}
      className={`group relative grid overflow-hidden rounded-[2rem] border border-ink/12 bg-ink text-paper hover:border-accent lg:grid-cols-12 ${TRANSITION} hover:-translate-y-1`}
    >
      <div className="relative min-h-[17rem] sm:min-h-[22rem] lg:col-span-6 lg:min-h-[30rem]">
        <Figure
          media={business.media}
          alt={`${business.name} — ${business.category}`}
          fill
          slotNote={`${business.name} — brand or workspace imagery`}
          className="rounded-t-[2rem] lg:rounded-l-[2rem] lg:rounded-tr-none"
        />
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 bg-ink/30 opacity-100 group-hover:opacity-40 ${TRANSITION}`}
        />
      </div>

      <div className="grain grain-light relative flex flex-col justify-between gap-10 p-7 sm:p-10 lg:col-span-6 lg:p-12">
        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="t-label t-mono text-accent-soft">{business.index}</span>
            <span className="t-label rounded-full border border-paper/20 px-3 py-1.5 text-warm-dark">
              {business.kind}
            </span>
          </div>

          <h3 className="type-thin mt-7 text-[clamp(2.25rem,5vw,3.75rem)] leading-none">
            {business.name}
          </h3>
          <p className="t-label mt-4 text-warm-dark">{business.category}</p>

          <p className="t-body mt-6 max-w-[46ch] text-paper/70">{business.body}</p>
        </div>

        <div>
          {business.tags && (
            <ul className="mb-8 flex flex-wrap gap-2">
              {business.tags.map((tag) => (
                <li
                  key={tag}
                  className={`rounded-full border border-paper/15 px-3 py-1.5 text-[0.7rem] font-light tracking-[0.06em] text-paper/65 group-hover:border-paper/30 ${TRANSITION}`}
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <div className="flex items-center justify-between gap-4 border-t border-paper/15 pt-6">
            <span className="t-label t-mono text-warm-dark">{business.status}</span>

            {business.cta && (
              <span className="inline-flex items-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.14em] text-paper">
                {business.cta.label}
                <ArrowUpRight
                  aria-hidden
                  strokeWidth={1.5}
                  className={`size-4 text-accent-soft group-hover:translate-x-1 group-hover:-translate-y-1 ${TRANSITION}`}
                />
              </span>
            )}
          </div>
        </div>
      </div>
    </Wrapper>
  )
}

/* -------------------------------------------------------------------------- */
/* Owned venture — a dark card built around the brand mark rather than a photo.*/
/* The mark sits on a pale "petal" plate cut into the top-left corner: one wide */
/* sweeping radius against three tight ones, so the dark card appears to curve  */
/* around it. Logos are small and flat, so this reads far better than stretching*/
/* them into an image frame.                                                    */
/* -------------------------------------------------------------------------- */

export function BusinessCard({ business }: { business: Venture }) {
  const logo = business.logo ? getLogo(business.logo) : null
  const isLink = Boolean(business.cta)
  const Wrapper = isLink ? 'a' : 'article'

  return (
    <Wrapper
      {...(isLink
        ? { href: business.cta!.href, target: '_blank', rel: 'noreferrer noopener' }
        : {})}
      data-cursor={isLink ? 'Explore' : undefined}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/15 bg-ink text-paper hover:-translate-y-1.5 hover:border-accent ${TRANSITION}`}
    >
      {/* ---- Brand plate ------------------------------------------------ */}
      <div className="flex items-start justify-between">
        <div
          className={`logo-tab flex size-[7.75rem] shrink-0 items-center justify-center bg-paper p-5 sm:size-[8.5rem] sm:p-6 ${TRANSITION} group-hover:bg-paper-2`}
        >
          {logo ? (
            <img
              src={logo}
              alt={`${business.name} logo`}
              loading="lazy"
              decoding="async"
              className="max-h-full w-auto object-contain transition-transform duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
            />
          ) : (
            <span
              className="type-bold text-center text-[0.7rem] uppercase leading-tight tracking-[0.1em] text-ink/55"
              title={`Drop the real logo at ${logoHint(business.logo ?? business.slug)}`}
            >
              {business.name}
            </span>
          )}
        </div>

        <span className="t-label t-mono p-6 text-accent-soft sm:p-7">{business.index}</span>
      </div>

      {/* ---- Content ---------------------------------------------------- */}
      <div className="flex flex-1 flex-col items-center gap-4 px-6 pb-8 pt-7 text-center sm:px-7">
        <h3 className="type-thin text-[clamp(1.6rem,2.6vw,2.15rem)] leading-none">
          {business.name}
        </h3>

        <p className="t-label text-warm-dark">{business.category}</p>

        <p className="t-body mt-1 flex-1 text-paper/65">{business.body}</p>

        <span
          className={`mt-2 inline-flex items-center gap-2 rounded-full border border-paper/20 px-5 py-2.5 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-paper/85 group-hover:border-accent group-hover:bg-accent group-hover:text-paper ${TRANSITION}`}
        >
          {business.status ?? business.kind}
          {isLink && (
            <ArrowUpRight
              aria-hidden
              strokeWidth={1.6}
              className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          )}
        </span>
      </div>
    </Wrapper>
  )
}
