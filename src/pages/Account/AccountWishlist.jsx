import { Link } from 'react-router-dom'
import { BookOpen, ShoppingBag, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import EmptyState from '@/components/common/EmptyState'
import Reveal from '@/components/common/Reveal'
import BookGrid from '@/components/books/BookGrid'
import { useWishlistStore } from '@/store/wishlistStore'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import { getBooksByIds } from '@/services/catalogService'

export default function AccountWishlist() {
  const ids = useWishlistStore((state) => state.ids)
  const clear = useWishlistStore((state) => state.clear)
  const addItem = useCartStore((state) => state.addItem)
  const setCartOpen = useUIStore((state) => state.setCartOpen)
  const books = getBooksByIds(ids)

  const addAll = () => {
    let added = 0
    books.forEach((book) => {
      if (book.inStock) {
        const result = addItem(book.id, 1, book.formats?.[0])
        if (result.success) added += 1
      }
    })
    if (added) {
      toast.success(`${added} ${added === 1 ? 'book' : 'books'} added to your bag.`)
      setCartOpen(true)
    } else {
      toast.error('None of these titles are currently in stock.')
    }
  }

  return (
    <>
      <SEO title="My wishlist" noIndex />
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <Reveal variant="fade-up" y={12} duration={0.7}><p className="eyebrow-accent">Saved for later</p></Reveal>
          <Reveal variant="fade-up" y={18} delay={0.06} duration={0.8}><h2 className="mt-2 font-serif text-3xl sm:text-4xl">My reading list.</h2></Reveal>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Reveal variant="fade-in" y={0} duration={0.65}><span className="text-[0.6rem] uppercase tracking-[0.12em] text-faint">{books.length} saved</span></Reveal>
          {books.length > 0 && (
            <>
              <button
                type="button"
                onClick={addAll}
                className="folio-press inline-flex h-10 items-center gap-2 bg-ink px-4 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-paper transition-colors hover:bg-accent"
              >
                <ShoppingBag className="h-3.5 w-3.5" /> Add all
              </button>
              <button
                type="button"
                onClick={() => {
                  clear()
                  toast.message('Reading list cleared.')
                }}
                className="folio-press inline-flex h-10 items-center gap-2 border border-line px-4 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:border-danger hover:text-danger"
              >
                <Trash2 className="h-3.5 w-3.5" /> Clear
              </button>
            </>
          )}
        </div>
      </div>

      {books.length ? (
        <>
          <div className="mt-8">
            <BookGrid books={books} columns={3} />
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <p className="max-w-lg text-[0.7rem] leading-relaxed text-muted">
              Your reading list lives in this browser. It will remain after you close the tab on this device.
            </p>
            <Link to="/shop" className="link-underline text-[0.6rem] font-semibold uppercase tracking-[0.12em]">
              Continue browsing
            </Link>
          </div>
        </>
      ) : (
        <Reveal variant="scale-in" y={14} duration={0.85}>
        <EmptyState
          icon={BookOpen}
          title="Nothing saved yet"
          description="Tap the heart on any book to set it aside. Your reading list will wait for you here."
          actionLabel="Browse the collection"
          actionTo="/shop"
          className="py-14"
        />
        </Reveal>
      )}
    </>
  )
}
