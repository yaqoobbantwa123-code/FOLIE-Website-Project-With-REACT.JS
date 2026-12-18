import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import CatalogView from '@/components/shop/CatalogView'
import Reveal from '@/components/common/Reveal'
import { getAllBooks } from '@/services/catalogService'

const CONFIG = {
  bestsellers: {
    eyebrow: 'Reader favourites',
    title: 'The books readers',
    italic: 'keep returning to.',
    description:
      'Ranked by copies sold, not by who paid for the shelf. These are the titles readers have pressed into other readers’ hands this season.',
    note: 'Updated every Monday from reader purchases. Position is earned, never sponsored.',
    meta: 'Ranked by copies sold',
  },
  'new-arrivals': {
    eyebrow: 'Fresh from the press',
    title: 'New and',
    italic: 'noteworthy.',
    description:
      'The latest titles to reach the FOLIÉ shelves, in the order they arrived. Many are signed first editions, and stock is deliberately limited.',
    note: 'New titles are added every Thursday. Signed editions sell out first.',
    meta: 'Added in the last 90 days',
  },
  trending: {
    eyebrow: 'Moving quickly',
    title: 'What readers are',
    italic: 'talking about.',
    description:
      'The titles moving fastest off the shelves this week — a live temperature reading of the reading room, updated each Monday.',
    note: 'A weekly snapshot, never a permanent list. Books arrive and leave by reader demand.',
    meta: 'Updated weekly',
  },
  'editors-picks': {
    eyebrow: 'The editor’s shelf',
    title: 'Books that',
    italic: 'stay with us.',
    description:
      'Not the biggest campaigns — the books our editors press into each other’s hands. A personal shelf, made public.',
    note: 'Each title is read in full by a member of the FOLIÉ team before selection.',
    meta: 'Chosen in-house',
  },
}

const COLLECTION_KEYS = {
  bestsellers: 'bestsellers',
  'new-arrivals': 'new-arrivals',
  trending: 'trending',
  'editors-picks': 'editors-picks',
}

export default function CollectionPage({ type = 'bestsellers' }) {
  const config = CONFIG[type] || CONFIG.bestsellers
  const books = getAllBooks()

  return (
    <>
      <SEO title={config.title + ' ' + config.italic} description={config.description} />
      <PageHeader
        eyebrow={config.eyebrow}
        title={config.title}
        italic={config.italic}
        description={config.description}
        breadcrumbs={[
          { label: 'Shop', to: '/shop' },
          { label: config.eyebrow },
        ]}
      >
        <Reveal variant="fade-left" delay={0.12} className="flex flex-col items-start gap-2 border-l border-line pl-6 lg:items-end">
          <p className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-accent">{config.meta}</p>
          <p className="font-serif text-4xl leading-none">{books.filter((book) => book.collection?.includes(COLLECTION_KEYS[type])).length}</p>
          <p className="text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-faint">Titles in this edit</p>
        </Reveal>
      </PageHeader>

      <div className="border-b border-line bg-surface/40">
        <div className="container-editorial py-4">
          <Reveal variant="fade-in">
            <p className="text-[0.7rem] leading-relaxed text-muted">{config.note}</p>
          </Reveal>
        </div>
      </div>

      <CatalogView
        sourceBooks={books}
        baseFilters={{ collection: COLLECTION_KEYS[type] }}
        hideCategories
        emptyTitle="This edit is being rearranged"
        emptyDescription="Clear your filters or return shortly — the shelf is updated every week."
        onReset={undefined}
      />
    </>
  )
}
