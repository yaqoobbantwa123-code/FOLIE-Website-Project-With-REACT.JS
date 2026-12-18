import { cn } from '@/utils/helpers'

const palettes = [
  { bg: '#E4DAC6', ink: '#2B2924', accent: '#8A5C3F', soft: '#D3C3A6' },
  { bg: '#31403A', ink: '#F1E7D3', accent: '#C2A06F', soft: '#3D4E46' },
  { bg: '#C9A99F', ink: '#2E2723', accent: '#7C4A3C', soft: '#DCC0B5' },
  { bg: '#D5CDBB', ink: '#2A2620', accent: '#53634F', soft: '#C3B89F' },
  { bg: '#69463A', ink: '#F4E9D7', accent: '#D3AE7B', soft: '#7A5546' },
  { bg: '#C6BFA9', ink: '#262420', accent: '#42605C', soft: '#B4AC93' },
]

const hash = (value = '') =>
  value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)

/**
 * Locally rendered editorial artwork for the journal and story surfaces.
 * Abstract still-life compositions in the FOLIÉ palette — no external images,
 * no broken assets, consistent with the house visual language.
 */
export default function EditorialArt({ seed = 'folie', variant, className, label, compact = false }) {
  const index = variant ?? hash(seed) % palettes.length
  const palette = palettes[index % palettes.length]
  const mode = index % 3
  const gid = `grain-${index}-${hash(seed)}`

  return (
    <div className={cn('relative overflow-hidden', className)} style={{ backgroundColor: palette.bg }}>
      <svg viewBox="0 0 800 600" className="h-full w-full" role="img" aria-label={label || 'FOLIÉ editorial artwork'} preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id={gid}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.08" />
            </feComponentTransfer>
          </filter>
          <linearGradient id={`shade-${gid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.12" />
            <stop offset="60%" stopColor="#000000" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill={palette.bg} />
        <rect width="800" height="600" fill={`url(#shade-${gid})`} />

        {mode === 0 && (
          <g>
            <path d="M250 520V250a150 150 0 0 1 300 0v270" fill="none" stroke={palette.accent} strokeWidth="1.5" opacity="0.85" />
            <path d="M295 520V255a105 105 0 0 1 210 0v265" fill="none" stroke={palette.ink} strokeWidth="1" opacity="0.35" />
            <circle cx="590" cy="150" r="62" fill={palette.accent} opacity="0.85" />
            <rect x="180" y="418" width="210" height="22" fill={palette.ink} opacity="0.85" />
            <rect x="196" y="396" width="180" height="22" fill={palette.ink} opacity="0.55" />
            <rect x="212" y="374" width="148" height="22" fill={palette.ink} opacity="0.3" />
            <line x1="120" y1="520" x2="680" y2="520" stroke={palette.ink} strokeWidth="1" opacity="0.3" />
          </g>
        )}

        {mode === 1 && (
          <g>
            <path d="M170 390c80-40 160-40 230 0 70-40 150-40 230 0v80c-80-36-160-36-230 0-70-36-150-36-230 0z" fill="none" stroke={palette.ink} strokeWidth="1.5" />
            <path d="M400 390v80" stroke={palette.ink} strokeWidth="1.2" opacity="0.6" />
            <path d="M270 356c20-42 58-66 98-70-6 42-36 76-78 86" fill="none" stroke={palette.accent} strokeWidth="1.4" />
            <path d="M530 356c-20-42-58-66-98-70 6 42 36 76 78 86" fill="none" stroke={palette.accent} strokeWidth="1.4" />
            <circle cx="580" cy="180" r="54" fill="none" stroke={palette.accent} strokeWidth="1.5" />
            <circle cx="580" cy="180" r="38" fill="none" stroke={palette.accent} strokeWidth="1" opacity="0.5" />
            <line x1="150" y1="316" x2="650" y2="316" stroke={palette.ink} strokeWidth="1" opacity="0.25" />
            <text x="400" y="530" textAnchor="middle" fontFamily="Georgia, serif" fontSize="18" letterSpacing="8" fill={palette.ink} opacity="0.45">FOLIÉ JOURNAL</text>
          </g>
        )}

        {mode === 2 && (
          <g>
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={190 + col * 108}
                  y={160 + row * 108}
                  width="78"
                  height="78"
                  fill="none"
                  stroke={palette.ink}
                  strokeWidth="1"
                  opacity={row === 1 && col === 2 ? 0.9 : 0.28}
                />
              )),
            )}
            <rect x="406" y="268" width="78" height="78" fill={palette.accent} opacity="0.85" />
            <path d="M150 500h500" stroke={palette.ink} strokeWidth="1" opacity="0.3" />
            <path d="M150 500c120-60 230-60 350 0" fill="none" stroke={palette.accent} strokeWidth="1.2" opacity="0.6" />
          </g>
        )}

        <rect width="800" height="600" filter={`url(#${gid})`} opacity="0.5" />
      </svg>
      {!compact && (
        <span className="absolute bottom-5 left-5 font-sans text-[0.55rem] font-semibold uppercase tracking-[0.28em]" style={{ color: palette.ink, opacity: 0.6 }}>
          The FOLIÉ Journal
        </span>
      )}
    </div>
  )
}
