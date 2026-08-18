# Akash A Ashok — Founder & Business Portfolio

A premium personal-brand site for Akash A Ashok, Founder & CEO of **Parakku** — a
digital marketing and business growth agency in Kanhangad, Kasaragod, Kerala.

React · TypeScript · Tailwind CSS v4 · Motion · Lucide

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # typecheck + production build to dist/
npm run preview
npm run lint
```

---

## Content rule

**Every factual claim on this site comes from client-supplied content.** Nothing
is invented — no statistics, testimonials, dates, client names, logos or
achievements. All of it lives in one file:

> **`src/data/site.ts`**

Anything the client has not yet supplied is wrapped in `PENDING('…')` and renders
as a visible, dashed placeholder slot that names exactly what it is waiting for.
Replace the value and delete the wrapper — the placeholder disappears on its own.

### Currently awaiting client input

| Where | What is needed |
|---|---|
| `caseStudies` → `deshabhimani` | Whole write-up. Renders as "Case study in preparation" — supplied content was incomplete, so nothing was written for it. |
| `caseStudies` → `results` | Outcome metrics for the Shanavas Padhoor and CG Investment Holding studies. |
| `testimonials` | Approved client quotes, names, roles, companies. |
| `insights` | Article titles, dates and links. |
| `contact.socials` → LinkedIn | Profile URL. |
| `contact.phone` | Direct line, if one should be public. |
| `src/assets/logos/` | Real client logo files. |
| `src/assets/media/` | Photography (see below). |

### Two things to confirm before launch

1. **Team size.** The supplied material said both *10 core members + 6 specialist
   freelancers* and, elsewhere, *a 7-member agency*. The site uses the detailed,
   current structure — **10 core + 6 specialists** — as instructed. Confirm.
2. **Email address.** `akash@parakku.in` was taken from Parakku's own
   client-facing quotation documents. Confirm it is the right public address.

Also note: the founder biography (client-supplied wording, used verbatim)
mentions owned ventures in *"D2C products, skill training, and farm-to-home
delivery"*, but no skill-training venture was named. As instructed, no fourth
Owned Venture card was created — only Pinackiyo, Sparrow Frames and Freshly Drop
appear.

---

## Dropping in real assets

Both asset folders wire themselves up by filename. No code changes, no imports.

### Photography → `src/assets/media/`

Save a `.jpg`, `.jpeg`, `.png`, `.webp` or `.avif` with the stem below and it
replaces the placeholder slot automatically.

| Filename stem | Where it appears | Suggested ratio |
|---|---|---|
| `founder-portrait` | Hero | 4:5 portrait |
| `founder-lifestyle` | About — split screen | 3:4 portrait |
| `parakku` | Businesses — agency card | landscape, fills panel |
| `pinackiyo` | Owned venture card | 4:3 |
| `sparrow-frames` | Owned venture card | 4:3 |
| `freshly-drop` | Owned venture card | 4:3 |
| `case-election` | Case study — Shanavas Padhoor | 16:10 |
| `case-cg` | Case study — CG Investment Holding | 16:10 |
| `case-deshabhimani` | Case study — Deshabhimani | 16:10 |
| `brand-editorial` | Full-bleed statement section (optional) | wide, dark |

Until a file exists, that spot renders a designed dark "image slot" printing the
exact path it wants. **No stock photography ships with this site** — the slots
are deliberate, so an unfinished page never pretends to be finished.

### Client logos → `src/assets/logos/`

Save `.svg` (preferred), `.png` or `.webp` named for the `logo` field in
`site.ts`: `jvs-delight`, `bekal-palace`, `abcd-builders`, `charakan`,
`vouge-opulance`, `wonderspace-thakshasila`, `cg-investment`.

Until then each cell sets the client's **real name** as a typographic wordmark.
No logo is ever drawn, traced or approximated.

---

## Design system

One accent colour, defined once. To rebrand, change `--color-accent` in
`src/index.css`:

```css
--color-accent: #c8642d;  /* burnt sienna */
```

| Token | Value | Role |
|---|---|---|
| `paper` / `paper-2` | `#f6f3ee` / `#efeae2` | warm off-white surfaces |
| `ink` / `charcoal` | `#0b0b0c` / `#17171a` | deep black surfaces |
| `warm` / `warm-dark` | `#8c857a` / `#9a9288` | secondary text |
| `accent` | `#c8642d` | the single accent |

Type: **Manrope** for interface and body, **Playfair Display** for editorial
statements, used selectively. All sizes are fluid `clamp()` — utilities
`t-display`, `t-h1`, `t-h2`, `t-h3`, `t-lead`, `t-body`, `t-label`.

The page alternates paper and ink sections deliberately: dark hero → light
narrative → dark philosophy → light work → dark traction → light editorial →
dark close.

---

## Animation

Choreographed rather than uniform — hero loads as a sequence (ground, portrait,
eyebrow, headline, description, actions, nav), and sections reveal from
different directions so the scroll has rhythm.

Two implementation notes worth keeping:

- **Masked line reveals** (`SplitLines`) and **clip-path image reveals**
  (`Figure`) put the viewport trigger on an *unclipped* wrapper. An element
  masked to `inset(0 0 100% 0)`, or translated out of its own `overflow:hidden`
  parent, has no visible area for an observer to detect — watching it directly
  deadlocks and it never reveals.
- **`prefers-reduced-motion`** collapses every variant to a plain crossfade via
  `calm()` in `src/lib/motion.ts`, disables parallax, unmounts the custom cursor
  and magnetic buttons, and stops the ambient gradients. Verified: no element is
  left invisible when reduced motion is on.

The custom cursor is desktop-only (`hover: hover` + `pointer: fine`) and the
native cursor is only hidden once it has actually mounted.

---

## Structure

```
src/
  data/site.ts          all content + PENDING placeholders
  lib/motion.ts         easings, variants, reduced-motion collapse
  lib/assets.ts         filename-based media & logo resolution
  hooks/index.ts        scroll, count-up, magnetic, scroll-lock, active section
  components/
    ui/                 Reveal, Text (SplitLines/SectionLabel/PendingSlot),
                        Figure, Buttons, ClientLogo
    Navbar  Hero  FounderIntro  About  Businesses  BusinessCard  Journey
    Philosophy  Agency  Services  CaseStudies  Clients  Stats
    Testimonials  Insights  PersonalBrand  Contact  Footer  Cursor
```

## Accessibility

Semantic landmarks, ordered headings, skip link as the first tab stop, labelled
controls, visible focus rings, Escape closes the mobile menu, decorative layers
marked `aria-hidden`, and count-up figures expose their final value via
`aria-label` so screen readers never read a mid-animation number.
