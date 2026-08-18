import { ArrowUpRight } from 'lucide-react'
import { insights, isPending } from '../data/site'
import type { Pending } from '../data/site'
import { fadeIn, riseUp } from '../lib/motion'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'
import { PendingSlot, SectionLabel, SplitLines } from './ui/Text'

const text = (v: string | Pending) => (isPending(v) ? null : v)

/**
 * Editorial slot for writing. The structure is built and the categories are
 * real; no article is invented. Add a title, date and href in `site.ts` and the
 * card becomes a live link.
 */
export function Insights() {
  return (
    <section id="insights" className="section shell">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Reveal variants={fadeIn}>
            <SectionLabel>Insights</SectionLabel>
          </Reveal>
          <SplitLines
            as="h2"
            className="t-h2 mt-7"
            lines={[
              <>Ideas, lessons</>,
              <>
                &amp; <span className="type-bold">observations.</span>
              </>,
            ]}
          />
        </div>

        <Reveal variants={fadeIn} className="max-w-sm">
          <p className="t-body text-ink/68">
            Notes on building a business in a market that had not gone digital yet. Publishing
            begins shortly.
          </p>
        </Reveal>
      </div>

      <RevealGroup as="ul" gap={0.1} className="mt-14 grid gap-px border-y border-ink/12 bg-ink/12">
        {insights.map((post, i) => {
          const title = text(post.title)
          const date = text(post.date)
          const live = Boolean(title && post.href)

          const Row = live ? 'a' : 'div'

          return (
            <RevealItem key={i} as="li" variants={riseUp} className="bg-paper">
              <Row
                {...(live ? { href: post.href!, 'data-cursor': 'Read' } : {})}
                className={`group flex flex-col gap-5 px-1 py-8 sm:flex-row sm:items-center sm:gap-10 sm:px-6 ${
                  live ? 'transition-colors duration-500 hover:bg-paper-2' : ''
                }`}
              >
                <span className="t-label t-mono w-12 shrink-0 text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span className="t-label w-40 shrink-0 text-warm">{post.category}</span>

                <span className="flex-1">
                  {title ? (
                    <span className="type-thin block text-[clamp(1.3rem,2.4vw,1.9rem)] leading-tight">
                      {title}
                    </span>
                  ) : (
                    <PendingSlot label="Article title" />
                  )}
                </span>

                <span className="t-label shrink-0 text-warm sm:w-52 sm:text-right">
                  {date ?? <PendingSlot label="Date" />}
                </span>

                <span
                  aria-hidden
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${
                    live
                      ? 'border-ink/15 group-hover:border-accent group-hover:bg-accent'
                      : 'border-dashed border-ink/15'
                  }`}
                >
                  <ArrowUpRight
                    strokeWidth={1.5}
                    className={`size-4 transition-colors duration-500 ${
                      live ? 'text-ink group-hover:text-paper' : 'text-ink/25'
                    }`}
                  />
                </span>
              </Row>
            </RevealItem>
          )
        })}
      </RevealGroup>
    </section>
  )
}
