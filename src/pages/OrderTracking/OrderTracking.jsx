import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, MapPin, Package, Search, Truck } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import BookCover from '@/components/books/BookCover'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { useAccountStore } from '@/store/accountStore'
import { getBooksByIds } from '@/services/catalogService'
import { cn, formatDate, formatPrice, isValidEmail } from '@/utils/helpers'

export default function OrderTracking() {
  const [params] = useSearchParams()
  const orders = useAccountStore((state) => state.orders)
  const [form, setForm] = useState({ order: params.get('order') || '', email: '' })
  const [error, setError] = useState('')
  const [tracked, setTracked] = useState(() => {
    const initial = params.get('order')
    return initial ? orders.find((order) => order.id.toLowerCase() === initial.toLowerCase()) || null : null
  })

  const books = useMemo(() => (tracked ? getBooksByIds(tracked.items.map((item) => item.bookId)) : []), [tracked])

  const submit = (event) => {
    event.preventDefault()
    if (!form.order.trim()) {
      setError('Enter the order number from your confirmation.')
      return
    }
    if (!isValidEmail(form.email)) {
      setError('Enter the email address used for the order.')
      return
    }
    const found = orders.find((order) => order.id.toLowerCase() === form.order.trim().toLowerCase())
    if (!found) {
      setError('No order with that number is stored in this browser. Try one of the demo numbers below.')
      setTracked(null)
      return
    }
    setError('')
    setTracked(found)
  }

  const progress = tracked
    ? tracked.status === 'Delivered'
      ? 100
      : Math.round(((tracked.timeline.filter((step) => step.done).length - 1) / (tracked.timeline.length - 1)) * 100)
    : 0

  return (
    <>
      <SEO
        title="Order tracking"
        description="Track a FOLIÉ parcel with your order number. This demo tracking page is simulated."
      />
      <PageHeader
        eyebrow="Parcels in motion"
        title="Track your"
        italic="reading."
        description="Enter the order number from your confirmation email and the address you used. Tracking is simulated in this demo."
        breadcrumbs={[{ label: 'Order tracking' }]}
      />

      <section className="bg-paper py-12 sm:py-16">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal variant="fade-left" x={26} duration={0.9}>
              <form onSubmit={submit} className="border border-line bg-surface/40 p-5 sm:p-6" noValidate>
                <p className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.16em]">
                  <Search className="h-4 w-4 text-accent" /> Find your order
                </p>
                <div className="mt-5 space-y-4">
                  <div>
                    <label htmlFor="track-order" className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Order number</label>
                    <input
                      id="track-order"
                      value={form.order}
                      onChange={(event) => {
                        setForm({ ...form, order: event.target.value })
                        setError('')
                      }}
                      placeholder="FOL-XXXXX"
                      className="field-boxed mt-1 uppercase"
                      autoComplete="off"
                    />
                  </div>
                  <div>
                    <label htmlFor="track-email" className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Email address</label>
                    <input
                      id="track-email"
                      type="email"
                      value={form.email}
                      onChange={(event) => {
                        setForm({ ...form, email: event.target.value })
                        setError('')
                      }}
                      placeholder="you@example.com"
                      className="field-boxed mt-1"
                      autoComplete="email"
                    />
                  </div>
                </div>
                {error && <p className="mt-3 text-[0.68rem] leading-relaxed text-danger" role="alert">{error}</p>}
                <button type="submit" className="folio-press mt-5 flex h-11 w-full items-center justify-center gap-2 bg-ink text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent">
                  Track my parcel <Truck className="h-3.5 w-3.5" />
                </button>
                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-[0.54rem] font-semibold uppercase tracking-[0.14em] text-faint">Demo orders to try</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {['FOL-7A2K9', 'FOL-5Q8M2'].map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          setForm({ order: id, email: 'clara.whitmore@example.com' })
                          setError('')
                          const found = orders.find((order) => order.id === id)
                          setTracked(found || null)
                        }}
                        className="folio-press border border-line px-2.5 py-1.5 font-mono text-[0.58rem] text-muted transition-colors hover:border-ink hover:text-ink"
                      >
                        {id}
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-[0.58rem] leading-relaxed text-faint">
                    Use clara.whitmore@example.com for the demo orders. No email is sent or checked against a server.
                  </p>
                </div>
              </form>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            {tracked ? (
              <Reveal key={tracked.id} variant="fade-right" x={28} duration={0.9} immediate>
                <div className="border border-line bg-paper">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-surface/40 px-5 py-4">
                    <div>
                      <p className="font-serif text-xl">{tracked.id}</p>
                      <p className="mt-1 text-[0.62rem] text-faint">Placed {formatDate(tracked.date)} · {tracked.deliveryMethod}</p>
                    </div>
                    <span className="border border-olive/40 bg-olive/5 px-2.5 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-olive">
                      {tracked.status}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="h-0.5 w-full bg-line">
                      <div className="h-full bg-accent transition-all duration-700" style={{ width: `${progress}%` }} />
                    </div>
                    <StaggerGroup
                      key={tracked.id}
                      className="mt-5 grid gap-4 sm:grid-cols-5"
                      variant="fade-up"
                      stagger={0.07}
                      y={14}
                      duration={0.75}
                      immediate
                    >
                      {tracked.timeline.map((step) => (
                        <div key={step.label}>
                          <span
                            className={cn(
                              'flex h-6 w-6 items-center justify-center rounded-full border text-[0.52rem]',
                              step.done ? 'border-accent bg-accent text-paper' : 'border-line text-faint',
                            )}
                          >
                            {step.done ? <Check className="h-3 w-3" /> : '·'}
                          </span>
                          <p className={cn('mt-2 text-[0.62rem] font-semibold leading-snug', step.done ? 'text-ink' : 'text-faint')}>{step.label}</p>
                          <p className="mt-1 text-[0.54rem] text-faint">
                            {step.date ? formatDate(step.date, { day: 'numeric', month: 'short' }) : 'Pending'}
                          </p>
                        </div>
                      ))}
                    </StaggerGroup>

                    <Reveal variant="fade-in" y={0} delay={0.1} duration={0.7} immediate>
                      <div className="mt-6 flex items-start gap-2.5 border border-line bg-surface/40 p-3.5 text-[0.68rem] leading-relaxed text-muted">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <p>
                          Delivering to {tracked.address?.firstName} {tracked.address?.lastName}, {tracked.address?.line1},{' '}
                          {tracked.address?.city}, {tracked.address?.country}. Tracking number {tracked.trackingNumber}.
                        </p>
                      </div>
                    </Reveal>
                  </div>

                  <div className="border-t border-line px-5 py-4">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-faint">In this parcel</p>
                      <p className="text-[0.7rem] tabular-nums">{formatPrice(tracked.total)}</p>
                    </div>
                    <StaggerGroup
                      key={books.map((book) => book.id).join('|')}
                      className="mt-3 flex flex-wrap items-center gap-2"
                      variant="scale-in"
                      stagger={0.05}
                      y={8}
                      duration={0.7}
                      immediate
                    >
                      {books.map((book) => (
                        <Link key={book.id} to={`/book/${book.slug}`} className="w-10" title={book.title}>
                          <BookCover book={book} showSpine={false} />
                        </Link>
                      ))}
                      <Link to={`/account/orders/${tracked.id}`} className="ml-auto text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-accent hover:text-ink">
                        Full order details
                      </Link>
                    </StaggerGroup>
                  </div>
                </div>
              </Reveal>
            ) : (
              <Reveal variant="scale-in" y={16} duration={0.85} immediate>
                <div className="flex h-full flex-col justify-center border border-dashed border-line bg-surface/30 p-8 text-center">
                  <Package className="mx-auto h-10 w-10 text-faint" strokeWidth={1.2} />
                  <h2 className="mt-4 font-serif text-2xl">Your parcel will appear here.</h2>
                  <p className="mx-auto mt-3 max-w-sm text-[0.82rem] leading-relaxed text-muted">
                    Enter an order number and email to see its journey from our Dublin reading room to your door. This is
                    a simulated tracking page — no courier is involved.
                  </p>
                  <p className="mt-5 text-[0.58rem] uppercase tracking-[0.14em] text-faint">
                    Packed by hand · Tracked worldwide
                  </p>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
