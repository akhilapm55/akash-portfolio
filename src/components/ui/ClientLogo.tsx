import { getLogo, logoHint } from '../../lib/assets'

/**
 * Renders a client's real logo when the asset exists in src/assets/logos/.
 * Until then it sets the client's real name as a typographic wordmark — the
 * name is genuine, and no logo is ever invented or approximated.
 */
export function ClientLogo({
  name,
  logo,
  tone = 'ink',
  className = '',
}: {
  name: string
  logo: string
  tone?: 'ink' | 'paper'
  className?: string
}) {
  const src = getLogo(logo)

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        loading="lazy"
        decoding="async"
        className={`max-h-10 w-auto object-contain transition-opacity duration-500 ${
          tone === 'ink' ? 'opacity-70 hover:opacity-100' : 'opacity-60 hover:opacity-100'
        } ${className}`}
      />
    )
  }

  return (
    <span
      className={`type-thin text-center text-[clamp(0.95rem,1.5vw,1.35rem)] leading-tight transition-colors duration-500 ${
        tone === 'ink' ? 'text-ink/60 group-hover:text-ink' : 'text-paper/55 group-hover:text-paper'
      } ${className}`}
      title={`Wordmark placeholder — drop the real logo at ${logoHint(logo)}`}
      data-logo-slot={logo}
    >
      {name}
    </span>
  )
}
