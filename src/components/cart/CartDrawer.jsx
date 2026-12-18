import { Link } from 'react-router-dom'
import { ShoppingBag, Trash2, ArrowRight, TicketPercent } from 'lucide-react'
import Drawer from '@/components/common/Drawer'
import EmptyState from '@/components/common/EmptyState'
import QuantityStepper from '@/components/common/QuantityStepper'
import BookCover from '@/components/books/BookCover'
import Price from '@/components/common/Price'
import { useUIStore } from '@/store/uiStore'
import { useCart } from '@/hooks/useCart'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/utils/helpers'
import { APP } from '@/config/api'

export default function CartDrawer() {
  const open = useUIStore((state) => state.cartOpen)
  const setCartOpen = useUIStore((state) => state.setCartOpen)
  const { items, totals } = useCart()
  const setQuantity = useCartStore((state) => state.setQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const close = () => setCartOpen(false)
  const remaining = Math.max(0, APP.freeShippingThreshold - (totals.subtotal - totals.discount))

  return (
    <Drawer
      open={open}
      onClose={close}
      title="Your bag"
      eyebrow={`FOLIÉ — ${totals.count} ${totals.count === 1 ? 'book' : 'books'}`}
      size="md"
      bodyClassName="flex flex-col"
      footer={
        items.length > 0 ? (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em]">Subtotal</span>
              <span className="font-serif text-xl">{formatPrice(totals.subtotal)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="flex items-baseline justify-between text-xs text-olive">
                <span>Discount ({totals.coupon?.label})</span>
                <span>−{formatPrice(totals.discount)}</span>
              </div>
            )}
            <p className="text-[0.62rem] text-faint">Shipping and taxes calculated at checkout.</p>
            <Link
              to="/checkout"
              onClick={close}
              className="folio-press flex h-12 w-full items-center justify-center gap-2 bg-ink text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-accent"
            >
              Proceed to checkout <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/cart"
              onClick={close}
              className="folio-press flex h-11 w-full items-center justify-center border border-line text-[0.66rem] font-semibold uppercase tracking-[0.14em] transition-colors hover:border-ink"
            >
              View shopping bag
            </Link>
          </div>
        ) : null
      }
    >
      {items.length === 0 ? (
        <div className="animate-fade-up flex-1">
          <EmptyState
            icon={ShoppingBag}
            title="Your bag is empty"
            description="A good book is waiting. Explore the collection and begin your reading list."
            actionLabel="Browse the collection"
            actionTo="/shop"
            className="py-24"
            reveal={false}
          />
        </div>
      ) : (
        <div className="flex flex-1 flex-col px-6 py-6 sm:px-8">
          <div className="animate-fade-up mb-5 border border-line bg-surface/50 px-4 py-3">
            <p className="flex items-center gap-2 text-[0.64rem] font-medium text-muted">
              <TicketPercent className="h-4 w-4 text-accent" />
              {remaining > 0 ? (
                <span>
                  Add <strong className="text-ink">{formatPrice(remaining)}</strong> more for complimentary standard delivery.
                </span>
              ) : (
                <span className="text-olive">Complimentary standard delivery unlocked.</span>
              )}
            </p>
            <div className="mt-2 h-0.5 w-full bg-line">
              <div
                className="h-full bg-accent transition-all duration-700"
                style={{ width: `${Math.min(100, ((totals.subtotal - totals.discount) / APP.freeShippingThreshold) * 100)}%` }}
              />
            </div>
          </div>

          <ul
            key={items.map((item) => item.id).join('|')}
            className="animate-fade-up divide-y divide-line"
          >
            {items.map((item) => (
              <li key={item.id} className="folio-lift flex gap-4 py-5 first:pt-0">
                <Link to={`/book/${item.book.slug}`} onClick={close} className="w-16 shrink-0 sm:w-20">
                  <BookCover book={item.book} showSpine={false} />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        to={`/book/${item.book.slug}`}
                        onClick={close}
                        className="line-clamp-2 font-serif text-[0.98rem] leading-snug transition-colors hover:text-accent"
                      >
                        {item.book.title}
                      </Link>
                      <p className="mt-1 text-[0.58rem] uppercase tracking-[0.12em] text-faint">
                        {item.book.author?.name} · {item.format}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="focus-ring folio-press -mr-1 p-1 text-faint transition-colors hover:text-danger"
                      aria-label={`Remove ${item.book.title} from bag`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                    <QuantityStepper
                      value={item.qty}
                      onChange={(qty) => setQuantity(item.id, qty)}
                      max={Math.min(10, item.book.stock || 10)}
                      size="sm"
                      label={`Quantity for ${item.book.title}`}
                    />
                    <Price price={item.book.price * item.qty} size="sm" showDiscount={false} />
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {totals.discount > 0 && (
            <div className="animate-fade-up mt-4 border-t border-line pt-4">
              <p className="text-xs text-olive">
                {totals.coupon?.label} applied — you save {formatPrice(totals.discount)}.
              </p>
            </div>
          )}
        </div>
      )}
    </Drawer>
  )
}
