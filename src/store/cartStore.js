import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { coupons } from '@/data/offers'
import { booksById } from '@/data/books'
import { APP } from '@/config/api'
import { getCartLineUnitPrice, getFormatPrice, resolveBookFormat } from '@/utils/pricing'

/**
 * Cart store — the single source of truth for basket state. Persisted to
 * localStorage. All quantities are clamped to valid values and totals are
 * calculated from the catalog price, never from a value supplied by the UI.
 */
export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      deliveryMethod: 'standard',

      addItem: (bookId, qty = 1, format = 'Hardcover') => {
        const book = booksById[bookId]
        if (!book) return { success: false, message: 'This title is unavailable.' }
        if ((book.stock ?? 0) <= 0) return { success: false, message: 'This title is currently out of stock.' }
        const safeFormat = resolveBookFormat(book, format)
        const unitPrice = getFormatPrice(book, safeFormat)
        const safeQty = Math.max(1, Math.min(Number(qty) || 1, 10, book.stock ?? 10))
        const { items } = get()
        const existing = items.find((item) => item.bookId === bookId && item.format === safeFormat)
        if (existing) {
          const nextQty = Math.min(existing.qty + safeQty, 10, book.stock ?? 10)
          set({
            items: items.map((item) =>
              item.id === existing.id ? { ...item, qty: nextQty, price: unitPrice } : item,
            ),
          })
        } else {
          set({
            items: [
              ...items,
              { id: `${bookId}-${safeFormat}`, bookId, qty: safeQty, format: safeFormat, price: unitPrice },
            ],
          })
        }
        return { success: true, message: `${book.title} added to your bag.` }
      },

      removeItem: (id) => set({ items: get().items.filter((item) => item.id !== id) }),

      setQuantity: (id, qty) => {
        const item = get().items.find((entry) => entry.id === id)
        if (!item) return
        const stock = booksById[item.bookId]?.stock ?? 10
        const safeQty = Math.max(1, Math.min(Number(qty) || 1, 10, stock))
        set({
          items: get().items.map((entry) => (entry.id === id ? { ...entry, qty: safeQty } : entry)),
        })
      },

      clearCart: () => set({ items: [], couponCode: null, deliveryMethod: 'standard' }),

      applyCoupon: (code) => {
        const normalized = String(code || '').trim().toUpperCase()
        const coupon = coupons[normalized]
        if (!coupon) return { success: false, message: 'That code is not recognised.' }
        const subtotal = get().items.reduce((sum, item) => {
          const book = booksById[item.bookId]
          return sum + (book ? getCartLineUnitPrice(item, book) * item.qty : 0)
        }, 0)
        if (subtotal < coupon.minimumSpend) {
          return {
            success: false,
            message: `This code requires a minimum spend of €${coupon.minimumSpend.toFixed(2)}.`,
          }
        }
        set({ couponCode: normalized })
        return { success: true, message: `${coupon.label} applied.` }
      },

      removeCoupon: () => set({ couponCode: null }),

      setDeliveryMethod: (deliveryMethod) => set({ deliveryMethod }),
    }),
    {
      name: 'folie-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        couponCode: state.couponCode,
        deliveryMethod: state.deliveryMethod,
      }),
      version: 1,
    },
  ),
)

export const cartCount = (state) => state.items.reduce((sum, item) => sum + item.qty, 0)

export const getCartTotals = ({ items, couponCode, deliveryMethod }) => {
  const subtotal = items.reduce((sum, item) => {
    const book = booksById[item.bookId]
    return sum + (book ? getCartLineUnitPrice(item, book) * item.qty : 0)
  }, 0)
  const count = items.reduce((sum, item) => sum + item.qty, 0)
  const coupon = couponCode ? coupons[couponCode] : null
  let discount = 0
  if (coupon && subtotal >= coupon.minimumSpend) {
    if (coupon.type === 'percentage') discount = subtotal * (coupon.value / 100)
    else if (coupon.type === 'fixed') discount = Math.min(coupon.value, subtotal)
  }
  const freeShipping =
    subtotal - discount >= APP.freeShippingThreshold || coupon?.type === 'shipping'
  const shippingBase = deliveryMethod === 'express' ? 12.9 : deliveryMethod === 'collect' ? 0 : 5.9
  const shipping = items.length === 0 || freeShipping || deliveryMethod === 'collect' ? 0 : shippingBase
  const total = Math.max(0, subtotal - discount + shipping)
  return { subtotal, discount, shipping, total, count, coupon }
}
