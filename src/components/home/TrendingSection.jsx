import { Link } from 'react-router-dom'
import { ArrowRight, TrendingUp } from 'lucide-react'
import SectionHeader from '@/components/common/SectionHeader'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import BookCover from '@/components/books/BookCover'
import { getTrending } from '@/services/catalogService'
import { formatPrice } from '@/utils/helpers'

export default function TrendingSection() {
  const books = getTrending(4)

  return (
    <section className="relative overflow-hidden border-b border-cream/10 bg-[#211E1A] py-20 text-cream sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true">
        <div className="container-editorial h-full">
          <span className="absolute inset-y-0 left-1/4 w-px bg-cream" />
          <span className="absolute inset-y-0 left-1/2 w-px bg-cream" />
          <span className="absolute inset-y-0 left-3/4 w-px bg-cream" />
        </div>
      </div>
      <div className="container-editorial relative">
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader
            number="05"
            eyebrow="Moving quickly"
            title="Trending"
            italic="now."
            description="What readers are buying this week. A live temperature reading of the shelves — updated every Monday."
            light
            className="max-w-2xl"
          />
          <Link
            to="/trending"
            className="group inline-flex shrink-0 items-center gap-3 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-cream-muted transition-colors hover:text-cream"
          >
            All trending
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 transition-all group-hover:translate-x-1 group-hover:border-cream/50">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </Reveal>

        <StaggerGroup className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
          {books.map((book, index) => (
            <Link key={book.id} to={`/book/${book.slug}`} className="group block">
              <div className="relative">
                <div className="transition-transform duration-700 ease-editorial group-hover:-translate-y-1.5">
                  <BookCover book={book} />
                </div>
                <span className="absolute -left-1 -top-1 flex items-center gap-1.5 bg-[#211E1A] py-1.5 pl-1 pr-2.5 text-[0.55rem] font-semibold uppercase tracking-[0.1em] text-gold">
                  <TrendingUp className="h-3 w-3" /> {book.purchasedRecently} this week
                </span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-gold/80">
                    {book.category?.name}
                  </p>
                  <h3 className="mt-1 truncate font-serif text-lg leading-tight text-cream transition-colors group-hover:text-gold">
                    {book.title}
                  </h3>
                  <p className="mt-0.5 truncate text-[0.6rem] uppercase tracking-[0.12em] text-cream-muted">
                    {book.author?.name}
                  </p>
                </div>
                <span className="shrink-0 font-sans text-sm font-semibold text-cream/90">{formatPrice(book.price)}</span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-cream/10 pt-2">
                <span className="font-serif text-[0.7rem] italic text-cream-faint">No. {String(index + 1).padStart(2, '0')}</span>
                <ArrowRight className="h-3.5 w-3.5 text-cream-faint transition-transform group-hover:translate-x-0.5 group-hover:text-gold" />
              </div>
            </Link>
          ))}
        </StaggerGroup>

        <Reveal className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-cream/10 pt-6 sm:flex-row sm:items-center" delay={0.1}>
          <p className="text-[0.68rem] text-cream-muted">
            Free standard delivery over €60 · Packed plastic-free in Dublin
          </p>
          <Link to="/shop" className="link-underline text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-cream-muted hover:text-cream">
            Browse the collection
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
