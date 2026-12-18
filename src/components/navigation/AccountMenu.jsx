import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LogOut, Package, Heart, Settings, UserRound, ChevronDown } from 'lucide-react'
import { toast } from 'sonner'
import { useAccountStore } from '@/store/accountStore'
import { useClickOutside } from '@/hooks/useUI'
import { cn } from '@/utils/helpers'

export default function AccountMenu({ dark = false }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const user = useAccountStore((state) => state.user)
  const logout = useAccountStore((state) => state.logout)
  const location = useLocation()
  const navigate = useNavigate()
  useClickOutside(ref, () => setOpen(false), open)

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    if (!open) return
    const handler = (event) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open])

  const handleLogout = () => {
    logout()
    setOpen(false)
    toast.success('Signed out of the demo session.')
    navigate('/')
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((state) => !state)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={cn(
          'focus-ring folio-press inline-flex h-10 items-center gap-1.5 transition-colors duration-300',
          dark ? 'text-paper/80 hover:text-paper' : 'text-ink hover:text-accent',
        )}
        aria-label="Account menu"
      >
        <UserRound className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" />
        <ChevronDown className={cn('h-3 w-3 transition-transform duration-300', open && 'rotate-180')} aria-hidden="true" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-3 w-64 origin-top-right border border-line bg-paper p-2 shadow-lift animate-fade-up"
        >
          {user ? (
            <>
              <div className="border-b border-line px-3 pb-3 pt-2">
                <p className="font-serif text-lg leading-tight">
                  {user.firstName} {user.lastName}
                </p>
                <p className="mt-1 truncate text-[0.68rem] text-muted">{user.email}</p>
                <span className="mt-2 inline-block bg-sand px-2 py-0.5 text-[0.5rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Demo session
                </span>
              </div>
              <div className="py-2">
                <MenuLink to="/account" icon={UserRound} label="Account overview" />
                <MenuLink to="/account/orders" icon={Package} label="My orders" />
                <MenuLink to="/account/wishlist" icon={Heart} label="My wishlist" />
                <MenuLink to="/account/settings" icon={Settings} label="Settings" />
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="focus-ring flex w-full items-center gap-3 border-t border-line px-3 py-3 text-left text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-danger"
                role="menuitem"
              >
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </>
          ) : (
            <div className="p-2">
              <p className="eyebrow-accent">Your reading room</p>
              <p className="mt-2 font-serif text-xl leading-tight">Sign in to FOLIÉ</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Track orders, keep a wishlist and save your details. Authentication is simulated in this demo.
              </p>
              <Link
                to="/auth/login"
                className="mt-4 flex h-11 items-center justify-center bg-ink text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-accent"
                role="menuitem"
              >
                Sign in
              </Link>
              <Link
                to="/auth/signup"
                className="mt-2 flex h-11 items-center justify-center border border-line text-[0.65rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:border-ink"
                role="menuitem"
              >
                Create an account
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function MenuLink({ to, icon: Icon, label }) {
  return (
    <Link
      to={to}
      role="menuitem"
      className="group flex items-center gap-3 px-3 py-2.5 text-[0.72rem] font-medium text-ink transition-colors duration-200 hover:bg-surface hover:text-accent"
    >
      <Icon className="h-4 w-4 text-muted transition-colors duration-200 group-hover:text-accent" aria-hidden="true" />
      {label}
    </Link>
  )
}
