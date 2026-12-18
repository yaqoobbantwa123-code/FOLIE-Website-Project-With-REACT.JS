/**
 * Central API configuration.
 *
 * DEMO MODE: When VITE_API_BASE_URL is not defined, the application reads from
 * the local editorial dataset in `src/data`. All commerce actions (cart,
 * checkout, auth, reviews) are simulated in the browser and persisted to
 * localStorage. Nothing is sent to a server.
 *
 * REAL API MODE: Set VITE_API_BASE_URL to switch service modules to the real
 * backend. A failed API request must surface an error — it never silently falls
 * back to mock data.
 */
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

export const IS_DEMO = !API_BASE_URL

export const API_ENDPOINTS = {
  books: '/books',
  book: (slug) => `/books/${slug}`,
  categories: '/categories',
  authors: '/authors',
  reviews: '/reviews',
  search: '/search',
  journal: '/journal',
  orders: '/orders',
  account: '/account',
  checkout: '/checkout',
  auth: '/auth',
  newsletter: '/newsletter',
}

export const APP = {
  name: 'FOLIÉ',
  tagline: 'The Art of Reading',
  currency: 'EUR',
  freeShippingThreshold: 60,
  supportEmail: 'readingroom@folie.com',
  address: '14 Drury Street, Dublin 2, Ireland',
}
