import { Link, useParams } from 'react-router-dom'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import CatalogView from '@/components/shop/CatalogView'
import CategoryGlyph from '@/components/editorial/CategoryGlyph'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import NotFound from '@/pages/StaticPages/NotFound'
import { getAllBooks, getCategories, getCategoryBySlug } from '@/services/catalogService'
import { cn } from '@/utils/helpers'

export default function Category() {
  const { slug } = useParams()
  const category = getCategoryBySlug(slug)
  const books = getAllBooks()
  const categories = getCategories()

  if (!category) return <NotFound />

  return (
    <>
      <SEO
        title={`${category.name} — ${category.tagline}`}
        description={category.description}
      />
      <PageHeader
        eyebrow={category.tagline}
        title={category.name}
        description={category.description}
        breadcrumbs={[{ label: 'Categories', to: '/categories' }, { label: category.name }]}
      >
        <Reveal variant="fade-left" delay={0.12} className="flex flex-col items-start gap-4 lg:items-end">
          <CategoryGlyph motif={category.motif} size="lg" className="text-accent/70" />
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-faint">
            {category.count} {category.count === 1 ? 'title' : 'titles'} on the shelf
          </p>
        </Reveal>
      </PageHeader>

      <div className="border-b border-line bg-surface/40">
        <Reveal variant="fade-in">
          <StaggerGroup className="container-editorial no-scrollbar flex items-center gap-1 overflow-x-auto py-3" variant="fade-up" stagger={0.02}>
            {categories.map((item) => (
              <Link
                key={item.slug}
                to={`/category/${item.slug}`}
                className={cn(
                  'folio-press whitespace-nowrap border px-3.5 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.12em] transition-colors',
                  item.slug === slug
                    ? 'border-ink bg-ink text-paper'
                    : 'border-transparent text-muted hover:border-line hover:text-ink',
                )}
                aria-current={item.slug === slug ? 'page' : undefined}
              >
                {item.name}
              </Link>
            ))}
          </StaggerGroup>
        </Reveal>
      </div>

      <CatalogView
        sourceBooks={books}
        baseFilters={{ categories: [slug] }}
        hideCategories
        emptyTitle={`No ${category.name.toLowerCase()} titles match these filters`}
        emptyDescription="Try clearing a filter, or explore another category from the shelf above."
      />
    </>
  )
}
