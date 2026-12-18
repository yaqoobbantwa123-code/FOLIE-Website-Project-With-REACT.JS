import { Star } from 'lucide-react'
import { cn } from '@/utils/helpers'
import { formatNumber } from '@/utils/helpers'

export default function RatingStars({
  rating = 0,
  count,
  size = 'sm',
  showValue = false,
  className,
  dark = false,
}) {
  const sizes = { xs: 'h-3 w-3', sm: 'h-3.5 w-3.5', md: 'h-4 w-4', lg: 'h-5 w-5' }
  const percent = Math.max(0, Math.min(100, (rating / 5) * 100))
  const color = dark ? 'text-gold' : 'text-gold'
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div
        className="relative inline-flex"
        role="img"
        aria-label={`Rated ${rating} out of 5${count ? ` from ${formatNumber(count)} reviews` : ''}`}
      >
        <div className={cn('flex gap-0.5 text-line', color)}>
          {[0, 1, 2, 3, 4].map((index) => (
            <Star key={index} className={cn(sizes[size], 'fill-current opacity-30')} aria-hidden="true" />
          ))}
        </div>
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${percent}%` }}>
          <div className={cn('flex gap-0.5', color)}>
            {[0, 1, 2, 3, 4].map((index) => (
              <Star key={index} className={cn(sizes[size], 'shrink-0 fill-current')} aria-hidden="true" />
            ))}
          </div>
        </div>
      </div>
      {showValue && (
        <span className={cn('text-xs font-medium', dark ? 'text-paper/70' : 'text-muted')}>
          {Number(rating).toFixed(1)}
        </span>
      )}
      {count !== undefined && (
        <span className={cn('text-[0.68rem]', dark ? 'text-paper/50' : 'text-faint')}>
          ({formatNumber(count)})
        </span>
      )}
    </div>
  )
}
