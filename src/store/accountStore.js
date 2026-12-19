import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { demoAddresses, demoOrders, demoReviews } from '@/data/account'
import { generateOrderId } from '@/utils/helpers'
import { getCartLineUnitPrice } from '@/utils/pricing'

const demoUser = {
  id: 'demo-user',
  firstName: 'Clara',
  lastName: 'Whitmore',
  email: 'clara.whitmore@example.com',
  phone: '+353 1 555 0142',
  location: 'Dublin, Ireland',
  memberSince: '2022-03-14',
  bio: 'Reader of novels, essays and anything about cities. Member of the FOLIÉ reading room.',
  newsletter: true,
}

/**
 * Simulated account store. No real authentication is performed, no credentials
 * are verified and no email is sent. The UI labels this clearly as a demo.
 * Persisted so the experience remains coherent across a browsing session.
 */
export const useAccountStore = create(
  persist(
    (set, get) => ({
      user: null,
      addresses: demoAddresses,
      orders: demoOrders,
      reviews: demoReviews,

      login: ({ email, demo = false }) => {
        if (demo) {
          set({ user: demoUser })
          return { success: true, message: 'Signed in to the demo account.' }
        }
        const name = String(email || '').split('@')[0].replace(/[._-]+/g, ' ')
        const pretty = name.replace(/\b\w/g, (char) => char.toUpperCase())
        set({
          user: {
            ...demoUser,
            id: `user-${Date.now()}`,
            firstName: pretty.split(' ')[0] || 'Reader',
            lastName: pretty.split(' ').slice(1).join(' ') || '',
            email,
            memberSince: new Date().toISOString().slice(0, 10),
          },
        })
        return { success: true, message: 'Signed in to your demo session.' }
      },

      signup: ({ firstName, lastName, email }) => {
        set({
          user: {
            ...demoUser,
            id: `user-${Date.now()}`,
            firstName,
            lastName,
            email,
            memberSince: new Date().toISOString().slice(0, 10),
          },
        })
        return { success: true, message: 'Welcome to FOLIÉ.' }
      },

      logout: () => set({ user: null }),

      updateProfile: (patch) => set({ user: { ...get().user, ...patch } }),

      addAddress: (address) =>
        set({
          addresses: [
            ...get().addresses,
            { ...address, id: `addr-${Date.now()}`, isDefault: get().addresses.length === 0 },
          ],
        }),

      updateAddress: (id, patch) =>
        set({
          addresses: get().addresses.map((address) =>
            address.id === id ? { ...address, ...patch } : address,
          ),
        }),

      removeAddress: (id) => {
        const remaining = get().addresses.filter((address) => address.id !== id)
        if (remaining.length && !remaining.some((address) => address.isDefault)) {
          remaining[0] = { ...remaining[0], isDefault: true }
        }
        set({ addresses: remaining })
      },

      setDefaultAddress: (id) =>
        set({
          addresses: get().addresses.map((address) => ({ ...address, isDefault: address.id === id })),
        }),

      placeOrder: ({ items, totals, address, deliveryMethod, paymentMethod, couponCode }) => {
        const now = new Date()
        const order = {
          id: generateOrderId(),
          date: now.toISOString().slice(0, 10),
          status: 'Processing',
          payment: paymentMethod,
          deliveryMethod,
          trackingNumber: `FL${Math.floor(100000000 + Math.random() * 899999999)}IE`,
          items: items.map((item) => ({
            bookId: item.bookId,
            qty: item.qty,
            price: getCartLineUnitPrice(item, item.book),
            format: item.format,
          })),
          address,
          subtotal: totals.subtotal,
          shipping: totals.shipping,
          discount: totals.discount,
          total: totals.total,
          couponCode: couponCode || null,
          timeline: [
            { label: 'Order placed', date: now.toISOString(), done: true },
            { label: 'Payment simulated', date: now.toISOString(), done: true },
            { label: 'Preparing your parcel', date: '', done: false },
            { label: 'Dispatched from Dublin', date: '', done: false },
            { label: 'Delivered', date: '', done: false },
          ],
        }
        set({ orders: [order, ...get().orders] })
        return order
      },

      addReview: (review) =>
        set({
          reviews: [
            { ...review, id: `ur-${Date.now()}`, date: new Date().toISOString().slice(0, 10), status: 'Published' },
            ...get().reviews,
          ],
        }),

      removeReview: (id) => set({ reviews: get().reviews.filter((review) => review.id !== id) }),

      changePassword: () => ({ success: true, message: 'Password updated (demo simulation).' }),
    }),
    {
      name: 'folie-account',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        addresses: state.addresses,
        orders: state.orders,
        reviews: state.reviews,
      }),
    },
  ),
)

export const useUser = () => useAccountStore((state) => state.user)
export const isAuthenticated = (state) => Boolean(state.user)
