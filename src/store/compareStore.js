import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

const MAX_COMPARE = 4

export const useCompareStore = create(
  persist(
    (set, get) => ({
      ids: [],
      max: MAX_COMPARE,
      toggle: (bookId) => {
        const ids = get().ids
        if (ids.includes(bookId)) {
          set({ ids: ids.filter((id) => id !== bookId) })
          return { added: false, full: false }
        }
        if (ids.length >= MAX_COMPARE) return { added: false, full: true }
        set({ ids: [...ids, bookId] })
        return { added: true, full: false }
      },
      remove: (bookId) => set({ ids: get().ids.filter((id) => id !== bookId) }),
      clear: () => set({ ids: [] }),
      has: (bookId) => get().ids.includes(bookId),
    }),
    {
      name: 'folie-compare',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ ids: state.ids }),
    },
  ),
)
