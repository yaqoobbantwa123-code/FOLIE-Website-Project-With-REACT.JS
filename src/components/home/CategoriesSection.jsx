import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeader from '@/components/common/SectionHeader'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import BookCover from '@/components/books/BookCover'
import CategoryGlyph from '@/components/editorial/CategoryGlyph'
import { getCategories } from '@/services/catalogService'

export default function CategoriesSection() {
  const categories = getCategories()

  return (
    <section className="relative border-b border-line bg-surface/60 py-20 sm:py-24 lg:py-28">
      <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeader
              number="02"
              eyebrow="The collection"
              title="Twelve ways"
              italic="in."
              description="A library is a way of arranging curiosity. Begin with a shelf that feels like yours — from contemporary fiction to the histories that explain the present."
            />
            <Reveal delay={0.15} className="mt-8">
              <Link
                to="/categories"
                className="group inline-flex items-center gap-3 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent"
              >
                Explore all categories
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:border-accent group-hover:translate-x-1">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </Reveal>

            <Reveal delay={0.2} className="mt-10 hidden border-t border-line pt-6 lg:block" variant="scale-in">
              <p className="font-serif text-lg italic leading-relaxed text-muted">
                “A reader lives a thousand lives before he dies. The man who never reads lives only one.”
              </p>
              <p className="mt-3 text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-faint">
                George R. R. Martin
              </p>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <StaggerGroup className="grid grid-cols-1 border-t border-line sm:grid-cols-2" stagger={0.05} variant="fade-left">
            {categories.map((category, index) => (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className="group relative flex items-center gap-4 border-b border-line px-1 py-4 transition-colors duration-500 hover:bg-paper/70 sm:px-4 sm:py-5"
              >
                <span className="w-6 shrink-0 font-serif text-[0.68rem] italic text-faint">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <CategoryGlyph
                  motif={category.motif}
                  size="sm"
                  className="shrink-0 text-faint transition-colors duration-500 group-hover:text-accent"
                />
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-[1.18rem] leading-tight transition-colors group-hover:text-accent sm:text-[1.3rem]">
                    {category.name}
                  </span>
                  <span className="mt-0.5 block truncate text-[0.6rem] uppercase tracking-[0.12em] text-faint">
                    {category.tagline}
                  </span>
                </span>
                <span className="hidden shrink-0 text-[0.58rem] text-faint sm:block">{category.count}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-faint transition-all duration-500 group-hover:translate-x-0.5 group-hover:text-accent" />
              </Link>
            ))}
          </StaggerGroup>

          <div className="mt-8 flex items-center justify-between gap-6 sm:mt-10">
            <p className="max-w-xs text-[0.68rem] leading-relaxed text-muted">
              Not sure where to begin? Our booksellers can recommend a first shelf.
            </p>
            <Link
              to="/contact"
              className="link-underline shrink-0 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink"
            >
              Ask a bookseller
            </Link>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute right-8 top-10 hidden opacity-[0.05] xl:block" aria-hidden="true">
        <BookCover book={{ title: 'FOLIÉ', author: { name: 'The Art of Reading' }, cover: { bg: '#E7DFD1', fg: '#29251F', accent: '#76543C', motif: 'arch' }, category: { name: 'Edition' }, formats: ['Hardcover'] }} className="w-40" />
      </div>
    </section>
  )
}
