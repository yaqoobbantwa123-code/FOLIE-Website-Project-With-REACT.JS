import { cn } from '@/utils/helpers'

/**
 * Author portrait system — an abstract editorial "plate" using the author's
 * initials, accent colour and archival framing. Keeps the author directory
 * visually rich without external portrait assets.
 */
export default function AuthorPortrait({ author, className, size = 'md', round = false }) {
  if (!author) return null
  const sizes = {
    sm: 'text-2xl',
    md: 'text-4xl',
    lg: 'text-6xl sm:text-7xl',
    xl: 'text-8xl',
  }
  return (
    <div
      className={cn(
        'relative overflow-hidden bg-sand',
        round ? 'rounded-full aspect-square' : 'aspect-[4/5]',
        className,
      )}
      style={{ backgroundColor: author.accent || '#3C4A42' }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
        <circle cx="315" cy="105" r="92" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <circle cx="315" cy="105" r="58" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <path d="M40 430V250a160 160 0 0 1 320 0v180" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
        <line x1="40" y1="430" x2="360" y2="430" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        <line x1="40" y1="452" x2="220" y2="452" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={cn('font-serif font-normal tracking-[0.02em] text-paper/90', sizes[size])}
          style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
        >
          {author.initials || author.name?.split(' ').map((n) => n[0]).join('').slice(0, 2)}
        </span>
        <span className="mt-3 h-px w-10 bg-paper/30" />
        <span className="mt-3 font-sans text-[0.55rem] uppercase tracking-[0.3em] text-paper/50">
          FOLIÉ Authors
        </span>
      </div>
    </div>
  )
}
