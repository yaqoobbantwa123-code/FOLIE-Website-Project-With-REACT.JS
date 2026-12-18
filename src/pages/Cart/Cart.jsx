import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Lock, ShoppingBag, Tag, Trash2, Truck, Heart } from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import EmptyState from '@/components/common/EmptyState'
import QuantityStepper from '@/components/common/QuantityStepper'
import BookCover from '@/components/books/BookCover'
import Price from '@/components/common/Price'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { useCart } from '@/hooks/useCart'
import { useCartStore } from '@/store/cartStore'
import { useWishlistStore } from '@/store/wishlistStore'
import { deliveryMethods } from '@/data/offers'
import { APP } from '@/config/api'
import { cn, formatPrice } from '@/utils/helpers'

export default function Cart() {
  const { items, totals, couponCode } = useCart()
  const setQuantity = useCartStore((state) => state.setQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const applyCoupon = useCartStore((state) => state.applyCoupon)
  const removeCoupon = useCartStore((state) => state.removeCoupon)
  const deliveryMethod = useCartStore((state) => state.deliveryMethod)
  const setDeliveryMethod = useCartStore((state) => state.setDeliveryMethod)
  const addWishlist = useWishlistStore((state) => state.add)
  const [code, setCode] = useState('')
  const [couponError, setCouponError] = useState('')

  const remaining = Math.max(0, APP.freeShippingThreshold - (totals.subtotal - totals.discount))

  const handleCoupon = (event) => {
    event.preventDefault()
    if (!code.trim()) return
    const result = applyCoupon(code)
    if (result.success) {
      setCouponError('')
      setCode('')
      toast.success(result.message)
    } else {
      setCouponError(result.message)
    }
  }

  const saveForLater = (item) => {
    addWishlist(item.bookId)
    removeItem(item.id)
    toast.success('Moved to your reading list.', { description: item.book.title })
  }

  return (
    <>
      <SEO title="Your bag" description="Review the books in your FOLIÉ bag and continue to checkout." noIndex />
      <PageHeader
        eyebrow="Almost yours"
        title="Your"
        italic="bag."
        description="Review your books, apply a reader offer, and choose how you would like them packed."
        breadcrumbs={[{ label: 'Bag' }]}
      >
        <Reveal variant="fade-in" y={0} delay={0.18} duration={0.75}>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-faint">
            {totals.count} {totals.count === 1 ? 'book' : 'books'}
          </p>
        </Reveal>
      </PageHeader>

      <section className="bg-paper py-12 sm:py-16">
        <div className="container-editorial">
          {items.length === 0 ? (
            <Reveal variant="scale-in" y={14} duration={0.85}>
              <EmptyState
                icon={ShoppingBag}
                title="Your bag is empty"
                description="A good book is waiting. Explore the collection, or return to your reading list."
                actionLabel="Browse the collection"
                actionTo="/shop"
                className="py-16"
              />
            </Reveal>
          ) : (
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-8">
                <Reveal variant="fade-down" y={12} duration={0.75}>
                  <div className="border border-line bg-surface/40 px-4 py-3">
                    <p className="flex items-center gap-2 text-[0.66rem] text-muted">
                      <Truck className="h-4 w-4 text-accent" />
                      {remaining > 0 ? (
                        <>Add <strong className="text-ink">{formatPrice(remaining)}</strong> more for free standard delivery.</>
                      ) : (
                        <span className="text-olive">You have unlocked complimentary standard delivery.</span>
                      )}
                    </p>
                    <div className="mt-2 h-0.5 bg-line">
                      <div
                        className="h-full bg-accent transition-all duration-700"
                        style={{ width: `${Math.min(100, ((totals.subtotal - totals.discount) / APP.freeShippingThreshold) * 100)}%` }}
                      />
                    </div>
                  </div>
                </Reveal>

                <StaggerGroup
                  key={items.map((item) => item.id).join('|')}
                 
                  className="mt-6 divide-y divide-line border-y border-line"
                  variant="fade-up"
                  stagger={0.08}
                  y={18}
                  duration={0.8}
                >
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-4 py-6 sm:gap-6">
                      <Link to={`/book/${item.book.slug}`} className="w-20 shrink-0 sm:w-28">
                        <BookCover book={item.book} showSpine={false} />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <Link to={`/book/${item.book.slug}`} className="font-serif text-xl leading-tight transition-colors hover:text-accent sm:text-2xl">
                              {item.book.title}
                            </Link>
                            <p className="mt-1 text-[0.62rem] uppercase tracking-[0.1em] text-muted">
                              {item.book.author?.name}
                            </p>
                            <p className="mt-1 text-[0.6rem] uppercase tracking-[0.1em] text-faint">
                              {item.format} · {item.book.category?.name}
                            </p>
                          </div>
                          <Price price={item.book.price * item.qty} size="md" showDiscount={false} className="shrink-0" />
                        </div>

                        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-4">
                          <QuantityStepper
                            value={item.qty}
                            onChange={(qty) => setQuantity(item.id, qty)}
                            max={Math.min(10, item.book.stock || 10)}
                            size="sm"
                            label={`Quantity for ${item.book.title}`}
                          />
                          <button
                            type="button"
                            onClick={() => saveForLater(item)}
                            className="folio-press inline-flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-faint transition-colors hover:text-accent"
                          >
                            <Heart className="h-3.5 w-3.5" /> Save for later
                          </button>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="folio-press inline-flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-faint transition-colors hover:text-danger"
                          >
                            <Trash2 className="h-3.5 w-3.5" /> Remove
                          </button>
                          <span className="ml-auto text-[0.58rem] uppercase tracking-[0.1em] text-faint">
                            {item.book.inStock ? 'In stock' : 'Unavailable'}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </StaggerGroup>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <Reveal variant="fade-up" y={16} duration={0.8}>
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.14em]">A reader offer?</p>
                    <form onSubmit={handleCoupon} className="mt-2 flex gap-2">
                      <label htmlFor="coupon" className="sr-only">Offer code</label>
                      <input
                        id="coupon"
                        value={code}
                        onChange={(event) => {
                          setCode(event.target.value)
                          setCouponError('')
                        }}
                        placeholder="Enter code"
                        className="field-boxed flex-1 uppercase"
                        autoComplete="off"
                      />
                      <button
                        type="submit"
                        className="folio-press inline-flex h-11 shrink-0 items-center gap-2 bg-ink px-4 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-paper transition-colors hover:bg-accent"
                      >
                        <Tag className="h-3.5 w-3.5" /> Apply
                      </button>
                    </form>
                    {couponError && <p className="mt-2 text-xs text-danger" role="alert">{couponError}</p>}
                    {couponCode && totals.coupon && (
                      <p className="mt-3 flex items-center gap-2 text-xs text-olive">
                        {totals.coupon.label} applied — you save {formatPrice(totals.discount)}.
                        <button type="button" onClick={removeCoupon} className="folio-press text-faint underline hover:text-danger">
                          remove
                        </button>
                      </p>
                    )}
                    <p className="mt-3 text-[0.6rem] leading-relaxed text-faint">
                      Demo codes: FOLIE10 · READMORE15 · FREEPOST · GIFT20
                    </p>
                  </Reveal>

                  <Reveal variant="fade-up" y={16} duration={0.8} delay={0.06}>
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.14em]">Delivery preference</p>
                    <div className="mt-2 space-y-1.5">
                      {deliveryMethods.map((method) => (
                        <label
                          key={method.id}
                          className={cn(
                            'folio-lift flex cursor-pointer items-center justify-between gap-3 border px-3 py-2.5 text-xs transition-colors',
                            deliveryMethod === method.id ? 'border-accent bg-accent/5' : 'border-line hover:border-faint',
                          )}
                        >
                          <span className="flex items-center gap-2">
                            <span className={cn('flex h-3 w-3 items-center justify-center rounded-full border', deliveryMethod === method.id ? 'border-accent' : 'border-line')}>
                              {deliveryMethod === method.id && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                            </span>
                            <input
                              type="radio"
                              name="cart-delivery"
                              checked={deliveryMethod === method.id}
                              onChange={() => setDeliveryMethod(method.id)}
                              className="sr-only"
                            />
                            <span>
                              <span className="block font-medium text-ink">{method.name}</span>
                              <span className="block text-[0.58rem] text-faint">{method.description}</span>
                            </span>
                          </span>
                          <span className="shrink-0 text-[0.62rem] tabular-nums text-muted">
                            {method.price === 0 ? 'Free' : formatPrice(method.price)}
                          </span>
                        </label>
                      ))}
                    </div>
                  </Reveal>
                </div>

                <Reveal variant="fade-in" y={0} delay={0.08} duration={0.75}>
                  <Link to="/shop" className="mt-8 inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">
                    <ArrowRight className="h-3.5 w-3.5 rotate-180" /> Continue browsing
                  </Link>
                </Reveal>
              </div>

              <aside className="lg:col-span-4">
                <Reveal variant="fade-left" x={28} duration={0.9} className="sticky top-28">
                  <div className="border border-line bg-surface/50 p-6">
                    <p className="eyebrow-accent">Order summary</p>
                    <h2 className="mt-2 font-serif text-2xl">The details</h2>
                    <dl className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-muted">Subtotal</dt>
                        <dd className="tabular-nums">{formatPrice(totals.subtotal)}</dd>
                      </div>
                      {totals.discount > 0 && (
                        <div className="flex items-baseline justify-between gap-4 text-olive">
                          <dt>Discount</dt>
                          <dd className="tabular-nums">−{formatPrice(totals.discount)}</dd>
                        </div>
                      )}
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-muted">Delivery</dt>
                        <dd className="tabular-nums">{totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping)}</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-muted">VAT</dt>
                        <dd className="text-[0.68rem] text-faint">Included</dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
                        <dt className="font-serif text-lg">Total</dt>
                        <dd className="font-serif text-2xl tabular-nums">{formatPrice(totals.total)}</dd>
                      </div>
                    </dl>
                    <Link
                      to="/checkout"
                      className="folio-press mt-6 flex h-12 w-full items-center justify-center gap-2 bg-ink text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-accent"
                    >
                      Proceed to checkout <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <p className="mt-4 flex items-start gap-2 text-[0.6rem] leading-relaxed text-faint">
                      <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-olive" />
                      This is a front-end demo. Checkout is simulated — no payment is taken and no card details are sent anywhere.
                    </p>
                    <div className="mt-5 border-t border-line pt-4">
                      <p className="text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-faint">Accepted in the demo</p>
                      <p className="mt-2 font-serif text-sm italic text-muted">Visa · Mastercard · Amex · Apple Pay</p>
                    </div>
                  </div>
                </Reveal>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
