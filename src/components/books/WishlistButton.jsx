import { Heart } from 'lucide-react'
import { toast } from 'sonner'
import { useWishlistStore } from '@/store/wishlistStore'
import { cn } from '@/utils/helpers'

export default function WishlistButton({
  bookId,
  title,
  variant = 'icon',
  className,
  light = false,
  showLabel = false,
}) {
  const ids = useWishlistStore((state) => state.ids)
  const toggle = useWishlistStore((state) => state.toggle)
  const active = ids.includes(bookId)

  const handleClick = (event) => {
    event.preventDefault()
    event.stopPropagation()
    const added = toggle(bookId)
    toast[added ? 'success' : 'message'](
      added ? 'Saved to your reading list.' : 'Removed from your reading list.',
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
          light
            ? 'border-paper/30 text-paper hover:bg-paper hover:text-ink'
            : active
              ? 'border-accent bg-accent/5 text-accent'
              : 'border-line text-ink hover:border-ink',
          className,
        )}
      >
        <Heart
          className={cn(
            'h-4 w-4 transition-transform duration-300',
            active && 'scale-110 fill-current',
          )}
          aria-hidden="true"
        />
        {active ? 'Saved' : showLabel ? 'Wishlist' : 'Save'}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? `Remove ${title} from wishlist` : `Save ${title} to wishlist`}
      title={active ? 'Remove from wishlist' : 'Save to wishlist'}
      className={cn(
        'folio-press focus-ring flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-[color,background-color,border-color,transform] duration-300',
        active
          ? 'border-accent bg-paper text-accent'
          : 'border-line/70 bg-paper/85 text-ink hover:border-accent hover:text-accent',
        className,
      )}
    >
      <Heart
        className={cn('h-3.5 w-3.5 transition-transform duration-300', active && 'scale-110 fill-current')}
        aria-hidden="true"
      />
    </button>
  )
}