import { useCartStore, getCartTotals } from '@/store/cartStore'
import { getBookById } from '@/services/catalogService'

/**
 * Expanded cart view: joins cart line items to catalog data and computes totals
 * from authoritative prices.
 */
export const useCart = () => {
  const items = useCartStore((state) => state.items)
  const couponCode = useCartStore((state) => state.couponCode)
  const deliveryMethod = useCartStore((state) => state.deliveryMethod)

  const detailedItems = items
    .map((item) => ({ ...item, book: getBookById(item.bookId) }))
    .filter((item) => item.book)

  const totals = getCartTotals({ items, couponCode, deliveryMethod })

  return { items: detailedItems, rawItems: items, totals, couponCode, deliveryMethod }
}
