import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart, Package, UserRound } from 'lucide-react'
import Drawer from '@/components/common/Drawer'
import ThemeToggle from './ThemeToggle'
import { useUIStore } from '@/store/uiStore'
import { useAccountStore } from '@/store/accountStore'
import { mainNav, secondaryNav } from '@/data/navigation'
import { getCategories } from '@/services/catalogService'
import { cn } from '@/utils/helpers'

export default function MobileDrawer() {
  const open = useUIStore((state) => state.mobileOpen)
  const setMobileOpen = useUIStore((state) => state.setMobileOpen)
  const user = useAccountStore((state) => state.user)
  const categories = getCategories()
  const close = () => setMobileOpen(false)

  return (
    <Drawer open={open} onClose={close} title="The reading room" eyebrow="FOLIÉ — The Art of Reading" size="sm" bodyClassName="px-6 py-6">
      <nav aria-label="Mobile navigation" className="space-y-1">
        {mainNav.map((item, index) => (
          <Link
            key={item.label}
            to={item.to}
            onClick={close}
            className="group flex items-baseline justify-between border-b border-line/70 py-4 transition-colors duration-300"
          >
            <span className="flex items-baseline gap-4">
              <span className="w-5 font-serif text-xs italic text-faint">0{index + 1}</span>
              <span className="font-serif text-2xl transition-colors duration-300 group-hover:text-accent">{item.label}</span>
            </span>
            <ArrowUpRight className="h-4 w-4 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </Link>
        ))}
      </nav>

      <div className="mt-8">
        <div className="flex items-center justify-between">
          <p className="eyebrow-accent">Categories</p>
          <Link to="/categories" onClick={close} className="text-[0.6rem] uppercase tracking-[0.12em] text-muted">
            All
          </Link>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {categories.slice(0, 8).map((category) => (
            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
              onClick={close}
              className="folio-press border border-line px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.08em] text-muted transition-all duration-300 hover:border-ink hover:text-ink"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-8 border-y border-line py-5">
        {user ? (
          <div className="space-y-3">
            <p className="font-serif text-lg">
              Welcome back, {user.firstName}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Link to="/account" onClick={close} className="folio-press flex items-center gap-2 border border-line px-3 py-2.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 hover:border-ink hover:text-accent">
                <UserRound className="h-3.5 w-3.5" /> Account
              </Link>
              <Link to="/account/orders" onClick={close} className="folio-press flex items-center gap-2 border border-line px-3 py-2.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 hover:border-ink hover:text-accent">
                <Package className="h-3.5 w-3.5" /> Orders
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <Link to="/auth/login" onClick={close} className="folio-press flex h-11 items-center justify-center bg-ink text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:bg-accent">
              Sign in
            </Link>
            <Link to="/auth/signup" onClick={close} className="folio-press flex h-11 items-center justify-center border border-line text-[0.62rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 hover:border-ink hover:text-accent">
              Create account
            </Link>
          </div>
        )}
        <Link to="/wishlist" onClick={close} className="mt-3 flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-muted transition-colors duration-300 hover:text-accent">
          <Heart className="h-4 w-4" /> My wishlist
        </Link>
      </div>

      <div className="mt-6 space-y-2.5">
        {secondaryNav.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={close}
            className="block py-1 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent"
          >
            {item.label}
          </Link>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
        <span className="eyebrow">Appearance</span>
        <ThemeToggle showLabel />
      </div>
      <p className="mt-6 font-serif text-sm italic text-faint">FOLIÉ — the art of reading.</p>
    </Drawer>
  )
}
