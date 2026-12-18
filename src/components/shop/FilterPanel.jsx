import { useMemo, useState } from 'react'
import { ChevronDown, X, SlidersHorizontal } from 'lucide-react'
import { cn, formatPrice } from '@/utils/helpers'
import { getCategories, getPriceBounds } from '@/services/catalogService'

function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-line py-5">
      <button
        type="button"
        onClick={() => setOpen((state) => !state)}
        className="focus-ring flex w-full items-center justify-between gap-3 text-left"
        aria-expanded={open}
      >
        <span className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink">
          {title}
        </span>
        <ChevronDown className={cn('h-3.5 w-3.5 text-faint transition-transform', open && 'rotate-180')} />
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  )
}

function CheckRow({ label, count, checked, onChange }) {
  return (
    <label className="group flex cursor-pointer items-center gap-2.5 py-1.5 text-[0.8rem] text-muted transition-colors hover:text-ink">
      <span
        className={cn(
          'flex h-4 w-4 shrink-0 items-center justify-center border transition-colors',
          checked ? 'border-accent bg-accent' : 'border-line group-hover:border-faint',
        )}
      >
        {checked && (
          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-paper" aria-hidden="true">
            <path d="M2 6.2 4.6 8.8 10 3.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        )}
      </span>
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
      <span className="flex-1 leading-snug">{label}</span>
      {count !== undefined && <span className="text-[0.62rem] tabular-nums text-faint">{count}</span>}
    </label>
  )
}

export default function FilterPanel({ sourceBooks = [], filters, update, toggleFilter, reset, className, hideCategories = false }) {
  const categories = getCategories()
  const bounds = useMemo(() => {
    if (!sourceBooks.length) return getPriceBounds()
    const prices = sourceBooks.map((book) => book.price)
    return { min: Math.floor(Math.min(...prices)), max: Math.ceil(Math.max(...prices)) }
  }, [sourceBooks])

  const categoryCounts = useMemo(() => {
    const map = {}
    sourceBooks.forEach((book) => {
      map[book.categorySlug] = (map[book.categorySlug] || 0) + 1
    })
    return map
  }, [sourceBooks])

  const availableCategories = categories.filter((category) => categoryCounts[category.slug])
  const priceMin = filters.price?.[0] ?? bounds.min
  const priceMax = filters.price?.[1] ?? bounds.max
  const formats = ['Hardcover', 'Paperback', 'eBook', 'Audiobook']

  const setPrice = (index, value) => {
    const next = [priceMin, priceMax]
    next[index] = Number(value)
    if (next[0] > next[1]) {
      if (index === 0) next[1] = next[0]
      else next[0] = next[1]
    }
    update({ price: next })
  }

  return (
    <div className={cn('text-ink', className)}>
      <div className="flex items-center justify-between border-b border-line pb-4">
        <p className="inline-flex items-center gap-2 font-sans text-[0.62rem] font-semibold uppercase tracking-[0.18em]">
          <SlidersHorizontal className="h-3.5 w-3.5 text-accent" /> Refine
        </p>
        <button
          type="button"
          onClick={reset}
          className="folio-press text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-faint underline-offset-4 transition-colors hover:text-danger hover:underline"
        >
          Clear all
        </button>
      </div>

      {!hideCategories && (
        <FilterSection title="Category">
          <div className="space-y-0.5">
            {availableCategories.map((category) => (
              <CheckRow
                key={category.slug}
                label={category.name}
                count={categoryCounts[category.slug]}
                checked={filters.categories.includes(category.slug)}
                onChange={() => toggleFilter('categories', category.slug)}
              />
            ))}
          </div>
        </FilterSection>
      )}

      <FilterSection title="Price" defaultOpen>
        <div className="flex items-center justify-between text-[0.7rem] tabular-nums text-muted">
          <span>{formatPrice(priceMin)}</span>
          <span>{formatPrice(priceMax)}</span>
        </div>
        <div className="relative mt-4 h-8">
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line" />
          <div
            className="absolute top-1/2 h-px -translate-y-1/2 bg-accent"
            style={{
              left: `${((priceMin - bounds.min) / Math.max(1, bounds.max - bounds.min)) * 100}%`,
              right: `${100 - ((priceMax - bounds.min) / Math.max(1, bounds.max - bounds.min)) * 100}%`,
            }}
          />
          <input
            type="range"
            min={bounds.min}
            max={bounds.max}
            value={priceMin}
            onChange={(event) => setPrice(0, event.target.value)}
            aria-label="Minimum price"
            className="range-thumb absolute inset-x-0 top-1/2 w-full -translate-y-1/2 appearance-none bg-transparent"
          />
          <input
            type="range"
            min={bounds.min}
            max={bounds.max}
            value={priceMax}
            onChange={(event) => setPrice(1, event.target.value)}
            aria-label="Maximum price"
            className="range-thumb absolute inset-x-0 top-1/2 w-full -translate-y-1/2 appearance-none bg-transparent"
          />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {[
            { label: 'Under €18', value: [0, 18] },
            { label: '€18 – €25', value: [18, 25] },
            { label: '€25 – €35', value: [25, 35] },
            { label: 'Over €35', value: [35, 999] },
          ].map((band) => (
            <button
              key={band.label}
              type="button"
              onClick={() => update({ price: band.value })}
              className={cn(
                'border px-2 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.1em] transition-colors',
                filters.price?.[0] === band.value[0] && filters.price?.[1] === band.value[1]
                  ? 'border-accent bg-accent/5 text-accent'
                  : 'border-line text-muted hover:border-ink hover:text-ink',
              )}
            >
              {band.label}
            </button>
          ))}
        </div>
        {filters.price && (
          <button
            type="button"
            onClick={() => update({ price: null })}
            className="mt-3 inline-flex items-center gap-1 text-[0.6rem] uppercase tracking-[0.1em] text-faint hover:text-danger"
          >
            <X className="h-3 w-3" /> Remove price filter
          </button>
        )}
      </FilterSection>

      <FilterSection title="Format">
        <div className="space-y-0.5">
          {formats.map((format) => (
            <CheckRow
              key={format}
              label={format}
              checked={filters.formats.includes(format)}
              onChange={() => toggleFilter('formats', format)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Rating">
        <div className="space-y-1">
          {[4.5, 4, 3.5].map((value) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2.5 py-1.5 text-[0.8rem] text-muted transition-colors hover:text-ink"
            >
              <span
                className={cn(
                  'flex h-3.5 w-3.5 items-center justify-center rounded-full border',
                  filters.rating === value ? 'border-accent' : 'border-line',
                )}
              >
                {filters.rating === value && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
              </span>
              <input
                type="radio"
                name="rating"
                checked={filters.rating === value}
                onChange={() => update({ rating: value })}
                className="sr-only"
              />
              <span>{value} & up</span>
              <span className="ml-auto text-accent" aria-hidden="true">★★★★★</span>
            </label>
          ))}
          {filters.rating > 0 && (
            <button
              type="button"
              onClick={() => update({ rating: null })}
              className="text-[0.6rem] uppercase tracking-[0.1em] text-faint hover:text-danger"
            >
              Any rating
            </button>
          )}
        </div>
      </FilterSection>

      <FilterSection title="Availability">
        <div className="space-y-1">
          {[
            { value: 'all', label: 'All titles' },
            { value: 'in-stock', label: 'In stock' },
            { value: 'out-of-stock', label: 'Out of stock' },
          ].map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2.5 py-1.5 text-[0.8rem] text-muted transition-colors hover:text-ink"
            >
              <span
                className={cn(
                  'flex h-3.5 w-3.5 items-center justify-center rounded-full border',
                  filters.availability === option.value ? 'border-accent' : 'border-line',
                )}
              >
                {filters.availability === option.value && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
              </span>
              <input
                type="radio"
                name="availability"
                checked={filters.availability === option.value}
                onChange={() => update({ availability: option.value === 'all' ? null : option.value })}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </FilterSection>

      <div className="pt-5">
        <p className="font-serif text-sm italic leading-relaxed text-muted">
          Looking for something specific? Our booksellers answer every request personally.
        </p>
        <a
          href="mailto:readingroom@folie.com"
          className="mt-2 inline-block text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-accent hover:text-ink"
        >
          Ask a bookseller
        </a>
      </div>
    </div>
  )
}
