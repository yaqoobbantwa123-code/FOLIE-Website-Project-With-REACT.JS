import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Search, Heart, ShoppingBag } from 'lucide-react'
import BrandLogo from '@/components/common/BrandLogo'
import AnnouncementBar from './AnnouncementBar'
import MegaMenu from './MegaMenu'
import AccountMenu from './AccountMenu'
import ThemeToggle from './ThemeToggle'
import MobileDrawer from './MobileDrawer'
import SearchOverlay from './SearchOverlay'
import CartDrawer from '@/components/cart/CartDrawer'
import { mainNav } from '@/data/navigation'
import { useUIStore } from '@/store/uiStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { useCartStore, cartCount } from '@/store/cartStore'
import { cn } from '@/utils/helpers'

export default function Header() {
  const location = useLocation()
  const [mega, setMega] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const setMobileOpen = useUIStore((state) => state.setMobileOpen)
  const setSearchOpen = useUIStore((state) => state.setSearchOpen)
  const setCartOpen = useUIStore((state) => state.setCartOpen)
  const wishlistCount = useWishlistStore((state) => state.ids.length)
  const count = useCartStore(cartCount)

  useEffect(() => {
    setMega(null)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === 'Escape') setMega(null)
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <>
      <AnnouncementBar />
      <header
        className={cn(
          'sticky top-0 z-50 border-b bg-paper/92 backdrop-blur-xl transition-shadow duration-300',
          scrolled ? 'border-line shadow-soft' : 'border-transparent',
        )}
        onMouseLeave={() => setMega(null)}
      >
        <div className="container-editorial">
          <div className="flex h-[68px] items-center justify-between gap-4 lg:h-[78px]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="focus-ring folio-press -ml-2 flex h-10 w-10 items-center justify-center text-ink transition-colors duration-300 hover:text-accent lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <Link to="/" className="focus-ring" aria-label="FOLIÉ home">
                <BrandLogo size="md" className="shrink-0" />
              </Link>
            </div>

            <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
              {mainNav.map((item) => (
                <div key={item.label} className="relative">
                  {item.mega ? (
                    <>
                      <Link
                        to={item.to}
                        onMouseEnter={() => setMega(item.mega)}
                        onFocus={() => setMega(item.mega)}
                        className={cn(
                          'group inline-flex h-10 items-center gap-1 px-3 text-[0.64rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 hover:text-accent',
                          mega === item.mega && 'text-accent',
                        )}
                        aria-expanded={mega === item.mega}
                      >
                        {item.label}
                        <span className={cn('ml-0.5 mt-0.5 block h-1 w-1 rounded-full bg-current transition-all duration-300 group-hover:opacity-100', mega === item.mega ? 'opacity-100' : 'opacity-0')} aria-hidden="true" />
                      </Link>
                    </>
                  ) : (
                    <Link
                      to={item.to}
                      onMouseEnter={() => setMega(null)}
                      className={cn(
                        'inline-flex h-10 items-center px-3 text-[0.64rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 hover:text-accent',
                        location.pathname === item.to && 'text-accent',
                      )}
                      aria-current={location.pathname === item.to ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className="flex items-center gap-0.5 sm:gap-1">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="focus-ring folio-press flex h-10 w-10 items-center justify-center text-ink transition-colors duration-300 hover:text-accent"
                aria-label="Search the collection"
              >
                <Search className="h-[1.05rem] w-[1.05rem]" />
              </button>
              <div className="hidden sm:block">
                <AccountMenu />
              </div>
              <Link
                to="/wishlist"
                className="focus-ring folio-press relative hidden h-10 w-10 items-center justify-center text-ink transition-colors duration-300 hover:text-accent sm:flex"
                aria-label={`Wishlist, ${wishlistCount} ${wishlistCount === 1 ? 'item' : 'items'}`}
              >
                <Heart className="h-[1.05rem] w-[1.05rem]" />
                {wishlistCount > 0 && (
                  <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[0.5rem] font-bold leading-none text-paper">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="focus-ring folio-press relative flex h-10 w-10 items-center justify-center text-ink transition-colors duration-300 hover:text-accent"
                aria-label={`Shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`}
              >
                <ShoppingBag className="h-[1.05rem] w-[1.05rem]" />
                {count > 0 && (
                  <span
                    key={count}
                    className="absolute right-0.5 top-0.5 flex h-4 min-w-4 animate-fade-up items-center justify-center rounded-full bg-accent px-1 text-[0.5rem] font-bold leading-none text-paper"
                  >
                    {count}
                  </span>
                )}
              </button>
              <ThemeToggle className="hidden sm:flex" />
            </div>
          </div>
        </div>
        {mega && <MegaMenu type={mega} onClose={() => setMega(null)} />}
      </header>
      <MobileDrawer />
      <SearchOverlay />
      <CartDrawer />
    </>
  )
}
