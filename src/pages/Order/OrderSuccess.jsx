import { Link, useLocation, useParams } from 'react-router-dom'
import { ArrowRight, Check, Mail, MapPin, Package, Truck } from 'lucide-react'
import SEO from '@/components/common/SEO'
import BookCover from '@/components/books/BookCover'
import EmptyState from '@/components/common/EmptyState'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { useAccountStore } from '@/store/accountStore'
import { getBooksByIds } from '@/services/catalogService'
import { formatPrice } from '@/utils/helpers'

export default function OrderSuccess() {
  const { orderId } = useParams()
  const location = useLocation()
  const orders = useAccountStore((state) => state.orders)
  const order = location.state?.order || orders.find((entry) => entry.id === orderId)

  if (!order) {
    return (
      <>
        <SEO title="Order confirmation" noIndex />
        <section className="bg-paper py-20">
          <div className="container-editorial">
            <Reveal variant="scale-in" y={14} duration={0.85} immediate>
              <EmptyState
                icon={Package}
                title="We cannot find that confirmation"
                description="The order may have been placed in another browser session. Sign in to see your saved orders, or track a parcel with its number."
                actionLabel="Track an order"
                actionTo="/order-tracking"
                className="py-10"
              />
            </Reveal>
          </div>
        </section>
      </>
    )
  }

  const books = getBooksByIds(order.items.map((item) => item.bookId))

  return (
    <>
      <SEO title="Thank you — order confirmed" noIndex />
      <section className="border-b border-line bg-surface/40 py-12 sm:py-16 lg:py-20">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <Reveal variant="scale-in" y={16} duration={0.9} immediate>
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-olive/40 bg-olive/10 text-olive">
                  <Check className="h-6 w-6" />
                </span>
                <p className="eyebrow-accent">Order confirmed · demo</p>
              </div>
            </Reveal>
            <Reveal variant="fade-up" y={22} delay={0.07} duration={0.9} immediate>
              <h1 className="mt-6 text-balance font-serif text-[2.8rem] leading-[0.98] tracking-[-0.025em] sm:text-[4rem]">
                Thank you. <em className="italic text-accent">Your books are on their way.</em>
              </h1>
            </Reveal>
            <Reveal variant="fade-in" y={0} delay={0.14} duration={0.85} immediate>
              <p className="mt-5 max-w-xl text-pretty text-sm leading-relaxed text-muted sm:text-base">
                This is a simulated order — no payment was taken and no parcel will be dispatched. In a live store you
                would receive a confirmation email within a few minutes.
              </p>
            </Reveal>
          </div>

          <StaggerGroup
            key={order.id}
            className="mt-10 grid max-w-4xl gap-4 sm:grid-cols-3"
            variant="scale-in"
            stagger={0.08}
            y={12}
            duration={0.8}
            immediate
          >
            {[
              { label: 'Order number', value: order.id },
              { label: 'Total (simulated)', value: formatPrice(order.total) },
              { label: 'Delivery', value: order.deliveryMethod },
            ].map((item) => (
              <div key={item.label} className="border border-line bg-paper px-4 py-3.5">
                <p className="text-[0.52rem] font-semibold uppercase tracking-[0.16em] text-faint">{item.label}</p>
                <p className="mt-1.5 font-serif text-lg leading-tight">{item.value}</p>
              </div>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-paper py-12 sm:py-16">
        <div className="container-editorial grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Reveal variant="fade-down" y={12} duration={0.75}>
              <div className="flex items-center justify-between border-b border-line pb-4">
                <h2 className="text-[0.62rem] font-semibold uppercase tracking-[0.16em]">Your books</h2>
                <span className="text-[0.58rem] uppercase tracking-[0.12em] text-faint">
                  {order.items.reduce((sum, item) => sum + item.qty, 0)} copies
                </span>
              </div>
            </Reveal>
            <StaggerGroup
              key={order.items.map((item) => item.bookId).join('|')}
              className="divide-y divide-line"
              variant="fade-up"
              stagger={0.06}
              y={14}
              duration={0.75}
            >
              {order.items.map((item, index) => {
                const book = books[index]
                if (!book) return null
                return (
                  <div key={`${item.bookId}-${index}`} className="flex items-center gap-4 py-4">
                    <Link to={`/book/${book.slug}`} className="w-12 shrink-0">
                      <BookCover book={book} showSpine={false} />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link to={`/book/${book.slug}`} className="font-serif text-lg leading-tight hover:text-accent">{book.title}</Link>
                      <p className="mt-1 text-[0.58rem] uppercase tracking-[0.1em] text-faint">{book.author?.name} · {item.format || book.formats?.[0]}</p>
                    </div>
                    <span className="text-[0.72rem] tabular-nums">{formatPrice(item.price * item.qty)}</span>
                  </div>
                )
              })}
            </StaggerGroup>

            <Reveal variant="fade-up" y={16} duration={0.8}>
              <div className="mt-6 border border-line bg-surface/40 p-5">
                <p className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.14em]">
                  <Truck className="h-4 w-4 text-accent" /> What happens next
                </p>
                <ol className="mt-4 space-y-3 text-[0.76rem] text-muted">
                  <li className="flex gap-3"><span className="font-serif text-accent">01</span> A confirmation would arrive by email, with your receipt and order number.</li>
                  <li className="flex gap-3"><span className="font-serif text-accent">02</span> Your books would be wrapped plastic-free in Dublin and dispatched within one working day.</li>
                  <li className="flex gap-3"><span className="font-serif text-accent">03</span> A tracking link would follow, and your parcel would arrive in 3–5 working days.</li>
                </ol>
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-4">
            <Reveal variant="fade-left" x={28} duration={0.9}>
              <div className="border border-line bg-surface/50 p-5">
                <h2 className="text-[0.6rem] font-semibold uppercase tracking-[0.16em]">Order summary</h2>
                <dl className="mt-4 space-y-2.5 border-t border-line pt-4 text-[0.74rem]">
                  <div className="flex justify-between gap-3"><dt className="text-muted">Subtotal</dt><dd className="tabular-nums">{formatPrice(order.subtotal)}</dd></div>
                  {order.discount > 0 && <div className="flex justify-between gap-3 text-olive"><dt>Discount</dt><dd className="tabular-nums">−{formatPrice(order.discount)}</dd></div>}
                  <div className="flex justify-between gap-3"><dt className="text-muted">Delivery</dt><dd className="tabular-nums">{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</dd></div>
                  <div className="flex justify-between gap-3 border-t border-line pt-3 font-serif text-base"><dt>Total</dt><dd className="tabular-nums">{formatPrice(order.total)}</dd></div>
                </dl>

                <div className="mt-5 border-t border-line pt-4">
                  <p className="inline-flex items-center gap-2 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">
                    <MapPin className="h-3.5 w-3.5 text-accent" /> Delivering to
                  </p>
                  <p className="mt-2 text-[0.72rem] leading-relaxed text-muted">
                    {order.address?.firstName} {order.address?.lastName}<br />
                    {order.address?.line1}<br />
                    {order.address?.city}, {order.address?.postalCode}<br />
                    {order.address?.country}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal variant="fade-left" x={22} delay={0.06} duration={0.85}>
              <div className="mt-4 border border-line bg-paper p-5">
                <p className="inline-flex items-center gap-2 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">
                  <Mail className="h-3.5 w-3.5 text-accent" /> A note from the reading room
                </p>
                <p className="mt-2 font-serif text-sm italic leading-relaxed text-muted">
                  “Thank you for reading with us. Every parcel is packed by hand, with a bookmark and a note from the
                  bookseller who prepared it.”
                </p>
              </div>
            </Reveal>

            <Reveal variant="fade-up" y={14} delay={0.1} duration={0.8}>
              <div className="mt-4 flex flex-col gap-2">
                <Link to={`/order-tracking?order=${order.id}`} className="folio-press flex h-11 items-center justify-center gap-2 bg-ink text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent">
                  Track this order <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link to="/shop" className="folio-press flex h-11 items-center justify-center border border-line text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:border-ink hover:text-ink">
                  Continue browsing
                </Link>
                <Link to="/account/orders" className="folio-press flex h-11 items-center justify-center text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-faint transition-colors hover:text-ink">
                  View all orders
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  )
}
