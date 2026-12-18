import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/utils/helpers'

function pageList(page, totalPages) {
  const pages = new Set([1, totalPages, page, page - 1, page + 1])
  if (page <= 3) [2, 3, 4].forEach((value) => pages.add(value))
  if (page >= totalPages - 2) [totalPages - 1, totalPages - 2, totalPages - 3].forEach((value) => pages.add(value))
  return [...pages].filter((value) => value >= 1 && value <= totalPages).sort((a, b) => a - b)
}

export default function Pagination({ page, totalPages, onChange, className, label = 'pagination' }) {
  if (totalPages <= 1) return null
  const pages = pageList(page, totalPages)

  return (
    <nav aria-label={label} className={cn('flex items-center justify-center gap-1.5', className)}>
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className="focus-ring folio-press flex h-9 w-9 items-center justify-center border border-line text-ink transition-colors hover:border-ink disabled:pointer-events-none disabled:opacity-30"
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      {pages.map((value, index) => {
        const previous = pages[index - 1]
        const gap = previous && value - previous > 1
        return (
          <span key={value} className="inline-flex items-center gap-1.5">
            {gap && <span className="px-1 text-xs text-faint" aria-hidden="true">…</span>}
            <button
              type="button"
              onClick={() => onChange(value)}
              aria-current={value === page ? 'page' : undefined}
              className={cn(
                'focus-ring folio-press flex h-9 min-w-9 items-center justify-center border px-2 text-xs font-semibold tabular-nums transition-colors',
                value === page
                  ? 'border-ink bg-ink text-paper'
                  : 'border-line text-muted hover:border-ink hover:text-ink',
              )}
            >
              {value}
            </button>
          </span>
        )
      })}
      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        className="focus-ring folio-press flex h-9 w-9 items-center justify-center border border-line text-ink transition-colors hover:border-ink disabled:pointer-events-none disabled:opacity-30"
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  )
}
