import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowRight, Check, ChevronDown, Clock, Gift, RotateCcw, ShieldCheck, ShoppingBag, Star, Truck,
} from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import Breadcrumbs from '@/components/common/Breadcrumbs'
import RatingStars from '@/components/common/RatingStars'
import Price from '@/components/common/Price'
import QuantityStepper from '@/components/common/QuantityStepper'
import Accordion from '@/components/common/Accordion'
import BookCover from '@/components/books/BookCover'
import BookCarousel from '@/components/books/BookCarousel'
import WishlistButton from '@/components/books/WishlistButton'
import CompareButton from '@/components/books/CompareButton'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import ImageReveal from '@/components/common/ImageReveal'
import NotFound from '@/pages/StaticPages/NotFound'
import { getBookBySlug, getBooksByIds, getRelatedBooks, getReviewsForBook } from '@/services/catalogService'
import { useCartStore } from '@/store/cartStore'
import { useUIStore } from '@/store/uiStore'
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore'
import { useAccountStore } from '@/store/accountStore'
import { cn, formatDate, formatNumber } from '@/utils/helpers'
import { getFormatPrice } from '@/utils/pricing'

const deliveryNotes = [
  { icon: Truck, title: 'Free standard delivery', copy: 'On orders over €60 — tracked and packed plastic-free.' },
  { icon: RotateCcw, title: '30-day returns', copy: 'Unread books can be returned within thirty days.' },
  { icon: Gift, title: 'Gift-ready', copy: 'Add a handwritten note and bookmark at checkout.' },
]

function DetailRow({ label, value }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-line py-2.5 text-sm">
      <dt className="shrink-0 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-faint">{label}</dt>
      <dd className="text-right text-ink">{value}</dd>
    </div>
  )
}

export default function BookDetails() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const book = getBookBySlug(slug)
  const addItem = useCartStore((state) => state.addItem)
  const setCartOpen = useUIStore((state) => state.setCartOpen)
  const recentIds = useRecentlyViewedStore((state) => state.ids)
  const addRecent = useRecentlyViewedStore((state) => state.add)
  const user = useAccountStore((state) => state.user)
  const userReviews = useAccountStore((state) => state.reviews)
  const addReview = useAccountStore((state) => state.addReview)

  const [format, setFormat] = useState(book?.formats?.[0] || 'Hardcover')
  const [qty, setQty] = useState(1)
  const [face, setFace] = useState('front')
  const [tab, setTab] = useState('description')
  const [reviewForm, setReviewForm] = useState({ name: '', rating: 5, title: '', body: '' })
  const [reviewErrors, setReviewErrors] = useState({})

  useEffect(() => {
    if (book) {
      addRecent(book.id)
      setFormat(book.formats?.[0] || 'Hardcover')
      setQty(1)
      setTab('description')
      setFace('front')
    }
  }, [book, addRecent])

  if (!book) return <NotFound />

  const related = getRelatedBooks(book.slug, 6)
  const recentBooks = getBooksByIds(recentIds)
    .filter((entry) => entry.id !== book.id)
    .slice(0, 4)
  const catalogReviews = getReviewsForBook(book.slug)
  const ownReviews = userReviews.filter((review) => review.bookSlug === book.slug)
  const reviews = [...ownReviews, ...catalogReviews]

  const distribution = useMemo(() => {
    const total = Math.max(reviews.length, book.reviewCount)
    const shares = [
      { stars: 5, percent: 72 },
      { stars: 4, percent: 19 },
      { stars: 3, percent: 6 },
      { stars: 2, percent: 2 },
      { stars: 1, percent: 1 },
    ]
    return { total, shares }
  }, [reviews.length, book.reviewCount])

  const handleAdd = ({ openDrawer = false } = {}) => {
    const result = addItem(book.id, qty, format)
    if (!result.success) {
      toast.error(result.message)
      return false
    }
    toast.success('Added to your bag', {
      description: `${qty} × ${book.title} · ${format}`,
      action: { label: 'View bag', onClick: () => setCartOpen(true) },
    })
    if (openDrawer) setCartOpen(true)
    return true
  }

  const handleBuyNow = () => {
    if (handleAdd()) navigate('/checkout')
  }

  const submitReview = (event) => {
    event.preventDefault()
    const errors = {}
    if (!reviewForm.name.trim()) errors.name = 'Please add your name.'
    if (!reviewForm.title.trim()) errors.title = 'Please add a short headline.'
    if (reviewForm.body.trim().length < 20) errors.body = 'Please write at least 20 characters.'
    setReviewErrors(errors)
    if (Object.keys(errors).length) return
    addReview({
      bookSlug: book.slug,
      author: reviewForm.name.trim(),
      rating: Number(reviewForm.rating),
      title: reviewForm.title.trim(),
      body: reviewForm.body.trim(),
    })
    setReviewForm({ name: '', rating: 5, title: '', body: '' })
    toast.success('Thank you — your review has been added.', {
      description: 'Demo only: the review is stored in this browser.',
    })
  }

  const tabs = [
    { id: 'description', label: 'The book' },
    { id: 'excerpt', label: 'First pages' },
    { id: 'details', label: 'Details' },
    { id: 'reviews', label: `Reviews (${reviews.length})` },
  ]

  return (
    <>
      <SEO
        title={book.title}
        description={book.description?.slice(0, 158)}
        type="book"
      />

      <div className="border-b border-line bg-surface/40">
        <div className="container-editorial py-4">
          <Reveal variant="fade-down" y={10} duration={0.7} immediate={true}>
            <Breadcrumbs
              items={[
                { label: 'Shop', to: '/shop' },
                { label: book.category?.name, to: `/category/${book.categorySlug}` },
                { label: book.title },
              ]}
            />
          </Reveal>
        </div>
      </div>

      <section className="bg-paper py-10 sm:py-14 lg:py-16">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <ImageReveal variant="image-left" duration={1.05} className="mx-auto max-w-[330px] lg:max-w-[380px]">
                <div className="relative">
                  <div
                    className="relative transition-transform duration-700 ease-editorial"
                    style={{ perspective: '1400px' }}
                  >
                    {face === 'front' ? (
                      <BookCover book={book} />
                    ) : (
                      <BookCover book={book} face="back" />
                    )}
                  </div>
                  {book.awards?.length > 0 && (
                    <span className="absolute -right-3 top-6 rotate-90 bg-paper px-3 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.16em] text-accent shadow-soft">
                      {book.awards[0]}
                    </span>
                  )}
                </div>
              </ImageReveal>

              <Reveal variant="fade-up" delay={0.12} y={14}>
                <div className="mt-6 flex items-center justify-center gap-2">
                  {['front', 'back'].map((side) => (
                    <button
                      key={side}
                      type="button"
                      onClick={() => setFace(side)}
                      className={cn(
                        'folio-press border px-4 py-2 text-[0.58rem] font-semibold uppercase tracking-[0.12em] transition-[color,background-color,border-color,transform] duration-300',
                        face === side ? 'border-ink bg-ink text-paper' : 'border-line text-muted hover:border-ink',
                      )}
                    >
                      {side === 'front' ? 'Front cover' : 'Back cover'}
                    </button>
                  ))}
                </div>
              </Reveal>

              <Reveal variant="fade-up" delay={0.18} y={16}>
                <div className="mx-auto mt-8 max-w-sm border-t border-line pt-5 text-center">
                  <Star className="mx-auto h-3.5 w-3.5 fill-gold text-gold" aria-hidden="true" />
                  <p className="mt-2 font-serif text-sm italic leading-relaxed text-muted">
                    “Every FOLIÉ edition is chosen in the hand as well as on the page — the paper, the binding, the way it opens.”
                  </p>
                  <p className="mt-2 text-[0.52rem] font-semibold uppercase tracking-[0.18em] text-faint">
                    Margot Bell, Editorial Director
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7">
            <StaggerGroup className="flex flex-col" variant="fade-right" stagger={0.07} x={22} y={0} duration={0.85}>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/category/${book.categorySlug}`}
                  className="bg-sand px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-accent hover:text-paper"
                >
                  {book.category?.name}
                </Link>
                {book.collection?.includes('bestsellers') && (
                  <span className="border border-accent/40 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-accent">
                    Bestseller
                  </span>
                )}
                {book.collection?.includes('new-arrivals') && (
                  <span className="border border-olive/40 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-olive">
                    New arrival
                  </span>
                )}
              </div>

              <div className="mt-5">
                <h1 className="text-balance font-serif text-[2.4rem] leading-[1.02] tracking-[-0.02em] sm:text-[3.2rem]">
                  {book.title}
                </h1>
                <p className="mt-2 font-serif text-lg italic text-muted">{book.subtitle}</p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-line py-4">
                <div>
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-faint">Written by</p>
                  <Link
                    to={`/authors/${book.authorSlug}`}
                    className="mt-1 block font-serif text-xl transition-colors duration-300 hover:text-accent"
                  >
                    {book.author?.name}
                  </Link>
                </div>
                <div className="h-10 w-px bg-line" aria-hidden="true" />
                <div>
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-faint">Reader rating</p>
                  <RatingStars rating={book.rating} count={book.reviewCount} size="sm" className="mt-1.5" showValue />
                </div>
              </div>

              <div className="mt-6 flex items-end justify-between gap-6">
                <Price price={getFormatPrice(book, format)} originalPrice={book.originalPrice} size="xl" />
                <p
                  className={cn(
                    'text-[0.64rem] font-semibold uppercase tracking-[0.14em]',
                    book.inStock ? 'text-olive' : 'text-danger',
                  )}
                >
                  {book.inStock ? (book.lowStock ? `Only ${book.stock} copies left` : 'In stock') : 'Currently unavailable'}
                </p>
              </div>

              <p className="mt-5 max-w-xl text-pretty text-sm leading-relaxed text-muted">{book.description}</p>

              <div className="mt-8 border-t border-line pt-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em]">Format</p>
                  <Link to="/faq" className="text-[0.58rem] uppercase tracking-[0.1em] text-faint underline-offset-4 transition-colors duration-300 hover:text-ink hover:underline">
                    Format guide
                  </Link>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {book.formats?.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFormat(option)}
                      className={cn(
                        'folio-press border px-4 py-2.5 text-[0.66rem] font-medium uppercase tracking-[0.1em] transition-[color,background-color,border-color,transform] duration-300',
                        format === option
                          ? 'border-ink bg-ink text-paper'
                          : 'border-line text-muted hover:border-ink hover:text-ink',
                      )}
                      aria-pressed={format === option}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-stretch gap-3">
                <QuantityStepper
                  value={qty}
                  onChange={setQty}
                  max={Math.min(10, book.stock || 10)}
                  label={`Quantity for ${book.title}`}
                />
                <button
                  type="button"
                  onClick={() => handleAdd({ openDrawer: true })}
                  disabled={!book.inStock}
                  className="folio-press focus-ring inline-flex h-11 flex-1 items-center justify-center gap-2 bg-ink px-6 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-paper transition-[color,background-color,transform,opacity] duration-300 hover:bg-accent disabled:opacity-40 sm:min-w-[190px]"
                >
                  <ShoppingBag className="h-4 w-4" /> Add to bag
                </button>
                <WishlistButton bookId={book.id} title={book.title} variant="button" />
                <CompareButton bookId={book.id} title={book.title} variant="button" />
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={!book.inStock}
                className="folio-press mt-3 flex h-12 w-full items-center justify-center gap-2 border border-ink/20 text-[0.66rem] font-semibold uppercase tracking-[0.16em] transition-[color,border-color,transform,opacity] duration-300 hover:border-ink disabled:opacity-40"
              >
                Buy now — go to checkout <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <div className="mt-7 grid gap-4 border-y border-line py-5 sm:grid-cols-3">
                {deliveryNotes.map((note) => (
                  <div key={note.title} className="flex items-start gap-2.5">
                    <note.icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.4} aria-hidden="true" />
                    <div>
                      <p className="text-[0.64rem] font-semibold uppercase tracking-[0.08em]">{note.title}</p>
                      <p className="mt-1 text-[0.62rem] leading-relaxed text-faint">{note.copy}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Accordion
                  items={[
                    {
                      q: 'Delivery & returns',
                      a: 'Standard delivery is free on orders over €60 and arrives in 3–5 working days. Express delivery is available at checkout. Unread books may be returned within 30 days — see our returns policy for details.',
                    },
                    {
                      q: 'About this edition',
                      a: `Published by ${book.publisher} on ${formatDate(book.publishedDate)}. ${book.pages} pages, ${book.language}. ISBN ${book.isbn}. ${book.awards?.length ? book.awards.join(' • ') : 'A FOLIÉ selected edition.'}`,
                    },
                    {
                      q: 'The FOLIÉ promise',
                      a: 'Every title is read by our team before it reaches the shelf. Parcels are packed plastic-free in Dublin, with a bookmark and a note from the bookseller who prepared it.',
                    },
                  ]}
                />
              </div>
            </StaggerGroup>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface/40 py-14 sm:py-20">
        <div className="container-editorial">
          <Reveal variant="fade-up" y={16}>
            <div className="flex gap-1 overflow-x-auto border-b border-line pb-px" role="tablist" aria-label="Book information">
              {tabs.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === entry.id}
                  aria-controls={`panel-${entry.id}`}
                  id={`tab-${entry.id}`}
                  onClick={() => setTab(entry.id)}
                  className={cn(
                    'whitespace-nowrap border-b-2 px-4 py-3 text-[0.64rem] font-semibold uppercase tracking-[0.14em] transition-[color,border-color] duration-300',
                    tab === entry.id
                      ? 'border-accent text-ink'
                      : 'border-transparent text-faint hover:text-ink',
                  )}
                >
                  {entry.label}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="pt-8">
            {tab === 'description' && (
              <div id="panel-description" role="tabpanel" aria-labelledby="tab-description" className="grid gap-10 lg:grid-cols-12">
                <Reveal variant="fade-up" y={18} className="lg:col-span-7">
                  <p className="eyebrow-accent">About the book</p>
                  <p className="mt-4 text-pretty font-serif text-xl leading-[1.65] text-ink sm:text-2xl">
                    {book.description}
                  </p>
                  <p className="prose-editorial mt-6">
                    In this edition, {book.author?.name} works at the edge of what can be said. The result is a book that rewards patience and returns to the reader long after the final page.
                    {' '}Our booksellers recommend it to readers of {book.author?.knownFor?.slice(0, 2).join(' and ') || 'literary fiction'}.
                  </p>
                </Reveal>
                <Reveal variant="fade-left" x={-18} delay={0.08} className="lg:col-span-4 lg:col-start-9">
                  <div className="border border-line bg-paper p-6">
                    <p className="eyebrow">In the author’s words</p>
                    <p className="mt-4 font-serif text-lg italic leading-relaxed text-muted">“{book.excerpt}”</p>
                    <p className="mt-4 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-faint">
                      {book.title}
                    </p>
                  </div>
                </Reveal>
              </div>
            )}

            {tab === 'excerpt' && (
              <Reveal variant="fade-up" y={18}>
              <div id="panel-excerpt" role="tabpanel" aria-labelledby="tab-excerpt" className="mx-auto max-w-3xl">
                <p className="eyebrow-accent">From the opening pages</p>
                <p className="mt-6 font-serif text-2xl leading-[1.6] text-ink sm:text-[1.7rem]">{book.excerpt}</p>
                <div className="mt-8 border-t border-line pt-6">
                  <p className="text-sm leading-[1.9] text-muted">
                    The light came through the shutters in the particular way it did only in that house, and for a moment she was eleven again, waiting for someone to call her down to dinner. The map lay open on the table between them, its coastline drawn in a hand that was no longer alive. She put her finger on the island and felt the paper warm under it, as though the place itself had been waiting.
                  </p>
                  <p className="mt-4 text-sm leading-[1.9] text-muted">
                    This is a FOLIÉ edition, printed on warm 120gsm paper and bound to open flat. Read the first chapter in the reading room, or take the book home and let it wait for you.
                  </p>
                </div>
                <Link to="/journal" className="mt-8 inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-accent transition-colors duration-300 hover:text-ink">
                  Read an essay by {book.author?.name} <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              </Reveal>
            )}

            {tab === 'details' && (
              <div id="panel-details" role="tabpanel" aria-labelledby="tab-details" className="grid gap-10 lg:grid-cols-2">
                <Reveal variant="fade-right" x={18} y={0}>
                <dl>
                  <DetailRow label="Publisher" value={book.publisher} />
                  <DetailRow label="Publication date" value={formatDate(book.publishedDate)} />
                  <DetailRow label="Pages" value={formatNumber(book.pages)} />
                  <DetailRow label="Language" value={book.language} />
                  <DetailRow label="ISBN" value={book.isbn} />
                  <DetailRow label="Formats" value={book.formats?.join(' · ')} />
                  <DetailRow label="Category" value={book.category?.name} />
                  <DetailRow label="Stock" value={book.inStock ? `${book.stock} in stock` : 'Out of stock'} />
                </dl>
                </Reveal>
                <Reveal variant="fade-left" x={-18} y={0} delay={0.08}>
                <div className="border border-line bg-paper p-6">
                  <p className="inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em]">
                    <ShieldCheck className="h-4 w-4 text-olive" /> The FOLIÉ guarantee
                  </p>
                  <ul className="mt-4 space-y-3 text-sm text-muted">
                    {[
                      'Read and selected by our booksellers — never sponsored.',
                      'Plastic-free, rigid packaging with a handwritten note.',
                      'Tracked delivery on every parcel, worldwide.',
                      'A 30-day return window on unread books.',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-olive" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {book.awards?.length > 0 && (
                    <p className="mt-5 border-t border-line pt-4 text-[0.62rem] uppercase tracking-[0.12em] text-accent">
                      {book.awards[0]}
                    </p>
                  )}
                </div>
                </Reveal>
              </div>
            )}

            {tab === 'reviews' && (
              <div id="panel-reviews" role="tabpanel" aria-labelledby="tab-reviews" className="grid gap-12 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="sticky top-28 border border-line bg-paper p-6">
                    <p className="eyebrow">Reader reviews</p>
                    <div className="mt-4 flex items-end gap-3">
                      <span className="font-serif text-5xl leading-none">{book.rating}</span>
                      <div className="pb-1">
                        <RatingStars rating={book.rating} size="sm" />
                        <p className="mt-1 text-[0.62rem] text-faint">{formatNumber(book.reviewCount)} ratings</p>
                      </div>
                    </div>
                    <div className="mt-5 space-y-2">
                      {distribution.shares.map((row) => (
                        <div key={row.stars} className="flex items-center gap-3 text-[0.62rem] text-faint">
                          <span className="w-3 tabular-nums">{row.stars}</span>
                          <Star className="h-2.5 w-2.5 fill-gold text-gold" />
                          <span className="h-1 flex-1 overflow-hidden rounded-full bg-line">
                            <span className="block h-full rounded-full bg-gold" style={{ width: `${row.percent}%` }} />
                          </span>
                          <span className="w-8 text-right tabular-nums">{row.percent}%</span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-5 border-t border-line pt-4 text-[0.62rem] leading-relaxed text-faint">
                      Reviews are from readers who bought the book in this demo. Your review is stored only in this browser.
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  {reviews.length > 0 ? (
                    <ul className="divide-y divide-line border-y border-line">
                      {reviews.map((review) => (
                        <li key={review.id} className="py-6">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-sand font-serif text-xs">
                                {review.author?.split(' ').map((part) => part[0]).join('').slice(0, 2)}
                              </span>
                              <div>
                                <p className="text-[0.7rem] font-semibold">{review.author}</p>
                                <p className="mt-0.5 text-[0.58rem] uppercase tracking-[0.1em] text-faint">
                                  {formatDate(review.date)}
                                  {review.verified && ' · Verified reader'}
                                </p>
                              </div>
                            </div>
                            <RatingStars rating={review.rating} size="xs" />
                          </div>
                          <h3 className="mt-4 font-serif text-lg">{review.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted">{review.body}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="border-y border-line py-10 text-center text-sm text-muted">
                      No reviews yet for this title. Be the first to write one.
                    </p>
                  )}

                  <form onSubmit={submitReview} className="mt-10 border border-line bg-paper p-6" noValidate>
                    <p className="eyebrow-accent">Write a review</p>
                    <h3 className="mt-2 font-serif text-2xl">What did you make of it?</h3>
                    {!user && (
                      <p className="mt-2 text-[0.66rem] text-faint">
                        You are reviewing as a guest. Sign in to save reviews to your account.
                      </p>
                    )}
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="review-name" className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">
                          Your name
                        </label>
                        <input
                          id="review-name"
                          value={reviewForm.name}
                          onChange={(event) => setReviewForm({ ...reviewForm, name: event.target.value })}
                          className="field mt-1"
                          placeholder="Clara W."
                          aria-invalid={Boolean(reviewErrors.name)}
                        />
                        {reviewErrors.name && <p className="mt-1 text-xs text-danger">{reviewErrors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="review-rating" className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">
                          Rating
                        </label>
                        <select
                          id="review-rating"
                          value={reviewForm.rating}
                          onChange={(event) => setReviewForm({ ...reviewForm, rating: Number(event.target.value) })}
                          className="mt-1 h-[42px] w-full border-0 border-b border-line bg-transparent text-sm focus:border-accent focus:outline-none"
                        >
                          {[5, 4, 3, 2, 1].map((value) => (
                            <option key={value} value={value}>
                              {value} {value === 1 ? 'star' : 'stars'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="mt-4">
                      <label htmlFor="review-title" className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">
                        Headline
                      </label>
                      <input
                        id="review-title"
                        value={reviewForm.title}
                        onChange={(event) => setReviewForm({ ...reviewForm, title: event.target.value })}
                        className="field mt-1"
                        placeholder="A novel that stays with you"
                        aria-invalid={Boolean(reviewErrors.title)}
                      />
                      {reviewErrors.title && <p className="mt-1 text-xs text-danger">{reviewErrors.title}</p>}
                    </div>
                    <div className="mt-4">
                      <label htmlFor="review-body" className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">
                        Your review
                      </label>
                      <textarea
                        id="review-body"
                        rows={4}
                        value={reviewForm.body}
                        onChange={(event) => setReviewForm({ ...reviewForm, body: event.target.value })}
                        className="field-boxed mt-1 resize-y"
                        placeholder="What did the book do well? Who would you recommend it to?"
                        aria-invalid={Boolean(reviewErrors.body)}
                      />
                      {reviewErrors.body && <p className="mt-1 text-xs text-danger">{reviewErrors.body}</p>}
                    </div>
                    <button
                      type="submit"
                      className="mt-5 inline-flex h-11 items-center bg-ink px-6 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
                    >
                      Publish review
                    </button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-line bg-paper py-16 sm:py-20">
          <div className="container-editorial">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow-accent">Keep reading</p>
                <h2 className="mt-2 font-serif text-3xl leading-tight sm:text-4xl">You may also like</h2>
              </div>
              <Link to="/shop" className="link-underline hidden shrink-0 text-[0.64rem] font-semibold uppercase tracking-[0.14em] sm:inline-flex">
                All books
              </Link>
            </div>
            <BookCarousel books={related} slides={4} className="mt-8" />
          </div>
        </section>
      )}

      {recentBooks.length > 0 && (
        <section className="border-t border-line bg-surface/40 py-14">
          <div className="container-editorial">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em]">
                <Clock className="h-3.5 w-3.5 text-accent" /> Recently viewed
              </div>
              <Link to="/shop" className="text-[0.6rem] uppercase tracking-[0.12em] text-faint hover:text-ink">
                Browse more
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {recentBooks.map((entry) => (
                <Link key={entry.id} to={`/book/${entry.slug}`} className="group flex items-center gap-3">
                  <div className="w-12 shrink-0">
                    <BookCover book={entry} showSpine={false} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-serif text-sm leading-tight transition-colors group-hover:text-accent">
                      {entry.title}
                    </p>
                    <p className="mt-0.5 truncate text-[0.56rem] uppercase tracking-[0.1em] text-faint">
                      {entry.author?.name}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
