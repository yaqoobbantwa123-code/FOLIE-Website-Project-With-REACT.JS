import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ArrowRight } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import AuthorPortrait from '@/components/editorial/AuthorPortrait'
import BookCover from '@/components/books/BookCover'
import { getAuthors, getBooksByAuthor } from '@/services/catalogService'
import { initialLetters } from '@/utils/helpers'

const letters = ['All', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')]

export default function Authors() {
  const authors = getAuthors()
  const featured = authors.filter((author) => author.featured).slice(0, 3)
  const [query, setQuery] = useState('')
  const [letter, setLetter] = useState('All')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return authors.filter((author) => {
      const matchesTerm = !term || author.name.toLowerCase().includes(term) || author.location?.toLowerCase().includes(term)
      const matchesLetter = letter === 'All' || author.name.toUpperCase().startsWith(letter)
      return matchesTerm && matchesLetter
    })
  }, [authors, query, letter])

  return (
    <>
      <SEO
        title="Authors"
        description="Meet the thirty writers on the FOLIÉ shelves — novelists, essayists, critics and thinkers from around the world."
      />
      <PageHeader
        eyebrow="The writers"
        title="The people behind"
        italic="the pages."
        description="Thirty writers, translators and thinkers from around the world. Read their portraits, follow their shelves and find the book to begin with."
        breadcrumbs={[{ label: 'Authors' }]}
      >
        <Reveal variant="fade-left" delay={0.12}>
          <p className="font-serif text-5xl leading-none text-line">30</p>
        </Reveal>
      </PageHeader>

      <section className="border-b border-line bg-paper py-12 sm:py-16">
        <div className="container-editorial">
          <Reveal variant="fade-up">
            <p className="eyebrow-accent">In the spotlight</p>
          </Reveal>
          <StaggerGroup className="mt-6 grid gap-6 md:grid-cols-3">
            {featured.map((author) => {
              const books = getBooksByAuthor(author.slug)
              return (
                <Link
                  key={author.slug}
                  to={`/authors/${author.slug}`}
                  className="group relative flex gap-5 border border-line bg-surface/40 p-5 transition-colors hover:border-accent/40"
                >
                  <div className="w-24 shrink-0 overflow-hidden sm:w-28">
                    <AuthorPortrait author={author} size="md" className="h-full transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-accent">{author.role}</span>
                    <h2 className="mt-1.5 font-serif text-xl leading-tight transition-colors group-hover:text-accent">
                      {author.name}
                    </h2>
                    <p className="mt-1 text-[0.6rem] uppercase tracking-[0.1em] text-faint">{author.location}</p>
                    <p className="mt-2 line-clamp-2 text-[0.72rem] leading-relaxed text-muted">{author.short}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[0.58rem] font-semibold uppercase tracking-[0.12em]">
                      {books.length} {books.length === 1 ? 'book' : 'books'}
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-paper py-12 sm:py-16 lg:py-20">
        <div className="container-editorial">
          <div className="flex flex-col gap-6 border-b border-line pb-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow-accent">The directory</p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl">All authors, A–Z</h2>
            </div>
            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name or city"
                aria-label="Search authors"
                className="field pl-7"
              />
            </div>
          </div>

          <div className="no-scrollbar mt-5 flex gap-1 overflow-x-auto">
            {letters.map((entry) => (
              <button
                key={entry}
                type="button"
                onClick={() => setLetter(entry)}
                className={
                  entry === letter
                    ? 'flex h-8 w-8 shrink-0 items-center justify-center bg-ink text-[0.62rem] font-semibold text-paper'
                    : 'flex h-8 w-8 shrink-0 items-center justify-center text-[0.62rem] text-muted transition-colors hover:bg-surface hover:text-ink'
                }
              >
                {entry}
              </button>
            ))}
          </div>

          {filtered.length ? (
            <StaggerGroup key={`${letter}|${query.trim().toLowerCase()}`} className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" stagger={0.03}>
              {filtered.map((author) => {
                const books = getBooksByAuthor(author.slug)
                return (
                  <Link key={author.slug} to={`/authors/${author.slug}`} className="group">
                    <div className="relative overflow-hidden">
                      <AuthorPortrait author={author} size="md" className="transition-transform duration-700 group-hover:scale-[1.03]" />
                      <span className="absolute bottom-3 left-3 bg-paper/90 px-2 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
                        {books.length} {books.length === 1 ? 'title' : 'titles'}
                      </span>
                      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-paper/15 font-serif text-xs text-paper backdrop-blur">
                        {initialLetters(author.name)}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-xl leading-tight transition-colors group-hover:text-accent">{author.name}</h3>
                    <p className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-accent">{author.role}</p>
                    <p className="mt-1 text-[0.62rem] uppercase tracking-[0.1em] text-faint">{author.location}</p>
                  </Link>
                )
              })}
            </StaggerGroup>
          ) : (
            <Reveal className="mt-12 border border-line bg-surface/40 p-10 text-center">
              <p className="font-serif text-2xl">No authors match “{query}”.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setLetter('All')
                }}
                className="folio-press mt-4 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-accent hover:text-ink"
              >
                Reset the directory
              </button>
            </Reveal>
          )}

          <Reveal className="mt-16 grid gap-8 border-t border-line pt-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow-accent">The author salon</p>
              <h2 className="mt-2 font-serif text-3xl leading-tight">Conversations from the reading room.</h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm leading-relaxed text-muted">
                We host author evenings in Dublin throughout the year. If you would like to join a conversation, or suggest a writer for the next season, write to us.
              </p>
            </div>
            <div className="flex items-start lg:col-span-3 lg:justify-end">
              <Link to="/contact" className="folio-press group inline-flex h-12 items-center gap-3 border border-ink px-6 text-[0.64rem] font-semibold uppercase tracking-[0.14em] transition-colors hover:bg-ink hover:text-paper">
                Enquire
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
