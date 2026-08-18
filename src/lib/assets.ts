/* ============================================================================
   ASSET RESOLUTION
   ----------------------------------------------------------------------------
   Real photography and real client logos are dropped into these two folders and
   wire themselves up by filename. Nothing is bundled until a file exists, so the
   site ships with zero stock imagery and zero invented logos.

     src/assets/media/<name>.(jpg|jpeg|png|webp|avif)   →  <Figure media="<name>" />
     src/assets/logos/<name>.(svg|png|webp)             →  <ClientLogo logo="<name>" />

   Until a file is present the component renders a designed placeholder slot
   that names the exact file it is waiting for.
   ========================================================================== */

type GlobMap = Record<string, string>

const mediaFiles = import.meta.glob('../assets/media/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as GlobMap

const logoFiles = import.meta.glob('../assets/logos/*.{svg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as GlobMap

const stem = (path: string) => path.split('/').pop()!.replace(/\.[^.]+$/, '')

const index = (files: GlobMap): Record<string, string> =>
  Object.entries(files).reduce<Record<string, string>>((acc, [path, url]) => {
    acc[stem(path)] = url
    return acc
  }, {})

const MEDIA = index(mediaFiles)
const LOGOS = index(logoFiles)

export const getMedia = (name: string): string | null => MEDIA[name] ?? null
export const getLogo = (name: string): string | null => LOGOS[name] ?? null

/** Filename a missing asset should be saved as — surfaced in the placeholder. */
export const mediaHint = (name: string) => `src/assets/media/${name}.jpg`
export const logoHint = (name: string) => `src/assets/logos/${name}.svg`
