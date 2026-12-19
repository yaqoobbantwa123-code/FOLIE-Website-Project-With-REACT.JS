import { cn } from '@/utils/helpers'
import ImageReveal from '@/components/common/ImageReveal'

function CoverMotif({ motif = 'rules', accent, fg }) {
  const common = { stroke: accent, fill: 'none', strokeWidth: 1.1, vectorEffect: 'non-scaling-stroke' }
  switch (motif) {
    case 'arch':
      return (
        <svg viewBox="0 0 100 120" className="h-full w-full" aria-hidden="true">
          <path d="M22 112V54a28 28 0 0 1 56 0v58" {...common} />
          <path d="M31 112V55a19 19 0 0 1 38 0v57" {...common} opacity="0.7" />
          <path d="M40 112V56a10 10 0 0 1 20 0v56" {...common} opacity="0.45" />
          <circle cx="50" cy="54" r="2.2" fill={accent} stroke="none" />
          <line x1="12" y1="112" x2="88" y2="112" {...common} opacity="0.5" />
        </svg>
      )
    case 'sun':
      return (
        <svg viewBox="0 0 100 120" className="h-full w-full" aria-hidden="true">
          <circle cx="50" cy="62" r="21" {...common} />
          <circle cx="50" cy="62" r="13" {...common} opacity="0.55" />
          {Array.from({ length: 12 }).map((_, index) => {
            const angle = (index * Math.PI * 2) / 12
            return (
              <line
                key={index}
                x1={50 + Math.cos(angle) * 27}
                y1={62 + Math.sin(angle) * 27}
                x2={50 + Math.cos(angle) * 34}
                y2={62 + Math.sin(angle) * 34}
                {...common}
                opacity="0.65"
              />
            )
          })}
          <line x1="50" y1="104" x2="50" y2="92" {...common} opacity="0.4" />
        </svg>
      )
    case 'oval':
      return (
        <svg viewBox="0 0 100 120" className="h-full w-full" aria-hidden="true">
          <ellipse cx="50" cy="60" rx="27" ry="38" {...common} />
          <ellipse cx="50" cy="60" rx="19" ry="29" {...common} opacity="0.6" />
          <ellipse cx="50" cy="60" rx="10" ry="18" {...common} opacity="0.35" />
          <circle cx="50" cy="60" r="1.8" fill={accent} stroke="none" />
        </svg>
      )
    case 'waves':
      return (
        <svg viewBox="0 0 100 120" className="h-full w-full" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <path
              key={row}
              d={`M10 ${40 + row * 9} C 24 ${32 + row * 9}, 34 ${48 + row * 9}, 50 ${40 + row * 9} S 76 ${48 + row * 9}, 90 ${40 + row * 9}`}
              {...common}
              opacity={0.8 - row * 0.1}
            />
          ))}
        </svg>
      )
    case 'grid':
      return (
        <svg viewBox="0 0 100 120" className="h-full w-full" aria-hidden="true">
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={18 + col * 17}
                y={30 + row * 17}
                width="13"
                height="13"
                {...common}
                opacity={row === 1 && col === 2 ? 1 : 0.35 + ((row + col) % 3) * 0.12}
              />
            )),
          )}
          <rect x="45" y="56" width="13" height="13" fill={accent} stroke="none" opacity="0.9" />
        </svg>
      )
    case 'stairs':
      return (
        <svg viewBox="0 0 100 120" className="h-full w-full" aria-hidden="true">
          <path d="M18 100h16V84h16V68h16V52h16" {...common} />
          <path d="M18 108h16V92h16V76h16V60h16" {...common} opacity="0.5" />
          <line x1="18" y1="34" x2="82" y2="34" {...common} opacity="0.35" />
        </svg>
      )
    case 'botanical':
      return (
        <svg viewBox="0 0 100 120" className="h-full w-full" aria-hidden="true">
          <path d="M50 108V34" {...common} />
          {[0, 1, 2, 3].map((index) => {
            const y = 46 + index * 15
            return (
              <g key={index}>
                <path d={`M50 ${y} C 36 ${y - 4}, 30 ${y + 6}, 28 ${y + 12}`} {...common} opacity="0.75" />
                <path d={`M50 ${y + 7} C 64 ${y + 3}, 70 ${y + 13}, 72 ${y + 19}`} {...common} opacity="0.55" />
              </g>
            )
          })}
          <circle cx="50" cy="29" r="4.5" {...common} />
          <circle cx="50" cy="29" r="1.6" fill={accent} stroke="none" />
        </svg>
      )
    case 'brush':
      return (
        <svg viewBox="0 0 100 120" className="h-full w-full" aria-hidden="true">
          <path
            d="M68 34c10 6 12 20 4 28-7 7-19 6-25 0-7-7-6-19 2-25 6-4 13-5 19-3z"
            fill={accent}
            opacity="0.14"
            stroke="none"
          />
          <path d="M70 33c9 7 11 21 2 29s-23 6-30-3-4-22 6-27c7-3 15-3 22 1z" {...common} />
          <circle cx="55" cy="51" r="2" fill={accent} stroke="none" />
          <line x1="30" y1="96" x2="70" y2="96" {...common} opacity="0.3" />
        </svg>
      )
    case 'circle':
    default:
      return (
        <svg viewBox="0 0 100 120" className="h-full w-full" aria-hidden="true">
          <circle cx="50" cy="58" r="30" {...common} />
          <circle cx="50" cy="58" r="14" fill={accent} stroke="none" opacity="0.85" />
          <line x1="12" y1="58" x2="74" y2="58" {...common} opacity="0.35" />
        </svg>
      )
  }
}

/**
 * FOLIÃ‰ book cover system. The house editions are rendered typographically:
 * cloth-bound colour fields, a single-line motif and a strict typographic grid.
 * Rendering covers locally keeps loading instant and the shelf visually coherent.
 */
export default function BookCover({
  book,
  className,
  face = 'front',
  showSpine = true,
  reveal = false,
  revealVariant = 'image',
  revealDelay = 0,
}) {
  if (!book) return null
  const { cover = {}, title, author, category, excerpt, publisher = 'Folié Editions' } = book
  const bg = cover.bg || '#2C3A33'
  const fg = cover.fg || '#F1E7D3'
  const accent = cover.accent || '#B18A59'

  const titleLength = title?.length || 0
  const titleSize = titleLength > 42 ? '6.1cqw' : titleLength > 30 ? '7cqw' : titleLength > 18 ? '8.4cqw' : '9.6cqw'
  const authorSize = '3.1cqw'

  const BackCover = (
    <div
      className={cn('relative aspect-[2/3] w-full overflow-hidden', className)}
      style={{ backgroundColor: '#EDE4D3', color: '#2B2721' }}
      aria-label={`Back cover of ${title}`}
    >
      <div className="absolute inset-0 opacity-[0.35]" style={{ backgroundImage: 'radial-gradient(rgba(43,39,33,0.28) 0.5px, transparent 0.5px)', backgroundSize: '4px 4px' }} />
      <div className="relative flex h-full flex-col p-[8%]">
        <div className="flex items-center justify-between">
          <span className="font-sans text-[2.3cqw] font-semibold uppercase tracking-[0.3em]" style={{ color: '#76543C' }}>
            FOLIÃ‰
          </span>
          <span className="font-sans text-[2.2cqw] uppercase tracking-[0.22em] opacity-50">
            {category?.name}
          </span>
        </div>
        <div className="my-[7%] h-px w-full bg-[#2B2721]/15" />
        <p
          className="font-serif italic leading-[1.45] opacity-80"
          style={{ fontSize: titleLength > 42 ? '3.2cqw' : '3.6cqw' }}
        >
          {excerpt ? `“${excerpt.replace(/^“|”$/g, '').slice(0, 170)}…”` : 'A FOLIÃ‰ edition, made to be read slowly and kept.'}
        </p>
        <div className="mt-auto space-y-[3%]">
          <div className="h-px w-1/3 bg-[#76543C]/40" />
          <p className="font-sans text-[2.4cqw] uppercase tracking-[0.22em] opacity-55">{publisher}</p>
          <p className="font-sans text-[2.2cqw] tracking-wide opacity-45">cloth • sewn binding • 120gsm</p>
        </div>
      </div>
    </div>
  )

  if (face === 'back') {
    return reveal ? (
      <ImageReveal variant={revealVariant} delay={revealDelay} className="block w-full">
        {BackCover}
      </ImageReveal>
    ) : (
      BackCover
    )
  }

  const FrontCover = (
    <div
      className={cn('group/cover relative aspect-[2/3] w-full overflow-hidden', className)}
      style={{
        backgroundColor: bg,
        color: fg,
        containerType: 'inline-size',
        boxShadow: '0 22px 45px -22px rgba(24,20,15,0.55)',
      }}
      aria-label={`${title} by ${author?.name}`}
    >
      {showSpine && (
        <div
          className="absolute inset-y-0 left-0 z-10 w-[3.2%]"
          style={{
            background: `linear-gradient(90deg, rgba(0,0,0,0.36), rgba(255,255,255,0.10) 55%, rgba(0,0,0,0.12))`,
            boxShadow: 'inset -1px 0 0 rgba(255,255,255,0.18)',
          }}
          aria-hidden="true"
        />
      )}
      <div className="cover-sheen pointer-events-none absolute inset-0 z-10" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 z-[5] opacity-40"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.16) 0.5px, transparent 0.5px)',
          backgroundSize: '3px 3px',
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-[4.5%] z-10 border" style={{ borderColor: `${fg}22` }} aria-hidden="true" />

      <div className="relative z-10 flex h-full flex-col p-[7%]">
        <div className="flex items-start justify-between gap-2">
          <span className="font-sans font-semibold uppercase" style={{ fontSize: '2.5cqw', letterSpacing: '0.24em', color: fg }}>
            FOLIÃ‰
          </span>
          <span className="font-sans uppercase opacity-55" style={{ fontSize: '2.1cqw', letterSpacing: '0.18em' }}>
            {book.formats?.[0] === 'Hardcover' ? 'Clothbound' : 'Edition'}
          </span>
        </div>

        <div className="mx-auto mt-[4%] h-[27%] w-[42%]" aria-hidden="true">
          <CoverMotif motif={cover.motif} accent={accent} fg={fg} />
        </div>

        <div className="mt-auto">
          {category && (
            <p className="mb-[4%] font-sans uppercase opacity-60" style={{ fontSize: '2.15cqw', letterSpacing: '0.24em' }}>
              {category.name}
            </p>
          )}
          <h3
            className="font-serif font-medium uppercase"
            style={{ fontSize: titleSize, lineHeight: 1.08, letterSpacing: '0.012em', color: fg }}
          >
            {title}
          </h3>
          <div className="my-[4%] h-px w-1/4" style={{ backgroundColor: `${accent}AA` }} aria-hidden="true" />
          <p className="font-sans uppercase opacity-85" style={{ fontSize: authorSize, letterSpacing: '0.13em' }}>
            {author?.name || 'FOLIÃ‰'}
          </p>
        </div>
      </div>
    </div>
  )

  return reveal ? (
    <ImageReveal variant={revealVariant} delay={revealDelay} className="block w-full">
      {FrontCover}
    </ImageReveal>
  ) : (
    FrontCover
  )
}