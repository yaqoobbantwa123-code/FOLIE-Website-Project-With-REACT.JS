import { Link } from 'react-router-dom'
import { Eye, ShoppingBag, ArrowUpRight } from 'lucide-react'
import { toast } from 'sonner'
import BookCover from './BookCover'
import WishlistButton from './WishlistButton'
import CompareButton from './CompareButton'
import RatingStars from '@/components/common/RatingStars'
import Price from '@/components/common/Price'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/utils/helpers'

function Badge({ book }) {
  let label = null
  let tone = 'bg-ink text-paper'
  if (!book.inStock) {
    label = 'Out of stock'
    tone = 'bg-ink/80 text-paper'
  } else if (book.discount > 0) {
    label = `-${book.discount}%`
    tone = 'bg-accent text-paper'
  } else if (book.collection?.includes('new-arrivals')) {
    label = 'New'
    tone = 'bg-olive text-paper'
  } else if (book.collection?.includes('bestsellers')) {
    label = 'Bestseller'
    tone = 'bg-paper/90 text-ink'
  }
  if (!label) return null
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 font-sans text-[0.58rem] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm',
        tone,
      )}
    >
      {label}
    </span>
  )
}

export default function BookCard({
  book,
  layout = 'grid',
  className,
  priority = false,
  showCompare = true,
  reveal = true,
  revealDelay = 0,
}) {
  const addItem = useCartStore((state) => state.addItem)
  const setQuickView = useUIStore((state) => state.setQuickView)
  const setCartOpen = useUIStore((state) => state.setCartOpen)

  if (!book) return null

  const handleAdd = (event) => {
    event.preventDefault()
    event.stopPropagation()
    const result = addItem(book.id, 1, book.formats?.[0] || 'Hardcover')
    if (result.success) {
      toast.success('Added to your bag', {
        description: `${book.title} — ${book.formats?.[0] || 'Hardcover'}`,
        action: { label: 'View bag', onClick: () => setCartOpen(true) },
      })
    } else {
      toast.error(result.message)
    }
  }

  const revealProps = reveal
    ? { 'data-sr': 'fade-up', 'data-sr-delay': revealDelay, 'data-sr-distance': 24, 'data-sr-duration': 0.85 }
    : {}

  if (layout === 'list') {
    return (
      <article
        className={cn('group flex gap-5 border-b border-line py-6 sm:gap-7', className)}
        {...revealProps}
      >
        <Link
          to={`/book/${book.slug}`}
          className="relative block w-24 shrink-0 overflow-hidden sm:w-32 focus-ring"
          aria-label={`View ${book.title}`}
        >
          <div className="transition-transform duration-700 ease-editorial group-hover:scale-[1.03]">
            <BookCover book={book} showSpine={false} />
          </div>
        </Link>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <Link
                to={`/authors/${book.authorSlug}`}
                className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-accent"
              >
                {book.author?.name}
              </Link>
              <h3 className="mt-1.5 font-serif text-xl leading-tight sm:text-2xl">
                <Link to={`/book/${book.slug}`} className="transition-colors duration-300 hover:text-accent">
                  {book.title}
                </Link>
              </h3>
              <p className="mt-2 hidden max-w-xl text-sm leading-relaxed text-muted sm:line-clamp-2">
                {book.description}
              </p>
            </div>
            <Price price={book.price} originalPrice={book.originalPrice} size="md" className="shrink-0" />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <RatingStars rating={book.rating} count={book.reviewCount} size="xs" />
            <span className={cn('text-[0.65rem] uppercase tracking-[0.14em]', book.inStock ? 'text-olive' : 'text-danger')}>
              {book.inStock ? (book.lowStock ? `Only ${book.stock} left` : 'In stock') : 'Out of stock'}
            </span>
            <span className="text-[0.65rem] uppercase tracking-[0.14em] text-faint">{book.formats?.join(' • ')}</span>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleAdd}
              disabled={!book.inStock}
              className="folio-press focus-ring inline-flex h-10 items-center gap-2 border border-ink px-4 text-[0.62rem] font-semibold uppercase tracking-[0.16em] transition-[color,background-color,border-color,transform] duration-300 hover:bg-ink hover:text-paper disabled:opacity-40"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              Add to bag
            </button>
            <Link
              to={`/book/${book.slug}`}
              className="link-underline text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink"
            >
              View details <ArrowUpRight className="h-3 w-3" />
            </Link>
            <WishlistButton bookId={book.id} title={book.title} className="ml-auto sm:ml-0" />
            {showCompare && <CompareButton bookId={book.id} title={book.title} />}
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className={cn('group/card relative flex h-full flex-col', className)} {...revealProps}>
      <div className="relative">
        <Link
          to={`/book/${book.slug}`}
          className="relative block overflow-hidden bg-sand focus-ring"
          aria-label={`View ${book.title} by ${book.author?.name}`}
        >
          <div className="transition-transform duration-700 ease-editorial group-hover/card:scale-[1.025]">
            <BookCover book={book} />
          </div>
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100">
            <BookCover book={book} face="back" showSpine={false} />
          </div>
          {!book.inStock && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-paper/55 backdrop-blur-[1px]">
              <span className="border border-ink/30 bg-paper/90 px-4 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em]">
                Out of stock
              </span>
            </div>
          )}
        </Link>

        <div className="absolute left-3 top-3 z-20 flex flex-col items-start gap-2">
          <Badge book={book} />
          {book.lowStock && book.inStock && (
            <span className="bg-paper/90 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-danger backdrop-blur-sm">
              Only {book.stock} left
            </span>
          )}
        </div>

        <div className="absolute right-3 top-3 z-20 flex flex-col gap-2 transition-opacity duration-300">
          <WishlistButton bookId={book.id} title={book.title} />
        </div>

        <div className="absolute inset-x-3 bottom-3 z-20 flex translate-y-2 items-center gap-2 opacity-0 transition-all duration-500 ease-editorial group-hover/card:translate-y-0 group-hover/card:opacity-100 max-sm:translate-y-0 max-sm:opacity-100">
          <button
            type="button"
            onClick={handleAdd}
            disabled={!book.inStock}
            className="folio-press focus-ring flex h-10 flex-1 items-center justify-center gap-2 bg-ink/95 px-3 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-paper backdrop-blur transition-[color,background-color,transform,opacity] duration-300 hover:bg-accent disabled:opacity-40"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            Add to bag
          </button>
          <button
            type="button"
            onClick={() => setQuickView(book.id)}
            aria-label={`Quick view ${book.title}`}
            title="Quick view"
            className="folio-press focus-ring flex h-10 w-10 items-center justify-center bg-paper/95 text-ink backdrop-blur transition-[color,background-color,transform] duration-300 hover:bg-paper hover:text-accent"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
          </button>
          {showCompare && (
            <CompareButton bookId={book.id} title={book.title} className="h-10 w-10 rounded-none bg-paper/95 backdrop-blur" />
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center justify-between gap-3">
          <Link
            to={`/authors/${book.authorSlug}`}
            className="truncate text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-accent"
          >
            {book.author?.name}
          </Link>
          <span className="shrink-0 text-[0.58rem] uppercase tracking-[0.12em] text-faint">
            {book.formats?.[0]}
          </span>
        </div>
        <h3 className="mt-1.5 font-serif text-[1.1rem] leading-snug tracking-[-0.01em]">
          <Link to={`/book/${book.slug}`} className="transition-colors duration-300 hover:text-accent">
            {book.title}
          </Link>
        </h3>
        <div className="mt-2 flex items-center justify-between gap-3">
          <RatingStars rating={book.rating} count={book.reviewCount} size="xs" />
        </div>
        <div className="mt-3 flex items-end justify-between gap-3">
          <Price price={book.price} originalPrice={book.originalPrice} size="sm" />
          <span className={cn('text-[0.58rem] uppercase tracking-[0.14em]', book.inStock ? 'text-olive' : 'text-danger')}>
            {book.inStock ? 'In stock' : 'Unavailable'}
          </span>
        </div>
      </div>
    </article>
  )
}