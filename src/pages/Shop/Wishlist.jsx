import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import EmptyState from '@/components/common/EmptyState'
import BookCard from '@/components/books/BookCard'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { useWishlistStore } from '@/store/wishlistStore'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import { getBooksByIds } from '@/services/catalogService'

export default function Wishlist() {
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
      <SEO title="Your reading list" description="Books you have saved to your FOLIÉ reading list." noIndex />
      <PageHeader
        eyebrow="Saved for later"
        title="Your reading"
        italic="list."
        description="Books you have set aside. They stay here across visits, even if you close the tab."
        breadcrumbs={[{ label: 'Wishlist' }]}
      >
        <Reveal variant="fade-left" delay={0.12} className="flex flex-col items-start gap-3 lg:items-end">
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-faint">
            {books.length} {books.length === 1 ? 'title' : 'titles'} saved
          </span>
          {books.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={addAll}
                className="folio-press inline-flex h-10 items-center gap-2 bg-ink px-4 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-paper transition-colors hover:bg-accent"
              >
                <ShoppingBag className="h-3.5 w-3.5" /> Add all to bag
              </button>
              <button
                type="button"
                onClick={() => {
                  clear()
                  toast.message('Reading list cleared.')
                }}
                className="folio-press inline-flex h-10 items-center gap-2 border border-line px-4 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:border-danger hover:text-danger"
              >
                <Trash2 className="h-3.5 w-3.5" /> Clear
              </button>
            </div>
          )}
        </Reveal>
      </PageHeader>

      <section className="bg-paper py-12 sm:py-16">
        <div className="container-editorial">
          {books.length ? (
            <>
              <BookGrid books={books} columns={4} />
              <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
                <p className="max-w-xl text-[0.72rem] leading-relaxed text-muted">
                  Your list is stored in this browser. Sign in to keep a reading list across devices when the FOLIÉ account service is connected.
                </p>
                <Link
                  to="/shop"
                  className="link-underline shrink-0 text-[0.62rem] font-semibold uppercase tracking-[0.14em]"
                >
                  Continue browsing
                </Link>
              </div>
            </>
          ) : (
            <EmptyState
              icon={Heart}
              title="Your reading list is empty"
              description="Tap the heart on any book to set it aside. Nothing is lost — the list waits for you here."
              actionLabel="Browse the collection"
              actionTo="/shop"
              className="py-16"
            />
          )}
        </div>
      </section>
    </>
  )
}
