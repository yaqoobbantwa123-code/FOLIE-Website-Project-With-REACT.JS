import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Bell, BookOpen, CreditCard, Home, KeyRound, LogOut, MapPin, Package, Settings, Star, UserRound,
} from 'lucide-react'
import { toast } from 'sonner'
import BrandLogo from '@/components/common/BrandLogo'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { useAccountStore } from '@/store/accountStore'
import { accountNav } from '@/data/account'
import { cn, formatDate, initialLetters } from '@/utils/helpers'

const ICONS = {
  overview: Home,
  profile: UserRound,
  orders: Package,
  wishlist: BookOpen,
  addresses: MapPin,
  payment: CreditCard,
  reviews: Star,
  notifications: Bell,
  settings: Settings,
  security: KeyRound,
}

export default function AccountLayout() {
  const user = useAccountStore((state) => state.user)
  const logout = useAccountStore((state) => state.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    toast.success('Signed out of the demo session.')
    navigate('/')
  }

  return (
    <>
      <header className="border-b border-line bg-ink-deep text-cream">
        <div className="container-editorial py-10 sm:py-14">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <Reveal variant="fade-up" y={12} duration={0.7} immediate>
                <p className="eyebrow text-cream-muted">The reading room · demo account</p>
              </Reveal>
              <Reveal variant="fade-up" y={18} delay={0.06} duration={0.85} immediate>
                <div className="mt-4 flex items-center gap-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-cream/20 bg-cream/5 font-serif text-lg text-gold">
                    {initialLetters(`${user?.firstName || ''} ${user?.lastName || ''}`) || 'F'}
                  </span>
                  <div>
                    <h1 className="font-serif text-3xl leading-none sm:text-4xl">
                      {user?.firstName} {user?.lastName}
                    </h1>
                    <p className="mt-2 text-[0.68rem] text-cream-muted">
                      {user?.email} · Member since {formatDate(user?.memberSince, { month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
            <Reveal variant="fade-right" x={20} delay={0.1} duration={0.8} immediate>
              <div className="flex flex-wrap items-center gap-3">
                <span className="border border-cream/15 px-3 py-1.5 text-[0.52rem] font-semibold uppercase tracking-[0.18em] text-cream-muted">
                  Simulated session
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="focus-ring folio-press inline-flex h-10 items-center gap-2 border border-cream/20 px-4 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-cream-muted transition-colors hover:border-cream/50 hover:text-cream"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sign out
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      <section className="bg-paper py-10 sm:py-14">
        <div className="container-editorial grid gap-10 lg:grid-cols-[236px_minmax(0,1fr)] lg:gap-14">
          <aside aria-label="Account navigation">
            <Reveal variant="fade-left" x={24} duration={0.85}>
              <div className="lg:sticky lg:top-28">
                <div className="mb-5 hidden items-center gap-2 border-b border-line pb-4 lg:flex">
                  <BrandLogo size="sm" />
                  <span className="ml-auto text-[0.52rem] uppercase tracking-[0.14em] text-faint">Account</span>
                </div>
                <StaggerGroup
                  key={accountNav.map((item) => item.to).join('|')}
                  className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto pb-1 lg:block lg:space-y-0.5 lg:overflow-visible lg:pb-0"
                  variant="fade-up"
                  stagger={0.045}
                  y={10}
                  duration={0.65}
                >
                  {accountNav.map((item) => {
                    const Icon = ICONS[item.icon] || BookOpen
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === '/account'}
                        className={({ isActive }) =>
                          cn(
                            'flex shrink-0 items-center gap-2.5 border px-3.5 py-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.1em] transition-colors lg:border-0 lg:border-l-2 lg:py-2',
                            isActive
                              ? 'border-ink bg-ink-deep text-cream lg:border-l-accent lg:bg-surface/70 lg:text-ink'
                              : 'border-line text-muted hover:border-faint hover:text-ink lg:border-l-transparent lg:hover:border-l-line lg:hover:bg-surface/40',
                          )
                        }
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {item.label}
                      </NavLink>
                    )
                  })}
                </StaggerGroup>
                <Reveal variant="fade-in" y={0} delay={0.08} duration={0.7}>
                  <div className="mt-6 hidden border-t border-line pt-5 lg:block">
                    <p className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-faint">Need a hand?</p>
                    <p className="mt-2 text-[0.72rem] leading-relaxed text-muted">
                      A bookseller answers every message personally.
                    </p>
                    <NavLink to="/contact" className="mt-2 inline-block text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-accent hover:text-ink">
                      Contact the reading room
                    </NavLink>
                  </div>
                </Reveal>
              </div>
            </Reveal>
          </aside>

          <div className="min-w-0">
            <Outlet />
          </div>
        </div>
      </section>
    </>
  )
}
