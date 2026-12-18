import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import CatalogView from '@/components/shop/CatalogView'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { getAllBooks, getCatalogStats } from '@/services/catalogService'

export default function Shop() {
  const books = getAllBooks()
  const stats = getCatalogStats()

  return (
    <>
      <SEO
        title="The collection"
        description="Browse every title on the FOLIÉ shelves — literary fiction, essays, history, design and more. Filter by category, format, price and availability."
      />
      <PageHeader
        eyebrow="The complete collection"
        title="Every book on"
        italic="our shelves."
        description="A working library of books we have read and can stand behind. Filter by category, format or price, or sort by what readers are loving this week."
        breadcrumbs={[{ label: 'Shop' }]}
      >
        <Reveal variant="fade-left" delay={0.12}>
          <StaggerGroup className="grid grid-cols-3 gap-6 border-l border-line pl-6 sm:gap-8 sm:pl-8" variant="fade-up" stagger={0.08}>
            <div>
              <p className="font-serif text-2xl leading-none sm:text-3xl">{stats.books}</p>
              <p className="mt-2 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-faint">Titles</p>
            </div>
            <div>
              <p className="font-serif text-2xl leading-none sm:text-3xl">{stats.authors}</p>
              <p className="mt-2 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-faint">Authors</p>
            </div>
            <div>
              <p className="font-serif text-2xl leading-none sm:text-3xl">{stats.publishers}</p>
              <p className="mt-2 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-faint">Publishers</p>
            </div>
          </StaggerGroup>
        </Reveal>
      </PageHeader>

      <CatalogView sourceBooks={books} />
    </>
  )
}
