import { Link } from 'react-router-dom'
import { ShoppingBag, ArrowRight, Check } from 'lucide-react'
import { toast } from 'sonner'
import Modal from '@/components/common/Modal'
import BookCover from './BookCover'
import RatingStars from '@/components/common/RatingStars'
import Price from '@/components/common/Price'
import WishlistButton from './WishlistButton'
import { useUIStore } from '@/store/uiStore'
import { useCartStore } from '@/store/cartStore'
import { getBookById } from '@/services/catalogService'
import { getFormatPrice } from '@/utils/pricing'

export default function QuickViewModal() {
  const quickViewId = useUIStore((state) => state.quickViewId)
  const setQuickView = useUIStore((state) => state.setQuickView)
  const setCartOpen = useUIStore((state) => state.setCartOpen)
  const addItem = useCartStore((state) => state.addItem)
  const book = quickViewId ? getBookById(quickViewId) : null

  const handleAdd = () => {
    if (!book) return
    const result = addItem(book.id, 1, book.formats?.[0])
    if (result.success) {
      setQuickView(null)
      setCartOpen(true)
      toast.success('Added to your bag', { description: book.title })
    } else {
      toast.error(result.message)
    }
  }

  return (
    <Modal open={Boolean(book)} onClose={() => setQuickView(null)} size="xl" hideClose={false}>
      {book && (
        <div className="grid gap-8 p-6 pt-12 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:p-10">
          <div className="animate-fade-up">
            <div className="mx-auto w-full max-w-[240px] sm:mx-0">
              <BookCover book={book} />
            </div>
          </div>

          <div className="animate-fade-up flex flex-col" style={{ animationDelay: '60ms' }}>
            <p className="eyebrow-accent">{book.category?.name} • {book.formats?.[0]}</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">{book.title}</h2>
            <Link
              to={`/authors/${book.authorSlug}`}
              onClick={() => setQuickView(null)}
              className="mt-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-accent"
            >
              {book.author?.name}
            </Link>
            <RatingStars rating={book.rating} count={book.reviewCount} size="sm" className="mt-4" showValue />
            <Price price={getFormatPrice(book, book.formats?.[0])} originalPrice={book.originalPrice} size="lg" className="mt-4" />
            <p className="mt-5 line-clamp-4 text-sm leading-relaxed text-muted">{book.description}</p>
            <div className="mt-5 grid grid-cols-2 gap-3 border-y border-line py-4 text-xs">
              <div>
                <span className="text-faint">Publisher</span>
                <p className="mt-1 font-medium">{book.publisher}</p>
              </div>
              <div>
                <span className="text-faint">Pages</span>
                <p className="mt-1 font-medium">{book.pages}</p>
              </div>
              <div>
                <span className="text-faint">Language</span>
                <p className="mt-1 font-medium">{book.language}</p>
              </div>
              <div>
                <span className="text-faint">Availability</span>
                <p className={book.inStock ? 'mt-1 font-medium text-olive' : 'mt-1 font-medium text-danger'}>
                  {book.inStock ? 'In stock' : 'Out of stock'}
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleAdd}
                disabled={!book.inStock}
                className="folio-press focus-ring inline-flex h-12 flex-1 items-center justify-center gap-2 bg-ink px-6 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-paper transition-[color,background-color,transform] duration-300 hover:bg-accent disabled:opacity-40"
              >
                <ShoppingBag className="h-4 w-4" /> Add to bag
              </button>
              <WishlistButton bookId={book.id} title={book.title} variant="icon" />
              <Link
                to={`/book/${book.slug}`}
                onClick={() => setQuickView(null)}
                className="folio-press focus-ring inline-flex h-12 items-center gap-2 border border-line px-5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] transition-[color,border-color,transform] duration-300 hover:border-ink"
              >
                Full details <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <p className="mt-4 flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.14em] text-faint">
              <Check className="h-3.5 w-3.5 text-olive" /> Free standard delivery over €60
            </p>
          </div>
        </div>
      )}
    </Modal>
  )
}