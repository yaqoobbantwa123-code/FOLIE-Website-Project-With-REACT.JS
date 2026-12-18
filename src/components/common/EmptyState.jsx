import { cn } from '@/utils/helpers'
import { Link } from 'react-router-dom'
import Reveal from './Reveal'

export default function EmptyState({
  icon: Icon,
  title = 'Nothing here yet',
  description,
  actionLabel,
  actionTo,
  onAction,
  className,
  light = false,
  reveal = true,
}) {
  const Wrapper = reveal ? Reveal : 'div'
  const wrapperProps = reveal ? { variant: 'scale-in', y: 14, duration: 0.95 } : {}

  return (
    <Wrapper
      {...wrapperProps}
      className={cn('flex flex-col items-center justify-center px-6 py-20 text-center', className)}
    >
      {Icon && (
        <span
          className={cn(
            'mb-6 flex h-16 w-16 items-center justify-center rounded-full border',
            light ? 'border-paper/20 text-paper/60' : 'border-line text-faint',
          )}
        >
          <Icon className="h-6 w-6" strokeWidth={1.25} aria-hidden="true" />
        </span>
      )}
      <h3 className={cn('font-serif text-2xl sm:text-3xl', light ? 'text-paper' : 'text-ink')}>{title}</h3>
      {description && (
        <p className={cn('mt-3 max-w-md text-sm leading-relaxed', light ? 'text-paper/55' : 'text-muted')}>
          {description}
        </p>
      )}
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className={cn(
            'folio-press mt-8 inline-flex h-11 items-center border px-6 text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-colors',
            light
              ? 'border-paper/30 text-paper hover:bg-paper hover:text-ink'
              : 'border-ink text-ink hover:bg-ink hover:text-paper',
          )}
        >
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className={cn(
            'focus-ring folio-press mt-8 inline-flex h-11 items-center border px-6 text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-colors',
            light
              ? 'border-paper/30 text-paper hover:bg-paper hover:text-ink'
              : 'border-ink text-ink hover:bg-ink hover:text-paper',
          )}
        >
          {actionLabel}
        </button>
      )}
    </Wrapper>
  )
}
