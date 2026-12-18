import { GitCompare } from 'lucide-react'
import { toast } from 'sonner'
import { useCompareStore } from '@/store/compareStore'
import { cn } from '@/utils/helpers'

export default function CompareButton({ bookId, title, className, variant = 'icon' }) {
  const ids = useCompareStore((state) => state.ids)
  const toggle = useCompareStore((state) => state.toggle)
  const active = ids.includes(bookId)

  const handleClick = (event) => {
    event.preventDefault()
    event.stopPropagation()
    const result = toggle(bookId)
    if (result.full) {
      toast.error('Comparison is full', { description: 'Remove a title before adding another.' })
      return
    }
    toast[result.added ? 'success' : 'message'](
      result.added ? 'Added to comparison.' : 'Removed from comparison.',
      { description: title },
    )
  }

  if (variant === 'button') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={active}
        className={cn(
          'folio-press focus-ring inline-flex h-12 items-center justify-center gap-2 border px-6 text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-[color,background-color,border-color,transform] duration-300',
          active ? 'border-accent bg-accent/5 text-accent' : 'border-line text-ink hover:border-ink',
          className,
        )}
      >
        <GitCompare
          className={cn('h-4 w-4 transition-transform duration-300', active && 'scale-110')}
          aria-hidden="true"
        />
        {active ? 'Comparing' : 'Compare'}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? `Remove ${title} from comparison` : `Compare ${title}`}
      title={active ? 'Remove from comparison' : 'Compare'}
      className={cn(
        'folio-press focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-line/70 bg-paper/85 text-ink backdrop-blur-md transition-[color,background-color,border-color,transform] duration-300 hover:border-accent hover:text-accent',
        active && 'border-accent text-accent',
        className,
      )}
    >
      <GitCompare
        className={cn('h-3.5 w-3.5 transition-transform duration-300', active && 'scale-110')}
        aria-hidden="true"
      />
    </button>
  )
}