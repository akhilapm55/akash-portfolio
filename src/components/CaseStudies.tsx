import type { CaseStudy } from '../data/site'
import { caseStudies } from '../data/site'
import { getLogo, getMedia } from '../lib/assets'
import { fadeIn, riseUp, slideLeft, slideRight } from '../lib/motion'
import { Figure } from './ui/Figure'
import { Reveal, RevealGroup, RevealItem } from './ui/Reveal'
import { PendingSlot, SectionLabel, SplitLines } from './ui/Text'

/**
 * Selected work, set typographically. The engagements are film- and
 * creator-led, so there is no still photography to carry them — instead each
 * study is an editorial spread built from the client's name at scale, an
 * oversized ghosted index, and the scope of the work.
 *
 * A study whose write-up the client has not finished renders in an explicit
 * "in preparation" state: the credential is shown, the copy is not invented.
 */
export function CaseStudies() {
  return (
    <section id="work" className="section shell">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Reveal variants={fadeIn}>
            <SectionLabel>Selected Work</SectionLabel>
          </Reveal>
          <SplitLines
            as="h2"
            className="t-h2 mt-7"
            lines={[
              <>The work that</>,
              <>
                <span className="type-bold">earned</span> the room.
              </>,
            ]}
          />
        </div>

        <Reveal variants={fadeIn} className="max-w-xs">
          <p className="t-body text-ink/68">
            Campaign work delivered as film, creator content and daily social output — the people
            and brands behind each engagement.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 flex flex-col gap-8">
        {caseStudies.map((study, i) => (
          <CaseStudyBlock key={study.id} study={study} flipped={i % 2 === 1} n={i + 1} />
        ))}
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* The visual seated in the masthead's right corner. A supplied portrait       */
/* renders in a rounded frame; a brand mark sits on a soft plate instead.      */
/* Studies with neither render nothing — the typography carries the block.     */
/* -------------------------------------------------------------------------- */

function StudyVisual({ study }: { study: CaseStudy }) {
  const portrait = getMedia(study.media)
  const logo = study.logo ? getLogo(study.logo) : null

  if (portrait) {
    return (
      <Figure
        media={study.media}
        alt={study.client}
        ratio="4 / 5"
        hoverZoom={false}
        slotNote={study.client}
        className="w-36 shrink-0 rounded-[1.5rem] rounded-tr-[3.5rem] shadow-[0_24px_60px_-32px_rgba(11,11,12,0.5)] sm:w-44 lg:w-52"
      />
    )
  }

  if (logo) {
    return (
      <span className="flex size-32 shrink-0 items-center justify-center rounded-[1.5rem] rounded-tr-[3.5rem] border border-ink/10 bg-paper p-6 sm:size-36">
        <img
          src={logo}
          alt={`${study.client} logo`}
          loading="lazy"
          decoding="async"
          className="max-h-full w-auto object-contain"
        />
      </span>
    )
  }

  return null
}

/* -------------------------------------------------------------------------- */

function CaseStudyBlock({
  study,
  flipped,
  n,
}: {
  study: CaseStudy
  flipped: boolean
  n: number
}) {
  const index = String(n).padStart(2, '0')

  return (
    <Reveal variants={flipped ? slideRight : slideLeft}>
      <article
        className={`group relative overflow-hidden rounded-[2rem] border p-7 transition-colors duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent sm:p-10 lg:p-14 ${
          study.incomplete
            ? 'border-dashed border-ink/20 bg-paper'
            : 'border-ink/12 bg-paper-2 hover:bg-paper'
        }`}
      >
        {/* Oversized index, sunk into the corner in place of an image. */}
        <span
          aria-hidden
          className={`type-thin pointer-events-none absolute -top-8 select-none text-[clamp(9rem,20vw,17rem)] leading-none text-ink/[0.045] transition-colors duration-[620ms] group-hover:text-accent/[0.09] ${
            flipped ? 'left-2' : 'right-2'
          }`}
        >
          {index}
        </span>

        <div className="relative">
          {/* ---- Masthead — text left, portrait or brand mark right ----- */}
          <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="t-label t-mono text-accent">{index}</span>
                <span aria-hidden className="h-px w-8 bg-accent" />
                {study.industry ? (
                  <span className="t-label text-warm">{study.industry}</span>
                ) : (
                  <PendingSlot label="Industry" />
                )}
              </div>

              <h3 className="type-thin mt-6 text-[clamp(2rem,5.4vw,4rem)] leading-[0.98]">
                {study.client}
              </h3>
              <p className="type-bold mt-3 text-[clamp(1rem,1.8vw,1.35rem)] text-accent">
                {study.title}
              </p>
            </div>

            <StudyVisual study={study} />
          </div>

          {study.summary ? (
            <>
              <div className="rule mt-9" />

              <div className="mt-9 grid gap-x-12 gap-y-9 lg:grid-cols-12">
                {/* Summary + scope */}
                <div className="lg:col-span-5">
                  <p className="t-lead text-ink/75">{study.summary}</p>

                  {study.scope.length > 0 && (
                    <ul className="mt-7 flex flex-wrap gap-2">
                      {study.scope.map((s) => (
                        <li
                          key={s}
                          className="rounded-full border border-ink/15 px-3.5 py-1.5 text-[0.72rem] font-light tracking-[0.05em] text-ink/70"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Detail rows */}
                <div className="lg:col-span-5 lg:col-start-7">
                  <RevealGroup as="dl" gap={0.09} className="flex flex-col gap-6">
                    {study.detail.map((d) => (
                      <RevealItem key={d.label} variants={riseUp} className="border-l border-accent/40 pl-5">
                        <dt className="t-label text-warm">{d.label}</dt>
                        <dd className="t-body mt-2 text-ink/72">{d.value}</dd>
                      </RevealItem>
                    ))}
                  </RevealGroup>

                  <div className="mt-8 border-t border-ink/12 pt-6">
                    {study.results.length > 0 ? (
                      <ul className="flex flex-wrap gap-x-10 gap-y-4">
                        {study.results.map((r) => (
                          <li key={r.label}>
                            <span className="type-thin block text-[clamp(1.9rem,3.4vw,2.75rem)] leading-none text-accent">
                              {r.value}
                            </span>
                            <span className="t-label mt-2 block text-warm">{r.label}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <PendingSlot label="Outcome metrics" />
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="mt-9 border-t border-ink/12 pt-8">
              <span className="t-label text-accent">Case study in preparation</span>
              <p className="t-body mt-3 max-w-lg text-ink/65">
                The engagement is confirmed; the written case study has not been supplied yet.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <PendingSlot label="Challenge" />
                <PendingSlot label="Strategy" />
                <PendingSlot label="Result" />
              </div>
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}
