import { Link } from 'react-router-dom'
import SectionHeader from '@/components/common/SectionHeader'
import Reveal from '@/components/common/Reveal'
import BookCarousel from '@/components/books/BookCarousel'
import { getFeaturedBooks } from '@/services/catalogService'

export default function FeaturedSection() {
  const books = getFeaturedBooks(8)

  return (
    <section className="border-b border-line bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-editorial">
        <SectionHeader
          number="01"
          eyebrow="Selected by our editors"
          title="The books we are"
          italic="living with."
          description="Eight titles that have earned a place on our desks this season — new fiction, essential non-fiction and editions worth keeping."
          linkLabel="View all featured"
          linkTo="/shop"
        />
        <Reveal delay={0.1} className="mt-12 sm:mt-14" variant="fade-up">
          <BookCarousel books={books} slides={4} />
        </Reveal>
        <Reveal delay={0.15} className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-[0.72rem] leading-relaxed text-muted">
            Each selection is read in full by a member of our team. No pay-to-play, no sponsored shelves — just books we can stand behind.
          </p>
          <Link
            to="/editors-picks"
            className="link-underline shrink-0 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-ink"
          >
            The editor’s shelf
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
