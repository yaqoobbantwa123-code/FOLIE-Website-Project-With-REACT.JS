import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/common/SectionHeader'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import BookCover from '@/components/books/BookCover'
import RatingStars from '@/components/common/RatingStars'
import Price from '@/components/common/Price'
import { getBestsellers } from '@/services/catalogService'

export default function BestsellersSection() {
  const books = getBestsellers(6)
  const lead = books[0]
  const rest = books.slice(1, 6)

  return (
    <section className="border-b border-line bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-editorial">
        <SectionHeader
          number="03"
          eyebrow="Reader favourites"
          title="The bestseller"
          italic="list."
          description="What readers have been taking home this month. Ranked by copies sold, not by who paid for the shelf."
          linkLabel="All bestsellers"
          linkTo="/bestsellers"
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {lead && (
            <Reveal className="lg:col-span-4" variant="fade-right">
              <div className="lg:sticky lg:top-32">
                <Link to={`/book/${lead.slug}`} className="group block">
                  <div className="relative mx-auto w-[70%] max-w-[280px] lg:mx-0 lg:w-full">
                    <div className="absolute -left-4 -top-4 h-full w-full border border-line" aria-hidden="true" />
                    <div className="relative transition-transform duration-700 ease-editorial group-hover:-translate-y-1.5">
                      <BookCover book={lead} />
                    </div>
                    <span className="absolute -right-4 top-6 bg-accent px-3 py-2 font-sans text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-paper">
                      No. 01
                    </span>
                  </div>
                  <p className="mt-7 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-accent">
                    {lead.category?.name} · Bestseller
                  </p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight transition-colors group-hover:text-accent sm:text-3xl">
                    {lead.title}
                  </h3>
                  <p className="mt-1 text-[0.66rem] uppercase tracking-[0.14em] text-muted">{lead.author?.name}</p>
                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted">{lead.description}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <RatingStars rating={lead.rating} count={lead.reviewCount} size="sm" showValue />
                    <Price price={lead.price} originalPrice={lead.originalPrice} size="md" />
                  </div>
                  <span className="link-underline mt-6 inline-flex text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink">
                    Read the book page <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              </div>
            </Reveal>
          )}

          <div className="lg:col-span-8">
            <StaggerGroup className="border-t border-line" stagger={0.06} variant="fade-left">
              {rest.map((book, index) => (
                <Link
                  key={book.id}
                  to={`/book/${book.slug}`}
                  className="group flex items-center gap-4 border-b border-line py-4 transition-colors hover:bg-surface/50 sm:gap-6 sm:py-5"
                >
                  <span className="w-6 shrink-0 font-serif text-lg italic text-faint">
                    {String(index + 2).padStart(2, '0')}
                  </span>
                  <div className="w-12 shrink-0 sm:w-14">
                    <BookCover book={book} showSpine={false} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-accent">
                      {book.category?.name}
                    </p>
                    <h3 className="mt-1 truncate font-serif text-lg leading-tight transition-colors group-hover:text-accent sm:text-xl">
                      {book.title}
                    </h3>
                    <p className="mt-0.5 text-[0.62rem] uppercase tracking-[0.12em] text-muted">{book.author?.name}</p>
                    <div className="mt-2 flex items-center gap-4">
                      <RatingStars rating={book.rating} count={book.reviewCount} size="xs" />
                      <span className="hidden text-[0.58rem] uppercase tracking-[0.1em] text-faint sm:inline">
                        {book.purchasedRecently} bought this week
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <Price price={book.price} originalPrice={book.originalPrice} size="sm" showDiscount={false} />
                    <ArrowRight className="ml-auto mt-2 h-3.5 w-3.5 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                  </div>
                </Link>
              ))}
            </StaggerGroup>
            <Reveal className="mt-6 flex items-center justify-between gap-4" delay={0.1}>
              <p className="text-[0.66rem] text-faint">Updated weekly from reader purchases.</p>
              <Link to="/bestsellers" className="link-underline text-[0.62rem] font-semibold uppercase tracking-[0.14em]">
                See the full list
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
