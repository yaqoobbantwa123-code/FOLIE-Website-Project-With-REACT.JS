import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import AuthorPortrait from '@/components/editorial/AuthorPortrait'
import BookCover from '@/components/books/BookCover'
import Reveal from '@/components/common/Reveal'
import { getAuthorBySlug } from '@/services/catalogService'

export default function AuthorSpotlight() {
  const author = getAuthorBySlug('elena-voss')
  if (!author) return null
  const books = author.books.slice(0, 2)

  return (
    <section className="relative overflow-hidden border-b border-paper/10 bg-[#333F36] py-20 text-paper sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true">
        <div className="absolute -right-32 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full border border-paper/10" />
        <div className="absolute -right-16 top-1/2 h-[340px] w-[340px] -translate-y-1/2 rounded-full border border-paper/10" />
      </div>
      <div className="container-editorial relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-[380px] lg:mx-0">
            <div className="relative z-10 border border-paper/15 p-2">
              <AuthorPortrait author={author} size="lg" />
            </div>
            {books[0] && (
              <Link
                to={`/book/${books[0].slug}`}
                className="absolute -bottom-8 -right-4 z-20 w-[34%] rotate-[5deg] transition-transform duration-700 hover:rotate-[2deg] sm:-right-8"
                aria-label={`View ${books[0].title}`}
              >
                <BookCover book={books[0]} />
              </Link>
            )}
            <div className="absolute -left-3 -top-3 h-16 w-16 border-l border-t border-gold/40" aria-hidden="true" />
            <div className="absolute -bottom-3 -right-3 h-16 w-16 border-b border-r border-gold/40" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pl-4">
          <Reveal>
            <div className="flex items-center gap-4">
              <span className="font-serif text-xs italic text-paper/35">07</span>
              <span className="h-px w-8 bg-paper/20" />
              <span className="eyebrow text-paper/50">Author spotlight</span>
            </div>
            <h2 className="mt-5 font-serif text-[2.5rem] leading-[1.02] text-paper sm:text-[3.4rem] lg:text-[4rem]">
              {author.name}
            </h2>
            <p className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-gold/80">
              {author.role} · {author.location}
            </p>
            <p className="mt-6 max-w-xl text-pretty text-[0.92rem] leading-relaxed text-paper/65">
              {author.short}
            </p>
            <blockquote className="mt-7 border-l border-gold/50 pl-5 font-serif text-xl italic leading-relaxed text-paper/85 sm:text-2xl">
              “A map is not a promise. It is a rumour of the land, offered in good faith.”
            </blockquote>
            <p className="mt-2 pl-5 text-[0.58rem] uppercase tracking-[0.16em] text-paper/35">
              The Cartography of Silence
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link
                to={`/authors/${author.slug}`}
                className="group inline-flex h-12 items-center gap-3 border border-paper/25 px-6 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-paper hover:text-ink"
              >
                Read the full portrait
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link to="/authors" className="link-underline text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper/60 hover:text-paper">
                All authors
              </Link>
            </div>

            {books.length > 0 && (
              <div className="mt-9 grid max-w-md grid-cols-2 gap-4 border-t border-paper/10 pt-6">
                {books.map((book) => (
                  <Link key={book.id} to={`/book/${book.slug}`} className="group flex items-center gap-3">
                    <div className="w-9 shrink-0">
                      <BookCover book={book} showSpine={false} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-serif text-sm text-paper/80 transition-colors group-hover:text-gold">
                        {book.title}
                      </p>
                      <p className="mt-0.5 text-[0.52rem] uppercase tracking-[0.12em] text-paper/35">View book</p>
                    </div>
                    <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-paper/25 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                  </Link>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
