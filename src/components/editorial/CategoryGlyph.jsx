import { cn } from '@/utils/helpers'

const glyphs = {
  arch: <path d="M8 30V17a8 8 0 0 1 16 0v13M12 30V17a4 4 0 0 1 8 0v13" />,
  rules: <><path d="M7 11h18M7 17h18M7 23h12M7 29h15" /></>,
  grid: <><rect x="8" y="8" width="7" height="7" /><rect x="17" y="8" width="7" height="7" /><rect x="8" y="17" width="7" height="7" /><rect x="17" y="17" width="7" height="7" /></>,
  circle: <><circle cx="16" cy="16" r="9" /><circle cx="16" cy="16" r="3.5" /></>,
  oval: <ellipse cx="16" cy="16" rx="8" ry="11" />,
  waves: <><path d="M5 13c4-4 7 4 11 0s7 4 11 0M5 20c4-4 7 4 11 0s7 4 11 0M5 27c4-4 7 4 11 0s7 4 11 0" /></>,
  stairs: <path d="M7 26h6v-6h6v-6h6v-6" />,
  botanical: <><path d="M16 28V9M16 14c-5 0-7-3-7-6 5 0 7 3 7 6ZM16 20c5 0 7-3 7-6-5 0-7 3-7 6Z" /></>,
  sun: <><circle cx="16" cy="16" r="6" /><path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3" /></>,
  brush: <path d="M21 7c5 4 5 12-1 15s-14 1-15-6 4-12 10-11" />,
}

export default function CategoryGlyph({ motif = 'rules', className, size = 'md' }) {
  const sizes = { sm: 'h-5 w-5', md: 'h-8 w-8', lg: 'h-12 w-12' }
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(sizes[size], className)}
      aria-hidden="true"
    >
      {glyphs[motif] || glyphs.rules}
    </svg>
  )
}
