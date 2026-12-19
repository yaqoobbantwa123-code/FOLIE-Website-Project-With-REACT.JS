import { useCartStore, getCartTotals } from '@/store/cartStore'
import { getBookById } from '@/services/catalogService'
import { getCartLineUnitPrice } from '@/utils/pricing'

/**
 * Expanded cart view: joins cart line items to catalog data and computes totals
 * from authoritative prices.
 */
export const useCart = () => {
  const items = useCartStore((state) => state.items)
  const couponCode = useCartStore((state) => state.couponCode)
  const deliveryMethod = useCartStore((state) => state.deliveryMethod)

  const detailedItems = items
    .map((item) => {
      const book = getBookById(item.bookId)
      if (!book) return null
      return { ...item, book, unitPrice: getCartLineUnitPrice(item, book) }
    })
    .filter(Boolean)

  const totals = getCartTotals({ items, couponCode, deliveryMethod })

  return { items: detailedItems, rawItems: items, totals, couponCode, deliveryMethod }
}
