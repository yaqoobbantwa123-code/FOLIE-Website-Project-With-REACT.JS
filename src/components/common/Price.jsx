import { cn, formatPrice, discountPercent } from '@/utils/helpers'

export default function Price({ price, originalPrice, size = 'md', className, showDiscount = true, light = false }) {
  const sizes = {
    sm: 'text-sm',
    md: 'text-[0.95rem]',
    lg: 'text-xl',
    xl: 'text-2xl',
  }
  const discount = discountPercent(price, originalPrice)
  return (
    <div className={cn('flex flex-wrap items-baseline gap-2', className)}>
      <span
        className={cn(
          'font-sans font-semibold tabular-nums',
          sizes[size],
          light ? 'text-paper' : 'text-ink',
        )}
      >
        {formatPrice(price)}
      </span>
      {originalPrice && originalPrice > price && (
        <span className={cn('text-xs line-through', light ? 'text-paper/45' : 'text-faint')}>
          {formatPrice(originalPrice)}
        </span>
      )}
      {showDiscount && discount > 0 && (
        <span className="rounded-sm bg-olive/10 px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-olive dark:bg-olive/20 dark:text-olive">
          −{discount}%
        </span>
      )}
    </div>
  )
}
