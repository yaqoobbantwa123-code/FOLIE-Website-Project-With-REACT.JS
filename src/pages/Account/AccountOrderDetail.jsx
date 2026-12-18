import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, CreditCard, MapPin, Package, Truck } from 'lucide-react'
import SEO from '@/components/common/SEO'
import EmptyState from '@/components/common/EmptyState'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import BookCover from '@/components/books/BookCover'
import { useAccountStore } from '@/store/accountStore'
import { getBooksByIds } from '@/services/catalogService'
import { formatDate, formatPrice } from '@/utils/helpers'
import { cn } from '@/utils/helpers'

export default function AccountOrderDetail() {
  const { orderId } = useParams()
  const orders = useAccountStore((state) => state.orders)
  const order = orders.find((entry) => entry.id === orderId)

  if (!order) {
    return (
      <>
        <SEO title="Order not found" noIndex />
        <Reveal variant="scale-in" y={14} duration={0.85} immediate>
          <EmptyState
            icon={Package}
            title="We cannot find that order"
            description="It may belong to a different demo session, or the number may be mistyped. Your order list is always available."
            actionLabel="Back to my orders"
            actionTo="/account/orders"
          />
        </Reveal>
      </>
    )
  }

  const books = getBooksByIds(order.items.map((item) => item.bookId))
  const activeStep = order.timeline.findIndex((step) => !step.done)
  const progress = activeStep === -1 ? 100 : Math.round((activeStep / (order.timeline.length - 1)) * 100)

  return (
    <>
      <SEO title={`Order ${order.id}`} noIndex />
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
        <div>
          <Reveal variant="fade-in" y={0} duration={0.65}>
          <Link to="/account/orders" className="folio-press inline-flex items-center gap-2 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-faint hover:text-ink">
            <ArrowLeft className="h-3 w-3" /> All orders
          </Link>
          </Reveal>
          <Reveal variant="fade-up" y={16} delay={0.05} duration={0.8}>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl">Order {order.id}</h2>
          <p className="mt-2 text-[0.68rem] text-faint">Placed {formatDate(order.date)} · {order.deliveryMethod}</p>
          </Reveal>
        </div>
        <span className="border border-olive/40 bg-olive/5 px-3 py-1.5 text-[0.54rem] font-semibold uppercase tracking-[0.14em] text-olive">
          {order.status}
        </span>
      </div>

      <Reveal variant="fade-down" y={12} duration={0.8}>
      <section className="mt-6 border border-line bg-paper p-5 sm:p-6" aria-labelledby="order-progress">
        <div className="flex items-center justify-between gap-4">
          <h3 id="order-progress" className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.16em]">
            <Truck className="h-4 w-4 text-accent" /> Parcel progress
          </h3>
          <span className="text-[0.6rem] text-faint">Tracking {order.trackingNumber}</span>
        </div>
        <div className="mt-4 h-0.5 w-full bg-line">
          <div className="h-full bg-accent transition-all duration-700" style={{ width: `${progress}%` }} />
        </div>
        <StaggerGroup key={order.id} className="mt-6 grid gap-5 sm:grid-cols-5" variant="fade-up" stagger={0.07} y={12} duration={0.75}>
          {order.timeline.map((step) => (
            <div key={step.label} className="flex items-start gap-2.5 sm:block">
              <span
                className={cn(
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[0.52rem]',
                  step.done ? 'border-accent bg-accent text-paper' : 'border-line text-faint',
                )}
              >
                {step.done ? <Check className="h-3 w-3" /> : '·'}
              </span>
              <div className="sm:mt-2.5">
                <p className={cn('text-[0.66rem] font-semibold leading-snug', step.done ? 'text-ink' : 'text-faint')}>{step.label}</p>
                <p className="mt-1 text-[0.58rem] text-faint">
                  {step.date ? formatDate(step.date, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'Pending'}
                </p>
              </div>
            </div>
          ))}
        </StaggerGroup>
      </section>
      </Reveal>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <Reveal variant="fade-left" x={20} duration={0.85} className="lg:col-span-8">
        <section className="border border-line bg-paper" aria-labelledby="order-books">
          <div className="border-b border-line px-5 py-4">
            <h3 id="order-books" className="text-[0.6rem] font-semibold uppercase tracking-[0.16em]">Books in this order</h3>
          </div>
          <StaggerGroup key={order.items.map((item) => item.bookId).join('|')} className="divide-y divide-line px-5" variant="fade-up" stagger={0.06} y={12} duration={0.75}>
            {order.items.map((item, index) => {
              const book = books[index]
              if (!book) return null
              return (
                <div key={`${item.bookId}-${index}`} className="flex items-center gap-4 py-4">
                  <Link to={`/book/${book.slug}`} className="w-12 shrink-0">
                    <BookCover book={book} showSpine={false} />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link to={`/book/${book.slug}`} className="font-serif text-lg leading-tight transition-colors hover:text-accent">
                      {book.title}
                    </Link>
                    <p className="mt-1 text-[0.58rem] uppercase tracking-[0.1em] text-faint">
                      {book.author?.name} · {item.format || book.formats?.[0]}
                    </p>
                    <p className="mt-1 text-[0.62rem] text-muted">Qty {item.qty}</p>
                  </div>
                  <span className="shrink-0 text-sm tabular-nums">{formatPrice(item.price * item.qty)}</span>
                </div>
              )
            })}
          </StaggerGroup>
          <div className="border-t border-line px-5 py-4">
            <dl className="ml-auto max-w-xs space-y-2 text-[0.72rem]">
              <div className="flex justify-between gap-4"><dt className="text-muted">Subtotal</dt><dd className="tabular-nums">{formatPrice(order.subtotal)}</dd></div>
              {order.discount > 0 && (
                <div className="flex justify-between gap-4 text-olive"><dt>Discount</dt><dd className="tabular-nums">−{formatPrice(order.discount)}</dd></div>
              )}
              <div className="flex justify-between gap-4"><dt className="text-muted">Delivery</dt><dd className="tabular-nums">{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</dd></div>
              <div className="flex justify-between gap-4 border-t border-line pt-3 font-serif text-base"><dt>Total</dt><dd className="tabular-nums">{formatPrice(order.total)}</dd></div>
            </dl>
          </div>
        </section>
        </Reveal>

        <Reveal variant="fade-right" x={20} delay={0.06} duration={0.85} className="space-y-4 lg:col-span-4">
        <div className="space-y-4">
          <section className="border border-line bg-surface/40 p-5" aria-labelledby="order-address">
            <h3 id="order-address" className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.16em]">
              <MapPin className="h-3.5 w-3.5 text-accent" /> Delivery address
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {order.address?.firstName} {order.address?.lastName}<br />
              {order.address?.line1}<br />
              {order.address?.line2 && <>{order.address.line2}<br /></>}
              {order.address?.city}, {order.address?.postalCode}<br />
              {order.address?.country}
            </p>
            <p className="mt-2 text-[0.66rem] text-faint">{order.address?.phone}</p>
          </section>

          <section className="border border-line bg-surface/40 p-5" aria-labelledby="order-payment">
            <h3 id="order-payment" className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.16em]">
              <CreditCard className="h-3.5 w-3.5 text-accent" /> Payment
            </h3>
            <p className="mt-3 text-sm text-ink">{order.payment}</p>
            <p className="mt-1 text-[0.62rem] text-faint">Simulated transaction · no charge</p>
          </section>

          <div className="flex flex-col gap-2">
            <Link to={`/order-tracking?order=${order.id}`} className="flex h-11 items-center justify-center bg-ink text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent">
              Open live tracking
            </Link>
            <Link to="/contact" className="flex h-11 items-center justify-center border border-line text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:border-ink hover:text-ink">
              Ask about this order
            </Link>
          </div>
        </div>
        </Reveal>
      </div>
    </>
  )
}
