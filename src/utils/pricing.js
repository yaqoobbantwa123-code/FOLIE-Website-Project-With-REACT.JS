const positiveNumber = (value) => {
  const number = Number(value)
  return Number.isFinite(number) && number > 0 ? number : null
}

/**
 * Return a format the product actually sells. This keeps stale or hand-edited
 * cart lines from adding a variant that is not in the catalogue.
 */
export const resolveBookFormat = (book, format) => {
  const formats = Array.isArray(book?.formats) ? book.formats : []
  if (format && formats.includes(format)) return format
  return formats[0] || format || 'Hardcover'
}

/**
 * Resolve the price of a selected edition format.
 *
 * Product data is the only source of prices. If a future catalogue entry adds
 * `formatPrices` (or `pricesByFormat`) keyed by format, that value is used.
 * Otherwise the title's catalogue `price` is the price for every format — we
 * never invent a format surcharge or discount.
 */
export const getFormatPrice = (book, format) => {
  if (!book) return 0
  const selected = resolveBookFormat(book, format)
  const table = book.formatPrices || book.pricesByFormat

  if (table && typeof table === 'object' && !Array.isArray(table)) {
    const direct = positiveNumber(table[selected])
    if (direct) return direct

    const key = Object.keys(table).find(
      (entry) => entry.toLowerCase() === String(selected).toLowerCase(),
    )
    const matched = key ? positiveNumber(table[key]) : null
    if (matched) return matched
  }

  return positiveNumber(book.price) ?? 0
}

/**
 * Cart lines persist the price resolved when the title was added, but the
 * catalogue remains authoritative. Legacy lines without a stored price fall
 * back to the current catalogue price for their format.
 */
export const getCartLineUnitPrice = (item, book) => {
  if (!item) return 0
  const cataloguePrice = getFormatPrice(book, item.format)
  if (cataloguePrice > 0) return cataloguePrice
  return positiveNumber(item.price) ?? 0
}
