import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchCatalog } from '@/services/catalogService'

const SORTERS = {
  relevance: (a, b) => b.reviewCount - a.reviewCount,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  newest: (a, b) => new Date(b.publishedDate) - new Date(a.publishedDate),
  rating: (a, b) => b.rating - a.rating,
  'title-asc': (a, b) => a.title.localeCompare(b.title),
  popular: (a, b) => (b.purchasedRecently || 0) - (a.purchasedRecently || 0),
}

export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Most reviewed' },
  { value: 'popular', label: 'Most popular' },
  { value: 'newest', label: 'Newest first' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'title-asc', label: 'Title: A–Z' },
]

/**
 * URL-driven filtering and pagination for every catalog surface. Keeping state
 * in the query string makes filtered shelves linkable, shareable and restorable.
 */
// Internal filter state stays plural; the URL uses one canonical singular
// param for each list. Legacy plural params are read but never written.
const STATE_TO_PARAM = {
  categories: 'category',
  authors: 'author',
  formats: 'format',
}

const PARAM_ALIASES = {
  category: ['categories'],
  author: ['authors'],
  format: ['formats'],
}

export function useCatalogFilters(sourceBooks = [], { skipQuery = false, perPage = 12, baseFilters = {} } = {}) {
  const [params, setParams] = useSearchParams()

  const readList = (key) => {
    const candidates = [key, ...(PARAM_ALIASES[key] || [])]
    for (const candidate of candidates) {
      const value = params.get(candidate)
      if (value) return value.split(',').map((entry) => entry.trim()).filter(Boolean)
    }
    return []
  }

  const filters = {
    categories: readList('category'),
    authors: readList('author'),
    formats: readList('format'),
    rating: Number(params.get('rating') || 0),
    availability: params.get('availability') || 'all',
    price: params.get('price') ? params.get('price').split('-').map(Number) : null,
    sort: params.get('sort') || 'relevance',
    page: Number(params.get('page') || 1),
    query: params.get('q') || '',
  }

  const update = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([key, value]) => {
      const paramKey = STATE_TO_PARAM[key] || key
      ;(PARAM_ALIASES[paramKey] || []).forEach((alias) => next.delete(alias))
      const isEmpty =
        value === null || value === undefined || value === '' || value === false ||
        (Array.isArray(value) && value.length === 0)
      if (isEmpty) next.delete(paramKey)
      else next.set(paramKey, Array.isArray(value) ? value.join(',') : String(value))
    })
    if (!('page' in patch)) next.delete('page')
    setParams(next, { replace: true })
  }

  const toggleFilter = (key, value) => {
    const current = filters[key] || []
    update({
      [key]: current.includes(value)
        ? current.filter((entry) => entry !== value)
        : [...current, value],
    })
  }

  const reset = () => setParams(new URLSearchParams(), { replace: true })

  const filterKey = JSON.stringify({ ...filters, page: 0 })

  const computed = useMemo(() => {
    let result = skipQuery || !filters.query ? [...sourceBooks] : searchCatalog(filters.query)
    if (baseFilters.categories?.length)
      result = result.filter((book) => baseFilters.categories.includes(book.categorySlug))
    if (baseFilters.authors?.length)
      result = result.filter((book) => baseFilters.authors.includes(book.authorSlug))
    if (baseFilters.collection)
      result = result.filter((book) => book.collection?.includes(baseFilters.collection))
    if (skipQuery) {
      const ids = new Set(sourceBooks.map((book) => book.id))
      result = result.filter((book) => ids.has(book.id))
    }
    if (filters.categories.length)
      result = result.filter((book) => filters.categories.includes(book.categorySlug))
    if (filters.authors.length)
      result = result.filter((book) => filters.authors.includes(book.authorSlug))
    if (filters.formats.length)
      result = result.filter((book) => book.formats?.some((format) => filters.formats.includes(format)))
    if (filters.rating) result = result.filter((book) => book.rating >= filters.rating)
    if (filters.availability === 'in-stock') result = result.filter((book) => book.inStock)
    if (filters.availability === 'out-of-stock') result = result.filter((book) => !book.inStock)
    if (filters.price)
      result = result.filter((book) => book.price >= filters.price[0] && book.price <= filters.price[1])

    const sorter = SORTERS[filters.sort] || SORTERS.relevance
    result = [...result].sort(sorter)

    const total = result.length
    const totalPages = Math.max(1, Math.ceil(total / perPage))
    const page = Math.min(Math.max(1, filters.page), totalPages)
    const start = (page - 1) * perPage
    return { items: result.slice(start, start + perPage), total, totalPages, page }
  }, [filterKey, sourceBooks, skipQuery, perPage, baseFilters.categories, baseFilters.authors, baseFilters.collection])

  return {
    filters,
    update,
    toggleFilter,
    reset,
    items: computed.items,
    total: computed.total,
    totalPages: computed.totalPages,
    page: computed.page,
  }
}

export const useActiveFilterCount = (filters) => {
  let count = 0
  count += filters.categories?.length || 0
  count += filters.authors?.length || 0
  count += filters.formats?.length || 0
  if (filters.rating) count += 1
  if (filters.availability && filters.availability !== 'all') count += 1
  if (filters.price) count += 1
  return count
}
