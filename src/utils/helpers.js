export const cn = (...classes) => classes.filter(Boolean).join(' ')

export const formatPrice = (value, currency = 'EUR') => {
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(Number(value) || 0)
}

export const formatNumber = (value) => new Intl.NumberFormat('en').format(value)

export const formatDate = (date, opts = { day: 'numeric', month: 'long', year: 'numeric' }) => {
  if (!date) return ''
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return ''
  return new Intl.DateTimeFormat('en-IE', opts).format(parsed)
}

export const discountPercent = (price, originalPrice) => {
  if (!originalPrice || originalPrice <= price) return 0
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

export const slugify = (value = '') =>
  value
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

export const debounce = (fn, wait = 250) => {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), wait)
  }
}

export const initialLetters = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

export const scrollToTop = (behavior = 'smooth') => {
  window.scrollTo({ top: 0, behavior })
}

export const generateOrderId = () =>
  `FOL-${Math.random().toString(36).slice(2, 7).toUpperCase()}`

export const pluralize = (count, singular, plural) =>
  `${count} ${count === 1 ? singular : plural || `${singular}s`}`

export const unique = (items) => [...new Set(items)]

export const toTitleCase = (value = '') =>
  value.replace(/\b\w/g, (char) => char.toUpperCase())

export const isValidEmail = (email = '') => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
