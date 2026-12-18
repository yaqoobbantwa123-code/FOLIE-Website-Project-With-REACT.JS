import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search as SearchIcon, TrendingUp, X } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import CatalogView from '@/components/shop/CatalogView'
import BookCover from '@/components/books/BookCover'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { getTrending, searchCatalog } from '@/services/catalogService'
import { popularSearches } from '@/data/navigation'
import Price from '@/components/common/Price'

export default function Search() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const [input, setInput] = useState(q)
  const trending = getTrending(4)
  const results = q ? searchCatalog(q) : []

  useEffect(() => {
    setInput(q)
  }, [q])

  const submit = (event) => {
    event.preventDefault()
    const term = input.trim()
    if (!term) return
    setParams({ q: term })
  }

  const runSearch = (term) => {
    setInput(term)
    setParams({ q: term })
  }

  return (
    <>
      <SEO
        title={q ? `Search: ${q}` : 'Search'}
        description="Search the FOLIÉ collection by title, author, category or ISBN."
        noIndex
      />
      <PageHeader
        eyebrow="Search the collection"
        title={q ? 'Results for' : 'Find your'}
        italic={q ? `“${q}”` : 'next book.'}
        description={
          q
            ? `${results.length} ${results.length === 1 ? 'title' : 'titles'} matched your search. Filter and sort the results below.`
            : 'Search by title, author, category or ISBN. Or begin with one of the shelves our readers return to.'
        }
        breadcrumbs={[{ label: 'Search' }]}
      />

      <div className="border-b border-line bg-paper">
        <div className="container-editorial py-6">
          <Reveal variant="fade-in" delay={0.05}>
            <form onSubmit={submit} role="search" className="flex items-center gap-3 border-b border-ink/30 pb-3 focus-within:border-accent">
            <SearchIcon className="h-5 w-5 shrink-0 text-faint" aria-hidden="true" />
            <input
              type="search"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Titles, authors, categories, ISBN…"
              aria-label="Search the collection"
              className="w-full border-0 bg-transparent font-serif text-xl text-ink placeholder:text-faint/70 focus:outline-none focus:ring-0 sm:text-2xl"
            />
            {input && (
              <button type="button" onClick={() => setInput('')} aria-label="Clear search" className="text-faint hover:text-ink">
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              type="submit"
              className="folio-press shrink-0 bg-ink px-5 py-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
            >
              Search
            </button>
          </form>
          </Reveal>
        </div>
      </div>

      {!q ? (
        <section className="bg-paper py-14 sm:py-20">
          <div className="container-editorial grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5" variant="fade-right">
              <p className="eyebrow-accent">Popular searches</p>
              <StaggerGroup className="mt-4 flex flex-wrap gap-2" variant="fade-up" stagger={0.04}>
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => runSearch(term)}
                    className="folio-press border border-line px-3.5 py-2 text-[0.66rem] uppercase tracking-[0.1em] text-muted transition-colors hover:border-ink hover:text-ink"
                  >
                    {term}
                  </button>
                ))}
              </StaggerGroup>
              <Reveal variant="fade-up" delay={0.18} className="mt-10 border-t border-line pt-6">
                <p className="font-serif text-xl italic leading-relaxed text-muted">
                  “A bookshop is a place where the answer is always another question.”
                </p>
                <p className="mt-2 text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-faint">
                  The FOLIÉ reading room
                </p>
              </Reveal>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal variant="fade-in" className="flex items-center justify-between">
                <p className="eyebrow flex items-center gap-2">
                  <TrendingUp className="h-3.5 w-3.5 text-accent" /> Trending this week
                </p>
                <Link to="/trending" className="text-[0.6rem] uppercase tracking-[0.12em] text-faint hover:text-ink">
                  View all
                </Link>
              </Reveal>
              <StaggerGroup className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4" variant="fade-up" stagger={0.07}>
                {trending.map((book) => (
                  <Link key={book.id} to={`/book/${book.slug}`} className="group">
                    <BookCover book={book} />
                    <p className="mt-3 line-clamp-2 font-serif text-sm leading-snug transition-colors group-hover:text-accent">
                      {book.title}
                    </p>
                    <p className="mt-1 text-[0.56rem] uppercase tracking-[0.1em] text-faint">{book.author?.name}</p>
                    <Price price={book.price} size="sm" showDiscount={false} className="mt-1.5" />
                  </Link>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </section>
      ) : results.length === 0 ? (
        <section className="bg-paper py-16 sm:py-24">
          <div className="container-editorial mx-auto max-w-xl text-center">
            <Reveal variant="scale-in">
              <p className="eyebrow-accent">No results</p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">Nothing on the shelves for “{q}”.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Try a different spelling, an author’s name, or a broader category. You can also ask a bookseller — we answer every request personally.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/shop" className="folio-press inline-flex h-11 items-center bg-ink px-6 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper hover:bg-accent">
                Browse all books
              </Link>
              <Link to="/contact" className="folio-press inline-flex h-11 items-center border border-line px-6 text-[0.62rem] font-semibold uppercase tracking-[0.14em] hover:border-ink">
                Ask a bookseller
              </Link>
            </div>
            <StaggerGroup className="mt-10 flex flex-wrap justify-center gap-2" variant="fade-up" stagger={0.04}>
              {popularSearches.slice(0, 4).map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => runSearch(term)}
                  className="folio-press border border-line px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.1em] text-muted hover:border-ink hover:text-ink"
                >
                  {term}
                </button>
              ))}
            </StaggerGroup>
            </Reveal>
          </div>
        </section>
      ) : (
        <CatalogView
          key={q}
          sourceBooks={results}
          skipQuery
          emptyTitle={`No results for “${q}” with these filters`}
          emptyDescription="Clear the filters to see every title that matched your search."
        />
      )}
    </>
  )
}
