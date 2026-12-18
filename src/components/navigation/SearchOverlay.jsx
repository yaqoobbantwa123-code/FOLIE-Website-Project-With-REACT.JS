import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, X, ArrowRight, TrendingUp } from 'lucide-react'
import BookCover from '@/components/books/BookCover'
import BrandLogo from '@/components/common/BrandLogo'
import Price from '@/components/common/Price'
import { useUIStore } from '@/store/uiStore'
import { useDebounce, useScrollLock } from '@/hooks/useUI'
import { getSearchSuggestions, getTrending } from '@/services/catalogService'
import { popularSearches } from '@/data/navigation'
import { cn } from '@/utils/helpers'

export default function SearchOverlay() {
  const open = useUIStore((state) => state.searchOpen)
  const setSearchOpen = useUIStore((state) => state.setSearchOpen)
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query, 180)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  useScrollLock(open)

  const suggestions = debounced.trim() ? getSearchSuggestions(debounced, 5) : { books: [], authors: [], categories: [] }
  const trending = getTrending(4)
  const hasResults =
    suggestions.books.length || suggestions.authors.length || suggestions.categories.length

  useEffect(() => {
    if (!open) return
    const timer = setTimeout(() => inputRef.current?.focus(), 80)
    const handleKey = (event) => event.key === 'Escape' && setSearchOpen(false)
    document.addEventListener('keydown', handleKey)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open, setSearchOpen])

  useEffect(() => {
    if (!open) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [open])

  const close = () => setSearchOpen(false)

  const submit = (event) => {
    event.preventDefault()
    if (!query.trim()) return
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    close()
  }

  const searchFor = (term) => {
    setQuery(term)
    navigate(`/search?q=${encodeURIComponent(term)}`)
    close()
  }

  return (
    <div className={cn('fixed inset-0 z-[90]', open ? 'pointer-events-auto' : 'pointer-events-none')}>
      <div
        className={cn(
          'absolute inset-0 bg-paper/98 backdrop-blur-sm transition-opacity duration-500',
          open ? 'opacity-100' : 'opacity-0',
        )}
      />
      <div
        className={cn(
          'relative flex h-full flex-col transition-all duration-500 ease-editorial',
          open ? 'translate-y-0 scale-100 opacity-100' : '-translate-y-4 scale-[0.995] opacity-0',
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Search FOLIE"
      >
        <div className="border-b border-line">
          <div className="container-editorial flex h-[68px] items-center justify-between lg:h-[78px]">
            <Link to="/" onClick={close} aria-label="FOLIE home">
              <BrandLogo size="sm" />
            </Link>
            <button
              type="button"
              onClick={close}
              className="focus-ring folio-press flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:text-ink"
            >
              Close <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto" data-lenis-prevent>
          <div className="container-editorial mx-auto max-w-4xl py-10 sm:py-14">
            <p className="eyebrow-accent">Search the collection</p>
            <form onSubmit={submit} className="mt-6" role="search">
              <div className="flex items-center gap-4 border-b border-ink/25 pb-4 focus-within:border-accent">
                <Search className="h-6 w-6 shrink-0 text-faint" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Titles, authors, categories..."
                  aria-label="Search titles, authors and categories"
                  className="w-full border-0 bg-transparent font-serif text-2xl text-ink placeholder:text-faint/70 focus:outline-none focus:ring-0 sm:text-4xl"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="focus-ring folio-press text-faint transition-colors duration-300 hover:text-ink"
                    aria-label="Clear search"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            </form>

            {!query && (
              <>
                <div className="mt-10">
                  <p className="eyebrow">Popular searches</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {popularSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => searchFor(term)}
                        className="folio-press border border-line px-3.5 py-2 text-[0.66rem] uppercase tracking-[0.1em] text-muted transition-all duration-300 hover:border-ink hover:text-ink"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-12">
                  <div className="flex items-center justify-between">
                    <p className="eyebrow flex items-center gap-2">
                      <TrendingUp className="h-3.5 w-3.5 text-accent" /> Trending now
                    </p>
                    <Link to="/trending" onClick={close} className="text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink">
                      View all
                    </Link>
                  </div>
                  <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4">
                    {trending.map((book) => (
                      <Link key={book.id} to={`/book/${book.slug}`} onClick={close} className="group">
                        <BookCover book={book} />
                        <p className="mt-3 font-serif text-sm leading-snug transition-colors duration-300 group-hover:text-accent">
                          {book.title}
                        </p>
                        <p className="mt-1 text-[0.58rem] uppercase tracking-[0.12em] text-faint">{book.author?.name}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}

            {query && (
              <div className="mt-10 space-y-10">
                {!hasResults && (
                  <div className="border border-line bg-surface/40 px-6 py-12 text-center">
                    <p className="font-serif text-2xl">No results for &ldquo;{query}&rdquo;</p>
                    <p className="mx-auto mt-3 max-w-md text-sm text-muted">
                      We could not find that title. Try an author, a category, or a different spelling - or browse the full collection.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <Link to="/shop" onClick={close} className="folio-press inline-flex h-10 items-center bg-ink px-5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent">
                        Browse all books
                      </Link>
                      <Link to="/contact" onClick={close} className="folio-press inline-flex h-10 items-center border border-line px-5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] transition-colors hover:border-ink">
                        Request a title
                      </Link>
                    </div>
                  </div>
                )}

                {suggestions.books.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between">
                      <p className="eyebrow">Books</p>
                      <Link to={`/search?q=${encodeURIComponent(query)}`} onClick={close} className="text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-accent transition-colors hover:text-ink">
                        View all results
                      </Link>
                    </div>
                    <ul className="mt-4 divide-y divide-line border-y border-line">
                      {suggestions.books.map((book) => (
                        <li key={book.id}>
                          <Link to={`/book/${book.slug}`} onClick={close} className="group flex items-center gap-4 py-3 transition-colors">
                            <div className="w-11 shrink-0">
                              <BookCover book={book} showSpine={false} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-serif text-base leading-tight transition-colors duration-300 group-hover:text-accent">{book.title}</p>
                              <p className="mt-0.5 text-[0.6rem] uppercase tracking-[0.12em] text-muted">{book.author?.name}</p>
                            </div>
                            <div className="shrink-0 text-right">
                              <Price price={book.price} originalPrice={book.originalPrice} size="sm" showDiscount={false} />
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-faint transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="grid gap-8 sm:grid-cols-2">
                  {suggestions.authors.length > 0 && (
                    <div>
                      <p className="eyebrow">Authors</p>
                      <ul className="mt-4 space-y-2">
                        {suggestions.authors.map((author) => (
                          <li key={author.slug}>
                            <Link to={`/authors/${author.slug}`} onClick={close} className="flex items-center justify-between border-b border-line py-2 text-sm transition-colors duration-300 hover:text-accent">
                              <span className="font-serif text-base">{author.name}</span>
                              <span className="text-[0.58rem] uppercase tracking-[0.1em] text-faint">{author.location}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {suggestions.categories.length > 0 && (
                    <div>
                      <p className="eyebrow">Categories</p>
                      <ul className="mt-4 space-y-2">
                        {suggestions.categories.map((category) => (
                          <li key={category.slug}>
                            <Link to={`/category/${category.slug}`} onClick={close} className="flex items-center justify-between border-b border-line py-2 text-sm transition-colors duration-300 hover:text-accent">
                              <span className="font-serif text-base">{category.name}</span>
                              <span className="text-[0.58rem] uppercase tracking-[0.1em] text-faint">{category.tagline}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
