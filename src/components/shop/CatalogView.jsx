import { useState } from 'react'
import { LayoutGrid, List, SlidersHorizontal, X, BookOpen } from 'lucide-react'
import Drawer from '@/components/common/Drawer'
import BookCard from '@/components/books/BookCard'
import EmptyState from '@/components/common/EmptyState'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import Pagination from './Pagination'
import FilterPanel from './FilterPanel'
import { SORT_OPTIONS, useActiveFilterCount, useCatalogFilters } from '@/hooks/useCatalogFilters'
import { cn } from '@/utils/helpers'

/**
 * The reusable catalog surface: filters, sorting, grid/list switch, results
 * count and pagination. Used by the shop, category, search and collection pages.
 */
export default function CatalogView({
  sourceBooks = [],
  skipQuery = false,
  showCategoryFilter = true,
  perPage = 12,
  emptyTitle = 'No books match these filters',
  emptyDescription = 'Try widening your price range, clearing a format, or browsing the full collection instead.',
  headerContent,
  onReset,
  baseFilters,
  hideCategories = false,
}) {
  const { filters, update, toggleFilter, reset, items, total, totalPages, page } = useCatalogFilters(
    sourceBooks,
    { skipQuery, perPage, baseFilters },
  )
  const [layout, setLayout] = useState('grid')
  const [mobileFilters, setMobileFilters] = useState(false)
  const activeCount = useActiveFilterCount(filters)

  const handleReset = () => {
    reset()
    onReset?.()
  }

  const panel = (
    <FilterPanel
      sourceBooks={sourceBooks}
      filters={filters}
      update={update}
      toggleFilter={toggleFilter}
      reset={handleReset}
      hideCategories={hideCategories}
    />
  )

  const resultsKey = [
    layout,
    page,
    filters.sort,
    filters.availability,
    filters.rating,
    filters.price?.join('-') || 'all',
    filters.categories.join(','),
    filters.formats.join(','),
    filters.query || '',
    baseFilters?.collection || '',
  ].join('|')

  const gridClassName = layout === 'list'
    ? 'divide-y divide-line border-t border-line'
    : cn(
        'grid gap-x-5 gap-y-10 sm:gap-x-6 lg:gap-x-7 lg:gap-y-12',
        showCategoryFilter ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
      )

  return (
    <div className="container-editorial py-10 sm:py-14">
      {headerContent}
      <div className="grid gap-10 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-14">
        {showCategoryFilter && (
          <Reveal as="aside" variant="fade-right" className="hidden lg:block" aria-label="Filter books">
            <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2" data-lenis-prevent>
              {panel}
            </div>
          </Reveal>
        )}

        <div className={cn(!showCategoryFilter && 'lg:col-span-2')}>
          <Reveal variant="fade-in" delay={0.04}>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setMobileFilters(true)}
                  className="focus-ring folio-press inline-flex h-10 items-center gap-2 border border-line px-3.5 text-[0.62rem] font-semibold uppercase tracking-[0.12em] transition-colors hover:border-ink lg:hidden"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Filters
                  {activeCount > 0 && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[0.5rem] text-paper">
                      {activeCount}
                    </span>
                  )}
                </button>
                <p className="text-[0.66rem] uppercase tracking-[0.12em] text-muted" aria-live="polite">
                  <span className="font-semibold text-ink">{total}</span> {total === 1 ? 'title' : 'titles'}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <label htmlFor="sort-books" className="hidden text-[0.62rem] uppercase tracking-[0.12em] text-faint sm:block">
                  Sort
                </label>
                <select
                  id="sort-books"
                  value={filters.sort}
                  onChange={(event) => update({ sort: event.target.value })}
                  className="h-10 border border-line bg-transparent px-3 pr-8 text-[0.68rem] text-ink focus:border-accent focus:outline-none"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value} className="bg-paper text-ink">
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="hidden border border-line sm:flex" role="group" aria-label="Layout">
                  <button
                    type="button"
                    onClick={() => setLayout('grid')}
                    aria-pressed={layout === 'grid'}
                    className={cn(
                      'focus-ring folio-press flex h-10 w-10 items-center justify-center transition-colors',
                      layout === 'grid' ? 'bg-ink text-paper' : 'text-muted hover:text-ink',
                    )}
                    aria-label="Grid view"
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayout('list')}
                    aria-pressed={layout === 'list'}
                    className={cn(
                      'focus-ring folio-press flex h-10 w-10 items-center justify-center border-l border-line transition-colors',
                      layout === 'list' ? 'bg-ink text-paper' : 'text-muted hover:text-ink',
                    )}
                    aria-label="List view"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {activeCount > 0 && (
            <Reveal variant="fade-in" delay={0.08}>
              <div className="flex flex-wrap items-center gap-2 border-b border-line py-3">
                <span className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-faint">Active</span>
                {filters.categories.map((slug) => (
                  <FilterChip key={slug} label={slug.replace(/-/g, ' ')} onRemove={() => toggleFilter('categories', slug)} />
                ))}
                {filters.formats.map((format) => (
                  <FilterChip key={format} label={format} onRemove={() => toggleFilter('formats', format)} />
                ))}
                {filters.rating > 0 && (
                  <FilterChip label={`${filters.rating}★ & up`} onRemove={() => update({ rating: null })} />
                )}
                {filters.availability !== 'all' && (
                  <FilterChip
                    label={filters.availability === 'in-stock' ? 'In stock' : 'Out of stock'}
                    onRemove={() => update({ availability: null })}
                  />
                )}
                {filters.price && (
                  <FilterChip label="Price range" onRemove={() => update({ price: null })} />
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  className="ml-1 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-faint underline-offset-4 hover:text-danger hover:underline"
                >
                  Clear all
                </button>
              </div>
            </Reveal>
          )}

          <div className="mt-8">
            {items.length ? (
              <StaggerGroup key={resultsKey} className={gridClassName} variant="fade-up" stagger={0.045}>
                {items.map((book) => (
                  <BookCard key={book.id} book={book} layout={layout} />
                ))}
              </StaggerGroup>
            ) : (
              <Reveal key={`empty-${resultsKey}`} variant="scale-in">
                <EmptyState icon={BookOpen} title={emptyTitle} description={emptyDescription} />
              </Reveal>
            )}
          </div>

          <Reveal variant="fade-up" delay={0.04} className="mt-14">
            <Pagination
              page={page}
              totalPages={totalPages}
              onChange={(next) => update({ page: next })}
              label="Catalog pages"
            />
          </Reveal>
        </div>
      </div>

      <Drawer
        open={mobileFilters}
        onClose={() => setMobileFilters(false)}
        title="Filter the collection"
        eyebrow="FOLIÉ — Refine your shelf"
        size="sm"
        bodyClassName="px-6 py-5"
        footer={
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="flex h-11 flex-1 items-center justify-center border border-line text-[0.64rem] font-semibold uppercase tracking-[0.14em]"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setMobileFilters(false)}
              className="flex h-11 flex-1 items-center justify-center bg-ink text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-paper"
            >
              Show {total} titles
            </button>
          </div>
        }
      >
        {panel}
      </Drawer>
    </div>
  )
}

function FilterChip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1.5 border border-line bg-surface/60 px-2.5 py-1 text-[0.6rem] capitalize text-muted">
      {label}
      <button type="button" onClick={onRemove} aria-label={`Remove ${label} filter`} className="text-faint hover:text-danger">
        <X className="h-3 w-3" />
      </button>
    </span>
  )
}
