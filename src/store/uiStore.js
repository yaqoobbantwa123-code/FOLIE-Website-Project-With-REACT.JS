import { create } from 'zustand'

export const useUIStore = create((set) => ({
  mobileOpen: false,
  searchOpen: false,
  cartOpen: false,
  filterOpen: false,
  quickViewId: null,
  announcementVisible: true,

  setMobileOpen: (open) => set({ mobileOpen: open }),
  setSearchOpen: (open) => set({ searchOpen: open }),
  setCartOpen: (open) => set({ cartOpen: open }),
  setFilterOpen: (open) => set({ filterOpen: open }),
  setQuickView: (id) => set({ quickViewId: id }),
  dismissAnnouncement: () => set({ announcementVisible: false }),
  closeAll: () =>
    set({ mobileOpen: false, searchOpen: false, cartOpen: false, filterOpen: false, quickViewId: null }),
}))
