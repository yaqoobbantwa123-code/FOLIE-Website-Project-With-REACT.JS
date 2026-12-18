import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (bookId) => {
        const ids = get().ids
        const exists = ids.includes(bookId)
        set({ ids: exists ? ids.filter((id) => id !== bookId) : [bookId, ...ids] })
        return !exists
      },
      add: (bookId) => set({ ids: [bookId, ...get().ids.filter((id) => id !== bookId)] }),
      remove: (bookId) => set({ ids: get().ids.filter((id) => id !== bookId) }),
      clear: () => set({ ids: [] }),
      has: (bookId) => get().ids.includes(bookId),
    }),
    {
      name: 'folie-wishlist',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ ids: state.ids }),
    },
  ),
)
