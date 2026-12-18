import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, MapPin, Package, Star, Truck } from 'lucide-react'
import SEO from '@/components/common/SEO'
import BookCover from '@/components/books/BookCover'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { useAccountStore } from '@/store/accountStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { getBooksByIds } from '@/services/catalogService'
import { formatDate, formatPrice, pluralize } from '@/utils/helpers'

function StatCard({ label, value, note, icon: Icon, to }) {
  return (
    <Link to={to} className="group folio-lift border border-line bg-paper p-5 transition-colors hover:border-accent/50">
      <div className="flex items-center justify-between">
        <span className="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-faint">{label}</span>
        <Icon className="h-4 w-4 text-accent" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <p className="mt-3 font-serif text-3xl leading-none">{value}</p>
      <p className="mt-2 text-[0.62rem] text-faint">{note}</p>
    </Link>
  )
}

export default function AccountOverview() {
  const user = useAccountStore((state) => state.user)
  const orders = useAccountStore((state) => state.orders)
  const reviews = useAccountStore((state) => state.reviews)
  const addresses = useAccountStore((state) => state.addresses)
  const wishlistIds = useWishlistStore((state) => state.ids)

  const recentOrder = orders[0]
  const defaultAddress = addresses.find((address) => address.isDefault) || addresses[0]
  const savedBooks = getBooksByIds(wishlistIds).slice(0, 4)

  return (
    <>
      <SEO title="Account overview" noIndex />
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <Reveal variant="fade-up" y={12} duration={0.7}>
            <p className="eyebrow-accent">Your reading room</p>
          </Reveal>
          <Reveal variant="fade-up" y={18} delay={0.06} duration={0.8}>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Welcome back, {user?.firstName}.</h2>
          </Reveal>
        </div>
        <Reveal variant="fade-right" x={16} delay={0.08} duration={0.75}>
          <Link to="/shop" className="folio-press link-underline text-[0.62rem] font-semibold uppercase tracking-[0.14em]">
            Browse the shelves
          </Link>
        </Reveal>
      </div>

      <StaggerGroup
        key="overview-stats"
        className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        variant="scale-in"
        stagger={0.07}
        y={12}
        duration={0.8}
      >
        <StatCard label="Orders" value={orders.length} note="Placed in the demo" icon={Package} to="/account/orders" />
        <StatCard label="Reading list" value={wishlistIds.length} note="Books saved" icon={BookOpen} to="/account/wishlist" />
        <StatCard label="Reviews" value={reviews.length} note="Written by you" icon={Star} to="/account/reviews" />
        <StatCard label="Addresses" value={addresses.length} note="Saved for delivery" icon={MapPin} to="/account/addresses" />
      </StaggerGroup>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <Reveal variant="fade-left" x={20} duration={0.85} className="lg:col-span-7">
          <section className="border border-line bg-paper" aria-labelledby="recent-order">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 id="recent-order" className="text-[0.6rem] font-semibold uppercase tracking-[0.16em]">Recent order</h2>
              <Link to="/account/orders" className="text-[0.58rem] uppercase tracking-[0.1em] text-accent hover:text-ink">All orders</Link>
            </div>
            {recentOrder ? (
              <div className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-serif text-xl">{recentOrder.id}</p>
                    <p className="mt-1 text-[0.64rem] text-faint">
                      Placed {formatDate(recentOrder.date)} · {recentOrder.deliveryMethod}
                    </p>
                  </div>
                  <span className="border border-olive/40 bg-olive/5 px-2.5 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-olive">
                    {recentOrder.status}
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {recentOrder.items.map((item) => {
                    const book = getBooksByIds([item.bookId])[0]
                    if (!book) return null
                    return (
                      <li key={`${item.bookId}-${item.format || ''}`} className="flex items-center gap-3">
                        <div className="w-9 shrink-0"><BookCover book={book} showSpine={false} /></div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-sm">{book.title}</p>
                          <p className="text-[0.56rem] uppercase tracking-[0.1em] text-faint">{item.qty} · {item.format || book.formats?.[0]}</p>
                        </div>
                        <span className="shrink-0 text-[0.7rem] tabular-nums">{formatPrice(item.price * item.qty)}</span>
                      </li>
                    )
                  })}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <p className="text-sm">Total <span className="font-medium tabular-nums">{formatPrice(recentOrder.total)}</span></p>
                  <Link to={`/account/orders/${recentOrder.id}`} className="folio-press inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-accent hover:text-ink">
                    View order <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-4 flex items-start gap-2.5 border border-line bg-surface/40 p-3 text-[0.64rem] leading-relaxed text-muted">
                  <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  Tracking {recentOrder.trackingNumber} · {recentOrder.status === 'Delivered' ? 'Delivered' : 'On its way'}
                </div>
              </div>
            ) : (
              <Reveal variant="scale-in" y={12} duration={0.75}>
                <div className="p-8 text-center">
                  <p className="font-serif text-xl">No orders yet.</p>
                  <Link to="/shop" className="mt-3 inline-block text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-accent hover:text-ink">Find your first book</Link>
                </div>
              </Reveal>
            )}
          </section>
        </Reveal>

        <Reveal variant="fade-right" x={20} delay={0.06} duration={0.85} className="lg:col-span-5">
          <section className="border border-line bg-paper" aria-labelledby="delivery-address">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 id="delivery-address" className="text-[0.6rem] font-semibold uppercase tracking-[0.16em]">Default delivery</h2>
              <Link to="/account/addresses" className="text-[0.58rem] uppercase tracking-[0.1em] text-accent hover:text-ink">Manage</Link>
            </div>
            {defaultAddress ? (
              <div className="p-5">
                <span className="text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-accent">{defaultAddress.label}</span>
                <p className="mt-2 font-serif text-lg leading-snug">
                  {defaultAddress.firstName} {defaultAddress.lastName}
                </p>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                  {defaultAddress.line1}{defaultAddress.line2 ? <><br />{defaultAddress.line2}</> : null}
                  <br />{defaultAddress.city}, {defaultAddress.postalCode}
                  <br />{defaultAddress.country}
                </p>
                <p className="mt-3 text-[0.68rem] text-faint">{defaultAddress.phone}</p>
              </div>
            ) : (
              <div className="p-6 text-[0.78rem] text-muted">No address saved yet.</div>
            )}
            <div className="border-t border-line p-5">
              <p className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-faint">Reader notes</p>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                {user?.bio}
              </p>
            </div>
          </section>
        </Reveal>
      </div>

      <Reveal variant="fade-up" y={16} duration={0.8}>
        <section className="mt-8 border border-line bg-surface/40 p-5" aria-labelledby="saved-books">
          <div className="flex items-center justify-between gap-4">
            <h2 id="saved-books" className="text-[0.6rem] font-semibold uppercase tracking-[0.16em]">From your reading list</h2>
            <Link to="/account/wishlist" className="text-[0.58rem] uppercase tracking-[0.1em] text-accent hover:text-ink">View all {wishlistIds.length ? `(${wishlistIds.length})` : ''}</Link>
          </div>
          {savedBooks.length ? (
            <StaggerGroup
              key={savedBooks.map((book) => book.id).join('|')}
              className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
              variant="fade-up"
              stagger={0.06}
              y={12}
              duration={0.75}
            >
              {savedBooks.map((book) => (
                <Link key={book.id} to={`/book/${book.slug}`} className="group flex items-center gap-3">
                  <div className="w-11 shrink-0"><BookCover book={book} showSpine={false} /></div>
                  <div className="min-w-0">
                    <p className="truncate font-serif text-sm leading-snug transition-colors group-hover:text-accent">{book.title}</p>
                    <p className="mt-0.5 truncate text-[0.56rem] uppercase tracking-[0.1em] text-faint">{book.author?.name}</p>
                  </div>
                </Link>
              ))}
            </StaggerGroup>
          ) : (
            <p className="mt-3 text-[0.78rem] text-muted">
              Nothing saved yet. {pluralize(0, 'book')} on the list — tap the heart on any title to begin.
            </p>
          )}
        </section>
      </Reveal>

      <Reveal variant="fade-in" y={0} duration={0.75}>
        <p className="mt-8 border border-line bg-paper p-4 text-[0.62rem] leading-relaxed text-faint">
          <strong className="font-semibold text-muted">Demo note:</strong> this account area is a front-end simulation.
          Orders, reviews and profile changes are saved in this browser only and are never sent to a server.
        </p>
      </Reveal>
    </>
  )
}
