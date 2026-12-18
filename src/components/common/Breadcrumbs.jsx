import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { cn } from '@/utils/helpers'

export default function Breadcrumbs({ items = [], className, light = false, appearance }) {
  const onDark = appearance === 'dark' || light
  return (
    <nav aria-label="Breadcrumb" className={cn('flex flex-wrap items-center gap-2 text-[0.68rem]', className)}>
      <Link
        to="/"
        className={cn(
          'uppercase tracking-[0.14em] transition-colors duration-300',
          onDark ? 'text-cream-muted hover:text-cream' : 'text-faint hover:text-ink',
        )}
      >
        Home
      </Link>
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <span key={`${item.label}-${index}`} className="inline-flex items-center gap-2">
            <ChevronRight className={cn('h-3 w-3', onDark ? 'text-cream-faint' : 'text-faint/60')} aria-hidden="true" />
            {isLast || !item.to ? (
              <span
                aria-current={isLast ? 'page' : undefined}
                className={cn(
                  'uppercase tracking-[0.14em]',
                  onDark ? 'text-cream' : 'text-muted',
                )}
              >
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className={cn(
                  'uppercase tracking-[0.14em] transition-colors duration-300',
                  onDark ? 'text-cream-muted hover:text-cream' : 'text-faint hover:text-ink',
                )}
              >
                {item.label}
              </Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}
