import { books as rawBooks, booksBySlug as rawBooksBySlug, booksById as rawBooksById, collectionLabels } from '@/data/books'
import { authors as rawAuthors, authorsBySlug } from '@/data/authors'
import { categories as rawCategories } from '@/data/categories'
import { reviews as rawReviews, reviewSummary } from '@/data/reviews'
import { blogPosts as rawBlogPosts, blogPostsBySlug, blogCategories } from '@/data/blogPosts'
import { testimonials, pressMentions } from '@/data/testimonials'
import { offers } from '@/data/offers'
import { faqs } from '@/data/faqs'
import { getPolicy as getPolicyContent, policies } from '@/data/policies'

/**
 * Catalog service — the single read interface for book, author, category,
 * editorial and review content. Pages must call these functions rather than
 * importing data files directly, so that swapping in the future Express API is
 * a matter of changing this module.
 */

export const enrichBook = (book) => {
  if (!book) return null
  const author = authorsBySlug[book.authorSlug] || null
  const category = rawCategories.find((item) => item.slug === book.categorySlug) || null
  return {
    ...book,
    author,
    category,
    inStock: (book.stock ?? 0) > 0,
    lowStock: (book.stock ?? 0) > 0 && (book.stock ?? 0) <= 5,
    discount: book.originalPrice ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100) : 0,
  }
}

const enrichedBooks = rawBooks.map(enrichBook)

export const getAllBooks = () => enrichedBooks

export const getBookBySlug = (slug) => enrichedBooks.find((book) => book.slug === slug) || null

export const getBookById = (id) => {
  const book = rawBooksById[id]
  return book ? enrichBook(book) : null
}

export const getBooksByIds = (ids = []) =>
  ids.map((id) => getBookById(id)).filter(Boolean)

export const getBooksByCategory = (slug) => enrichedBooks.filter((book) => book.categorySlug === slug)

export const getBooksByAuthor = (authorSlug) => enrichedBooks.filter((book) => book.authorSlug === authorSlug)

export const getCollection = (name, limit) => {
  const list = enrichedBooks.filter((book) => book.collection?.includes(name))
  return limit ? list.slice(0, limit) : list
}

export const getFeaturedBooks = (limit = 8) => {
  const featured = enrichedBooks.filter((book) => book.featured)
  return limit ? featured.slice(0, limit) : featured
}

export const getRelatedBooks = (slug, limit = 6) => {
  const book = getBookBySlug(slug)
  if (!book) return []
  const related = enrichedBooks
    .filter((candidate) => candidate.slug !== slug)
    .map((candidate) => {
      let score = 0
      if (candidate.categorySlug === book.categorySlug) score += 3
      if (candidate.authorSlug === book.authorSlug) score += 2
      if (candidate.collection?.some((tag) => book.collection?.includes(tag))) score += 1
      score += candidate.rating / 10
      return { candidate, score }
    })
    .sort((a, b) => b.score - a.score)
  return related.slice(0, limit).map((entry) => entry.candidate)
}

export const getBestsellers = (limit) => {
  const list = enrichedBooks
    .filter((book) => book.collection?.includes('bestsellers'))
    .sort((a, b) => b.reviewCount - a.reviewCount)
  return limit ? list.slice(0, limit) : list
}

export const getNewArrivals = (limit) => {
  const list = enrichedBooks
    .filter((book) => book.collection?.includes('new-arrivals'))
    .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate))
  return limit ? list.slice(0, limit) : list
}

export const getTrending = (limit) => {
  const list = enrichedBooks
    .filter((book) => book.collection?.includes('trending'))
    .sort((a, b) => (b.purchasedRecently || 0) - (a.purchasedRecently || 0))
  return limit ? list.slice(0, limit) : list
}

export const getEditorsPicks = (limit) => {
  const list = enrichedBooks.filter((book) => book.collection?.includes('editors-picks'))
  return limit ? list.slice(0, limit) : list
}

export const getCategories = () =>
  rawCategories.map((category) => ({
    ...category,
    count: rawBooks.filter((book) => book.categorySlug === category.slug).length,
    fromPrice: Math.min(
      ...rawBooks.filter((book) => book.categorySlug === category.slug).map((book) => book.price),
    ),
  }))

export const getCategoryBySlug = (slug) => {
  const category = rawCategories.find((item) => item.slug === slug)
  if (!category) return null
  return {
    ...category,
    count: getBooksByCategory(slug).length,
  }
}

export const getAuthors = () =>
  rawAuthors.map((author) => ({
    ...author,
    bookCount: rawBooks.filter((book) => book.authorSlug === author.slug).length,
  }))

export const getAuthorBySlug = (slug) => {
  const author = authorsBySlug[slug]
  if (!author) return null
  return { ...author, books: getBooksByAuthor(slug) }
}

export const getReviewsForBook = (slug) => rawReviews.filter((review) => review.bookSlug === slug)

export const getReviewMeta = (book) => {
  if (!book) return { average: 0, total: 0, distribution: [] }
  const distribution = reviewSummary.distribution
  return {
    average: book.rating,
    total: book.reviewCount,
    distribution,
  }
}

export const getAllReviews = () => rawReviews

export const searchCatalog = (query = '') => {
  const term = query.trim().toLowerCase()
  if (!term) return []
  return enrichedBooks
    .map((book) => {
      const title = book.title.toLowerCase()
      const author = book.author?.name?.toLowerCase() || ''
      const category = book.category?.name?.toLowerCase() || ''
      let score = 0
      if (title === term) score += 20
      if (title.startsWith(term)) score += 10
      if (title.includes(term)) score += 6
      if (author.includes(term)) score += 5
      if (category.includes(term)) score += 3
      if (book.description.toLowerCase().includes(term)) score += 1
      if (book.isbn.includes(term)) score += 4
      return { book, score }
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || b.book.rating - a.book.rating)
    .map((entry) => entry.book)
}

export const getSearchSuggestions = (query, limit = 6) => {
  const books = searchCatalog(query).slice(0, limit)
  const term = query.trim().toLowerCase()
  const authors = term
    ? getAuthors().filter((author) => author.name.toLowerCase().includes(term)).slice(0, 3)
    : []
  const categories = term
    ? rawCategories.filter((category) => category.name.toLowerCase().includes(term)).slice(0, 3)
    : []
  return { books, authors, categories }
}

const SORTERS = {
  relevance: (a, b) => b.reviewCount - a.reviewCount,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  newest: (a, b) => new Date(b.publishedDate) - new Date(a.publishedDate),
  rating: (a, b) => b.rating - a.rating,
  'title-asc': (a, b) => a.title.localeCompare(b.title),
  popular: (a, b) => (b.purchasedRecently || 0) - (a.purchasedRecently || 0),
}

export const filterBooks = ({
  query = '',
  categories = [],
  authors = [],
  price = null,
  rating = 0,
  availability = 'all',
  formats = [],
  sort = 'relevance',
  page = 1,
  perPage = 12,
} = {}) => {
  let result = query ? searchCatalog(query) : [...enrichedBooks]

  if (categories.length) result = result.filter((book) => categories.includes(book.categorySlug))
  if (authors.length) result = result.filter((book) => authors.includes(book.authorSlug))
  if (price) result = result.filter((book) => book.price >= price[0] && book.price <= price[1])
  if (rating) result = result.filter((book) => book.rating >= rating)
  if (availability === 'in-stock') result = result.filter((book) => book.inStock)
  if (availability === 'out-of-stock') result = result.filter((book) => !book.inStock)
  if (formats.length) result = result.filter((book) => book.formats.some((format) => formats.includes(format)))

  const sorter = SORTERS[sort] || SORTERS.relevance
  result = [...result].sort(sorter)

  const total = result.length
  const totalPages = Math.max(1, Math.ceil(total / perPage))
  const safePage = Math.min(Math.max(1, page), totalPages)
  const start = (safePage - 1) * perPage
  return {
    items: result.slice(start, start + perPage),
    total,
    totalPages,
    page: safePage,
    perPage,
  }
}

export const getPriceBounds = () => {
  const prices = enrichedBooks.map((book) => book.price)
  return { min: Math.floor(Math.min(...prices)), max: Math.ceil(Math.max(...prices)) }
}

export const getBlogPosts = (category) =>
  category ? rawBlogPosts.filter((post) => post.category === category) : rawBlogPosts

export const getBlogPostBySlug = (slug) => {
  const post = blogPostsBySlug[slug]
  if (!post) return null
  return { ...post, author: authorsBySlug[post.authorSlug] || null }
}

export const getRelatedPosts = (slug, limit = 3) => {
  const current = blogPostsBySlug[slug]
  if (!current) return []
  return rawBlogPosts
    .filter((post) => post.slug !== slug)
    .sort((a, b) => {
      const scoreA = a.category === current.category ? 1 : 0
      const scoreB = b.category === current.category ? 1 : 0
      return scoreB - scoreA
    })
    .slice(0, limit)
}

export const getBlogCategories = () => blogCategories

export const getTestimonials = () => testimonials

export const getPressMentions = () => pressMentions

export const getOffers = () => offers

export const getFaqs = () => faqs

export const getPolicy = (key) => getPolicyContent(key)

export const getPolicySlugs = () => Object.keys(policies)

export const getCollectionLabel = (key) => collectionLabels[key] || key

export const getCatalogStats = () => ({
  books: rawBooks.length,
  authors: rawAuthors.length,
  categories: rawCategories.length,
  publishers: new Set(rawBooks.map((book) => book.publisher)).size,
})

export { reviewSummary }
