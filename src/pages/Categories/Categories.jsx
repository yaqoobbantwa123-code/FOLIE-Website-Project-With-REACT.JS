import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import CategoryGlyph from '@/components/editorial/CategoryGlyph'
import BookCover from '@/components/books/BookCover'
import { getBooksByCategory, getCategories } from '@/services/catalogService'
import { formatPrice } from '@/utils/helpers'

export default function Categories() {
  const categories = getCategories()

  return (
    <>
      <SEO
        title="Categories"
        description="Twelve ways into the FOLIÉ collection: fiction, non-fiction, business, technology, history, science, poetry, art, design, psychology, self-development and nature."
      />
      <PageHeader
        eyebrow="Twelve ways in"
        title="A shelf for"
        italic="every curiosity."
        description="A library is a way of arranging curiosity. Begin with the shelf that feels most like yours — there is no wrong door."
        breadcrumbs={[{ label: 'Categories' }]}
      />

      <section className="bg-paper py-12 sm:py-16 lg:py-20">
        <div className="container-editorial">
          <StaggerGroup className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" stagger={0.04}>
            {categories.map((category, index) => {
              const books = getBooksByCategory(category.slug)
              const cover = books[0]
              const fromPrice = books.length ? Math.min(...books.map((book) => book.price)) : 0
              return (
                <Link
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  className="group flex flex-col border-t border-line pt-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-serif text-[0.7rem] italic text-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <CategoryGlyph motif={category.motif} size="md" className="text-faint transition-colors group-hover:text-accent" />
                    <span className="ml-auto text-[0.58rem] uppercase tracking-[0.14em] text-faint">
                      {books.length} {books.length === 1 ? 'title' : 'titles'}
                    </span>
                  </div>

                  {cover && (
                    <div className="relative mt-6 flex gap-4">
                      <div className="w-20 shrink-0 transition-transform duration-700 ease-editorial group-hover:-translate-y-1">
                        <BookCover book={cover} showSpine={false} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h2 className="font-serif text-2xl leading-tight transition-colors group-hover:text-accent sm:text-[1.7rem]">
                          {category.name}
                        </h2>
                        <p className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-accent">
                          {category.tagline}
                        </p>
                        <p className="mt-2 line-clamp-3 text-[0.78rem] leading-relaxed text-muted">
                          {category.description}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex items-center justify-between border-t border-line/60 pt-3">
                    <span className="text-[0.6rem] uppercase tracking-[0.12em] text-faint">
                      From {formatPrice(fromPrice)}
                    </span>
                    <span className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.14em] transition-colors group-hover:text-accent">
                      Explore
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </StaggerGroup>

          <Reveal className="mt-16 grid gap-8 border-t border-line pt-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow-accent">Not sure where to begin?</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight">Ask a bookseller.</h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-muted">
                Tell us the last book you loved, and one you did not. We will reply with three recommendations from the shelves — no algorithm, no newsletter signup required.
              </p>
            </div>
            <div className="flex items-start lg:col-span-3 lg:justify-end">
              <Link
                to="/contact"
                className="folio-press group inline-flex h-12 items-center gap-3 bg-ink px-6 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-accent"
              >
                Write to us
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
