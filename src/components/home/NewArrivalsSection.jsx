import SectionHeader from '@/components/common/SectionHeader'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import BookCard from '@/components/books/BookCard'
import { getNewArrivals } from '@/services/catalogService'
import { formatDate } from '@/utils/helpers'

export default function NewArrivalsSection() {
  const books = getNewArrivals(4)

  return (
    <section className="border-b border-line bg-surface/50 py-20 sm:py-24 lg:py-28">
      <div className="container-editorial">
        <Reveal>
          <SectionHeader
            number="04"
            eyebrow="Fresh from the press"
            title="New &"
            italic="noteworthy."
            description="The latest arrivals to the FOLIÉ shelves, in the order they reached us. Many are signed first editions with limited stock."
            linkLabel="All new arrivals"
            linkTo="/new-arrivals"
          />
        </Reveal>
        <StaggerGroup className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7" stagger={0.07}>
          {books.map((book) => (
            <div key={book.id}>
              <div className="folio-lift">
                <BookCard book={book} />
              </div>
              <p className="mt-3 border-t border-line/60 pt-2 text-[0.55rem] uppercase tracking-[0.12em] text-faint">
                Published {formatDate(book.publishedDate, { month: 'short', year: 'numeric' })}
              </p>
            </div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
