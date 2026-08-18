import { Clapperboard, Globe, PenTool, Share2, Target, Workflow } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { services } from '../data/site'
import { riseUp } from '../lib/motion'
import { RevealGroup, RevealItem } from './ui/Reveal'

const ICONS: Record<string, LucideIcon> = {
  Share2,
  Target,
  PenTool,
  Globe,
  Workflow,
  Clapperboard,
}

/**
 * Capability cards. On a pointer device the description is held back and opens
 * on hover; on touch it is always visible, because there is nothing to hover.
 */
export function Services() {
  return (
    <RevealGroup as="ul" gap={0.07} className="grid gap-px overflow-hidden rounded-[2rem] border border-ink/12 bg-ink/12 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s) => {
        const Icon = ICONS[s.icon] ?? Share2

        return (
          <RevealItem
            key={s.id}
            as="li"
            variants={riseUp}
            className="group relative flex flex-col gap-6 bg-paper p-7 transition-[background-color,transform] duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-paper-2 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="flex size-11 items-center justify-center rounded-full border border-ink/12 transition-colors duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-accent group-hover:bg-accent">
                <Icon
                  aria-hidden
                  strokeWidth={1.3}
                  className="size-[1.15rem] text-ink transition-colors duration-[620ms] group-hover:text-paper"
                />
              </span>
              <span
                aria-hidden
                className="mt-5 h-px w-8 origin-right scale-x-0 bg-accent transition-transform duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:origin-left group-hover:scale-x-100"
              />
            </div>

            <h3 className="text-[clamp(1.05rem,1.5vw,1.25rem)] font-medium leading-snug tracking-[-0.02em]">
              {s.title}
            </h3>

            {/* Held back on pointer devices, always open on touch. */}
            <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr]">
              <div className="overflow-hidden">
                <p className="t-body text-ink/65 md:opacity-0 md:transition-opacity md:duration-500 md:group-hover:opacity-100">
                  {s.body}
                </p>
              </div>
            </div>
          </RevealItem>
        )
      })}
    </RevealGroup>
  )
}
