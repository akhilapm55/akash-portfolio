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

node scripts/prepare-assets.mjs   # re-process raw client assets (see below)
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
| `caseStudies` → `results` | Outcome metrics for all five written studies (Shanavas Padhoor, M.C. Saleem & CG, Suhas Krishna, Peoples Planning, Wonderspace Therapy). |
| `testimonials` | Approved client quotes. **The section is currently switched off** in `App.tsx` — restore the import and `<Testimonials />` once quotes exist. |
| `insights` | Article titles, dates and links. **The section is currently switched off** in `App.tsx`, along with its nav link in `navLinks`. |
| `contact.socials` → LinkedIn | Profile URL. |
| `contact.phone` | Direct line, if one should be public. |
| `src/assets/logos/` | Client logo files, plus a clean Parakku mark (see Assets). |

### Two things to confirm before launch

1. **Team size.** The supplied material said both *10 core members + 6 specialist
   freelancers* and, elsewhere, *a 7-member agency*. The site uses the detailed,
   current structure — **10 core + 6 specialists** — as instructed. Confirm.
2. **Email address.** `akash@parakku.in` was taken from Parakku's own
   client-facing quotation documents. Confirm it is the right public address.

The Selected Clients wall holds ten names. Suhas Krishna (**Personal
Branding**) and Peoples Planning (**Media & Culture**) carry sectors that are
not among the seven the client originally listed, so neither the sector chip row
nor the "7 sectors served" figure was changed. Say the word if those should
count as an eighth and ninth.

Also note: the founder biography (client-supplied wording, used verbatim)
mentions owned ventures in *"D2C products, skill training, and farm-to-home
delivery"*, but no skill-training venture was named. As instructed, no fourth
Owned Venture card was created — only Pinackiyo, Sparrow Frames and Freshly Drop
appear.

---

## Assets

Raw client files live in **`assets-source/`** and are never modified. One script
turns them into what the site actually imports:

```bash
node scripts/prepare-assets.mjs
```

It applies EXIF rotation, resizes, keys white artboards out of logos that need
it, trims empty margins and writes WebP into `src/assets/`. The savings are
large — the lifestyle portrait goes from 7.5 MB to 86 kB.

### Already wired in

| Source file | Becomes | Used by |
|---|---|---|
| `akash2.png` | `media/founder-portrait.webp` | Hero |
| `akash1.jpeg` | `media/founder-lifestyle.webp` | About (auto-rotated) |
| `parakku.heic`¹ | `media/parakku.webp` | Businesses — agency card |
| `pinackiyo.jpeg` | `logos/pinackiyo.webp` | Venture card |
| `sparrow-studio.png` | `logos/sparrow-frames.webp` | Venture card |
| `freshly-drop.png` | `logos/freshly-drop.webp` | Venture card² |
| `mc-saleem.jpeg` | `media/case-cg.webp` | Case study — M.C. Saleem & CG³ |
| `shanavas-padhoor.jpeg` | `media/case-election.webp` | Case study — Shanavas Padhoor |
| `suhas-krishna.jpeg` | `media/case-suhas.webp` | Case study — Suhas Krishna |
| `deshabhimani.jpeg` | `logos/deshabhimani.webp` | Case study — Deshabhimani |

¹ Despite the extension this file is a JPEG — sharp reads it fine.
² Its strapline is cropped off, being unreadable at brand-mark size.
³ The source carries a baked-in "M C SALEEM / CHAIRMAN" caption band; the crop
  removes it, since the site sets its own typography.

### Still open

- **A Parakku logo file.** The flag creative is used as the agency card's
  image, but there is no clean Parakku mark on transparent background. Drop one
  at `src/assets/logos/parakku.svg` when it exists.
- **Client logos** for the Selected Clients wall: `jvs-delight`,
  `bekal-palace`, `abcd-builders`, `charakan`, `vouge-opulance`,
  `wonderspace`, `thakshasila`, `cg-investment`, `suhas-krishna`,
  `peoples-planning` — as `.svg`, `.png` or `.webp` in
  `src/assets/logos/`. Until then each cell sets the client's **real name** as a
  typographic wordmark. No logo is ever drawn or approximated.
- **Optional** full-bleed art for the closing statement section:
  `src/assets/media/brand-editorial.webp`. Without it that section falls back to
  a graded charcoal field — no stock photography ships either way.

Any photography slot with no file renders a designed dark placeholder naming the
exact path it wants, so an unfinished page never pretends to be finished.

## Design system

One accent colour, defined once — taken from the Parakku wordmark on the flag
creative. To retune it, change `--color-accent` in `src/index.css`:

```css
--color-accent: #12807e;  /* deep Parakku teal */
```

| Token | Value | Role |
|---|---|---|
| `paper` / `paper-2` | `#f6f3ee` / `#efeae2` | warm off-white surfaces |
| `ink` / `charcoal` | `#0b0b0c` / `#17171a` | deep black surfaces |
| `warm` / `warm-dark` | `#8c857a` / `#9a9288` | secondary text |
| `accent` / `accent-soft` | `#12807e` / `#2fa9a4` | the single accent (soft = on dark) |

**Type is one round geometric family — Poppins — carrying the whole hierarchy
through weight contrast instead of a second typeface.** Only 200 / 300 / 500 /
700 are loaded, and `font-synthesis-weight` is off, so avoid `font-semibold`
and friends: an unloaded weight falls back unpredictably.

- `.type-thin` (200) — display copy at its lightest
- `.type-bold` (700) — the emphasis word inside it
- `.type-mid` (300) — the step between

Display sizes are ExtraLight by default so a Bold word lands as a real change in
voice. All sizes are fluid `clamp()` — `t-display`, `t-h1`, `t-h2`, `t-h3`,
`t-lead`, `t-body`, `t-label`.

Form language is round throughout: `rounded-[2rem]` cards and grids, pill
buttons, and `.logo-tab` — the petal-shaped plate that carries a small brand
mark in a venture card's top-left corner (one wide sweeping radius against three
tight ones, so the dark card appears to curve around it).

The page alternates paper and ink sections deliberately: dark hero → light
narrative → dark philosophy → light work → dark traction → light editorial →
dark close.

---

## Selected Work

The case studies are typographic editorial blocks — the client's name at scale
over an oversized ghosted index. When a portrait exists for a study (matched by
the study's `media` stem, e.g. `media/case-election.webp`) it renders in a
rounded frame in the masthead's corner; a study with a `logo` stem instead
(Deshabhimani) shows the brand mark on a soft plate. Studies with neither are
carried by the typography alone — no placeholder appears.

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
