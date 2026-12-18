import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Package, Search } from 'lucide-react'
import SEO from '@/components/common/SEO'
import EmptyState from '@/components/common/EmptyState'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import BookCover from '@/components/books/BookCover'
import { useAccountStore } from '@/store/accountStore'
import { getBooksByIds } from '@/services/catalogService'
import { cn, formatDate, formatPrice } from '@/utils/helpers'

const FILTERS = ['All', 'Processing', 'In transit', 'Delivered']

export default function AccountOrders() {
  const orders = useAccountStore((state) => state.orders)
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return orders.filter((order) => {
      const matchesFilter = filter === 'All' || order.status === filter
      const matchesTerm = !term || order.id.toLowerCase().includes(term)
      return matchesFilter && matchesTerm
    })
  }, [orders, filter, query])

  return (
    <>
      <SEO title="My orders" noIndex />
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <Reveal variant="fade-up" y={12} duration={0.7}><p className="eyebrow-accent">Parcels & purchases</p></Reveal>
          <Reveal variant="fade-up" y={18} delay={0.06} duration={0.8}><h2 className="mt-2 font-serif text-3xl sm:text-4xl">My orders.</h2></Reveal>
        </div>
        <Reveal variant="fade-right" x={16} delay={0.08} duration={0.75}>
          <Link to="/order-tracking" className="folio-press link-underline text-[0.62rem] font-semibold uppercase tracking-[0.14em]">
            Track without signing in
          </Link>
        </Reveal>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar flex gap-1 overflow-x-auto">
          {FILTERS.map((entry) => (
            <button
              key={entry}
              type="button"
              onClick={() => setFilter(entry)}
              className={cn(
                'shrink-0 border px-3.5 py-2 text-[0.58rem] font-semibold uppercase tracking-[0.1em] transition-colors',
                filter === entry ? 'border-ink bg-ink text-paper' : 'border-line text-muted hover:border-ink hover:text-ink',
              )}
            >
              {entry}
              <span className="ml-1.5 text-[0.5rem] opacity-60">
                {entry === 'All' ? orders.length : orders.filter((order) => order.status === entry).length}
              </span>
            </button>
          ))}
        </div>
        <div className="relative w-full sm:max-w-[220px]">
          <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search order number"
            aria-label="Search orders"
            className="field pl-7"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <Reveal variant="scale-in" y={14} duration={0.85}>
        <EmptyState
          icon={Package}
          title="No orders here"
          description={orders.length ? 'No orders match this filter. Try another status or clear the search.' : 'When you place a demo order, it will appear here with its full timeline.'}
          actionLabel={orders.length ? undefined : 'Browse the collection'}
          actionTo={orders.length ? undefined : '/shop'}
          className="py-12"
        />
        </Reveal>
      ) : (
        <StaggerGroup key={filtered.map((order) => order.id).join('|')} className="mt-6 space-y-4" variant="fade-up" stagger={0.07} y={14} duration={0.8}>
          {filtered.map((order) => {
            const books = getBooksByIds(order.items.map((item) => item.bookId))
            return (
              <li key={order.id} className="border border-line bg-paper">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line bg-surface/40 px-5 py-4">
                  <div>
                    <p className="font-serif text-lg">{order.id}</p>
                    <p className="mt-1 text-[0.62rem] text-faint">
                      Placed {formatDate(order.date)} · {order.deliveryMethod}
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={cn(
                        'inline-block border px-2.5 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.14em]',
                        order.status === 'Delivered'
                          ? 'border-olive/40 bg-olive/5 text-olive'
                          : order.status === 'In transit'
                            ? 'border-gold/40 bg-gold/5 text-gold'
                            : 'border-accent/40 bg-accent/5 text-accent',
                      )}
                    >
                      {order.status}
                    </span>
                    <p className="mt-1.5 text-sm tabular-nums">{formatPrice(order.total)}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    {books.slice(0, 4).map((book) => (
                      <div key={book.id} className="w-10" title={book.title}>
                        <BookCover book={book} showSpine={false} />
                      </div>
                    ))}
                    {books.length > 4 && (
                      <span className="text-[0.62rem] text-faint">+{books.length - 4}</span>
                    )}
                    <p className="ml-2 text-[0.66rem] text-muted">
                      {order.items.reduce((sum, item) => sum + item.qty, 0)} books
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="text-[0.6rem] text-faint">Tracking {order.trackingNumber}</span>
                    <Link
                      to={`/account/orders/${order.id}`}
                      className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-accent hover:text-ink"
                    >
                      View details <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </li>
            )
          })}
        </StaggerGroup>
      )}

      <Reveal variant="fade-in" y={0} duration={0.7}>
      <p className="mt-6 text-[0.62rem] leading-relaxed text-faint">
        Demo orders are simulated. Tracking links and statuses do not correspond to a real parcel or courier.
      </p>
      </Reveal>
    </>
  )
}
