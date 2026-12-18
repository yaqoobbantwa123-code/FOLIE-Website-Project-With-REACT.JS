import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

const MAX_RECENT = 8

export const useRecentlyViewedStore = create(
  persist(
    (set, get) => ({
      ids: [],
      add: (bookId) =>
        set({ ids: [bookId, ...get().ids.filter((id) => id !== bookId)].slice(0, MAX_RECENT) }),
      clear: () => set({ ids: [] }),
    }),
    {
      name: 'folie-recently-viewed',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ ids: state.ids }),
    },
  ),
)
