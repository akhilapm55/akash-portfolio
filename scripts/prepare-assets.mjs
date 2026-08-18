/* ============================================================================
   ASSET PREPARATION  —  node scripts/prepare-assets.mjs
   ----------------------------------------------------------------------------
   Takes the raw files the client supplied in assets-source/ and produces the
   web-ready versions the site imports. Re-runnable: safe to run again after
   dropping a new original in.

     photography  ->  src/assets/media/<name>.webp
     logos        ->  src/assets/logos/<name>.webp   (background keyed out)

   Originals are never modified.
   ========================================================================== */

import sharp from 'sharp'
import { mkdir, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'

const SRC = 'assets-source'
const MEDIA_OUT = 'src/assets/media'
const LOGO_OUT = 'src/assets/logos'

/* --- photography ---------------------------------------------------------- */
const PHOTOS = [
  { from: 'akash2.png', to: 'founder-portrait', width: 1200, quality: 84 },
  { from: 'akash1.jpeg', to: 'founder-lifestyle', width: 1400, quality: 78 },
  { from: 'parakku.heic', to: 'parakku', width: 1500, quality: 80 },

  /* Case-study portraits. `crop` is [left, top, width, height] as fractions of
     the source — mc-saleem ships with a baked-in caption band that the site's
     own typography replaces, so it is cut away here. */
  { from: 'mc-saleem.jpeg', to: 'case-cg', width: 900, quality: 82, crop: [0.03, 0.01, 0.94, 0.78] },
  { from: 'shanavas-padhoor.jpeg', to: 'case-election', width: 804, quality: 84 },
  { from: 'suhas-krishna.jpeg', to: 'case-suhas', width: 1000, quality: 80 },
]

/* --- logos ---------------------------------------------------------------- */
const LOGOS = [
  { from: 'pinackiyo.jpeg', to: 'pinackiyo' },
  { from: 'sparrow-studio.png', to: 'sparrow-frames' },
  // The strapline is illegible once the mark is scaled into a card, so the
  // bottom of the artboard is cropped away before trimming.
  { from: 'freshly-drop.png', to: 'freshly-drop', cropBottomPct: 0.1 },
  { from: 'deshabhimani.jpeg', to: 'deshabhimani' },
]

/** Pixels at or above this on every channel are treated as the artboard. */
const WHITE_CUTOFF = 242
/** Max spread between channels for a pixel to count as neutral, not tinted. */
const NEUTRAL_SPREAD = 8

/**
 * Some logos arrive as flat artboards on opaque white; keying that out lets the
 * mark sit on any surface. Only near-white AND near-neutral pixels go — a test
 * on lightness alone eats pale brand colours such as Freshly Drop's gold.
 *
 * Files that already ship with a transparent background are passed through
 * untouched.
 */
async function keyOutBackground(input) {
  const { data, info } = await sharp(input)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width, height, channels } = info
  const alreadyTransparent = data[3] === 0

  if (!alreadyTransparent) {
    for (let i = 0; i < data.length; i += channels) {
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]]
      const lightest = Math.max(r, g, b)
      const spread = lightest - Math.min(r, g, b)
      if (spread > NEUTRAL_SPREAD) continue

      if (lightest >= WHITE_CUTOFF) {
        data[i + 3] = 0
      } else if (lightest > WHITE_CUTOFF - 14) {
        // Feather the last stop so anti-aliased edges do not leave a halo.
        const t = (lightest - (WHITE_CUTOFF - 14)) / 14
        data[i + 3] = Math.round(data[i + 3] * (1 - t))
      }
    }
  }

  return sharp(data, { raw: { width, height, channels } }).png()
}

const kb = (n) => `${Math.round(n / 1024)} kB`

async function run() {
  await mkdir(MEDIA_OUT, { recursive: true })
  await mkdir(LOGO_OUT, { recursive: true })

  for (const p of PHOTOS) {
    const from = `${SRC}/${p.from}`
    if (!existsSync(from)) {
      console.warn(`  skip  ${p.from} — not found in ${SRC}/`)
      continue
    }
    const out = `${MEDIA_OUT}/${p.to}.webp`

    let img = sharp(from).rotate() // applies the EXIF orientation, then drops the tag

    if (p.crop) {
      const meta = await sharp(from).metadata()
      const [l, t, w, h] = p.crop
      img = img.extract({
        left: Math.round(meta.width * l),
        top: Math.round(meta.height * t),
        width: Math.round(meta.width * w),
        height: Math.round(meta.height * h),
      })
    }

    await img
      .resize({ width: p.width, withoutEnlargement: true })
      .webp({ quality: p.quality, effort: 6 })
      .toFile(out)

    const [before, after] = [await stat(from), await stat(out)]
    console.log(`  photo ${p.to.padEnd(20)} ${kb(before.size)} -> ${kb(after.size)}`)
  }

  for (const l of LOGOS) {
    const from = `${SRC}/${l.from}`
    if (!existsSync(from)) {
      console.warn(`  skip  ${l.from} — not found in ${SRC}/`)
      continue
    }
    const out = `${LOGO_OUT}/${l.to}.webp`

    const keyed = await keyOutBackground(from)
    let buf = await keyed.toBuffer()

    if (l.cropBottomPct) {
      const { width, height } = await sharp(buf).metadata()
      buf = await sharp(buf)
        .extract({
          left: 0,
          top: 0,
          width,
          height: Math.round(height * (1 - l.cropBottomPct)),
        })
        .toBuffer()
    }

    await sharp(buf)
      .trim({ threshold: 1 }) // crop the empty artboard away
      .resize({ width: 560, height: 560, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 92, alphaQuality: 100, effort: 6 })
      .toFile(out)

    const [before, after] = [await stat(from), await stat(out)]
    console.log(`  logo  ${l.to.padEnd(20)} ${kb(before.size)} -> ${kb(after.size)}`)
  }
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
