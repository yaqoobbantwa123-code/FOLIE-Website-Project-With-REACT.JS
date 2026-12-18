import { Link } from 'react-router-dom'
import { GitCompare, ShoppingBag, Trash2, X } from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import EmptyState from '@/components/common/EmptyState'
import BookCover from '@/components/books/BookCover'
import RatingStars from '@/components/common/RatingStars'
import Price from '@/components/common/Price'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { useCompareStore } from '@/store/compareStore'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import { getBooksByIds } from '@/services/catalogService'
import { cn } from '@/utils/helpers'

export default function Compare() {
  const ids = useCompareStore((state) => state.ids)
  const remove = useCompareStore((state) => state.remove)
  const clear = useCompareStore((state) => state.clear)
  const addItem = useCartStore((state) => state.addItem)
  const setCartOpen = useUIStore((state) => state.setCartOpen)
  const books = getBooksByIds(ids)

  const add = (book) => {
    const result = addItem(book.id, 1, book.formats?.[0])
    if (result.success) {
      toast.success('Added to your bag', { description: book.title })
      setCartOpen(true)
    } else {
      toast.error(result.message)
    }
  }

  const rows = [
    { label: 'Price', render: (book) => <Price price={book.price} originalPrice={book.originalPrice} size="sm" /> },
    { label: 'Rating', render: (book) => <RatingStars rating={book.rating} count={book.reviewCount} size="xs" /> },
    { label: 'Author', render: (book) => <Link to={`/authors/${book.authorSlug}`} className="hover:text-accent">{book.author?.name}</Link> },
    { label: 'Category', render: (book) => <Link to={`/category/${book.categorySlug}`} className="hover:text-accent">{book.category?.name}</Link> },
    { label: 'Format', render: (book) => book.formats?.[0] },
    { label: 'Pages', render: (book) => book.pages },
    { label: 'Publisher', render: (book) => book.publisher },
    { label: 'Published', render: (book) => new Date(book.publishedDate).getFullYear() },
    {
      label: 'Availability',
      render: (book) => (
        <span className={book.inStock ? 'text-olive' : 'text-danger'}>
          {book.inStock ? 'In stock' : 'Out of stock'}
        </span>
      ),
    },
  ]

  return (
    <>
      <SEO title="Compare books" description="Compare titles side by side — price, format, rating and details — to choose your next read." noIndex />
      <PageHeader
        eyebrow="Decide between titles"
        title="Compare"
        italic="side by side."
        description="Place up to four books next to each other and compare the things that matter before you choose."
        breadcrumbs={[{ label: 'Compare' }]}
      >
        {books.length > 0 && (
          <Reveal variant="fade-left" delay={0.12}>
            <button
              type="button"
              onClick={() => {
                clear()
                toast.message('Comparison cleared.')
              }}
              className="folio-press inline-flex h-10 items-center gap-2 border border-line px-4 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:border-danger hover:text-danger"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear all
            </button>
          </Reveal>
        )}
      </PageHeader>

      <section className="bg-paper py-12 sm:py-16">
        <div className="container-editorial">
          {books.length === 0 ? (
            <Reveal variant="scale-in">
              <EmptyState
                icon={GitCompare}
                title="Nothing to compare yet"
                description="Use the compare button on any book card to build a shortlist of up to four titles."
                actionLabel="Find books to compare"
                actionTo="/shop"
                className="py-16"
              />
            </Reveal>
          ) : (
            <>
              <Reveal variant="fade-up">
                <div className="overflow-x-auto" data-lenis-prevent>
                <table className="w-full min-w-[720px] border-collapse text-left">
                  <caption className="sr-only">Comparison of selected books</caption>
                  <thead>
                    <tr>
                      <th scope="col" className="w-32 border-b border-line pb-6 align-bottom">
                        <span className="eyebrow">The books</span>
                      </th>
                      {books.map((book) => (
                        <th key={book.id} scope="col" className="border-b border-line p-4 pb-6 align-bottom font-normal">
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() => remove(book.id)}
                              className="folio-press absolute -right-1 -top-1 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-line bg-paper text-faint transition-colors hover:border-danger hover:text-danger"
                              aria-label={`Remove ${book.title} from comparison`}
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                            <Link to={`/book/${book.slug}`} className="group block">
                              <div className="mx-auto w-28 max-w-full">
                                <BookCover book={book} showSpine={false} />
                              </div>
                              <p className="mt-3 line-clamp-2 font-serif text-base leading-snug transition-colors group-hover:text-accent">
                                {book.title}
                              </p>
                            </Link>
                            <button
                              type="button"
                              onClick={() => add(book)}
                              disabled={!book.inStock}
                              className="folio-press mt-2 inline-flex items-center gap-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.1em] text-accent transition-colors hover:text-ink disabled:opacity-40"
                            >
                              <ShoppingBag className="h-3 w-3" /> Add to bag
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, index) => (
                      <tr key={row.label} className={cn(index % 2 === 0 && 'bg-surface/40')}>
                        <th scope="row" className="border-b border-line/70 p-4 align-top text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-faint">
                          {row.label}
                        </th>
                        {books.map((book) => (
                          <td key={book.id} className="border-b border-line/70 p-4 align-top text-sm text-ink">
                            {row.render(book)}
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr>
                      <th scope="row" className="p-4" />
                      {books.map((book) => (
                        <td key={book.id} className="p-4 align-top">
                          <Link
                            to={`/book/${book.slug}`}
                            className="folio-press inline-flex h-10 items-center border border-ink px-4 text-[0.58rem] font-semibold uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper"
                          >
                            View book
                          </Link>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
                </div>
              </Reveal>
              <Reveal variant="fade-in" delay={0.08}>
                <p className="mt-6 text-[0.62rem] text-faint">
                  Comparison is stored in this browser. You can compare up to four titles at once.
                </p>
              </Reveal>
            </>
          )}
        </div>
      </section>
    </>
  )
}
