import { cn } from '@/utils/helpers'

/**
 * FOLIÉ typographic wordmark. Uses Playfair Display with editorial tracking.
 * The accent dot is the only decorative element.
 *
 * `appearance="dark"` renders for an always-dark surface using fixed cream
 * tokens (so it stays readable in both light and dark mode). The legacy
 * `light` prop is supported as an alias for `appearance="dark"`.
 */
export default function BrandLogo({
  className,
  size = 'md',
  tagline = false,
  mark = false,
  as = 'div',
  light = false,
  appearance,
}) {
  const Tag = as
  const onDark = appearance === 'dark' || light
  const sizes = {
    sm: 'text-lg tracking-[0.26em]',
    md: 'text-[1.45rem] sm:text-[1.65rem] tracking-[0.24em]',
    lg: 'text-4xl sm:text-5xl tracking-[0.2em]',
    xl: 'text-6xl sm:text-8xl tracking-[0.14em]',
  }
  return (
    <Tag
      className={cn('inline-flex flex-col items-start leading-none', onDark ? 'text-cream' : 'text-ink', className)}
      aria-label="FOLIÉ — The Art of Reading"
    >
      <span className="inline-flex items-start gap-1">
        <span className={cn('font-serif font-medium uppercase', sizes[size])}>FOLIÉ</span>
        {mark && <span className="mt-1 block h-1 w-1 rounded-full bg-gold" aria-hidden="true" />}
      </span>
      {tagline && (
        <span
          className={cn(
            'mt-2 font-sans text-[0.5rem] font-medium uppercase tracking-[0.4em]',
            onDark ? 'text-cream-muted' : 'text-muted',
          )}
        >
          The Art of Reading
        </span>
      )}
    </Tag>
  )
}
