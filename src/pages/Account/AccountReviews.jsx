import { Link } from 'react-router-dom'
import { Star, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import EmptyState from '@/components/common/EmptyState'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import RatingStars from '@/components/common/RatingStars'
import BookCover from '@/components/books/BookCover'
import { useAccountStore } from '@/store/accountStore'
import { getBookBySlug } from '@/services/catalogService'
import { formatDate } from '@/utils/helpers'

export default function AccountReviews() {
  const reviews = useAccountStore((state) => state.reviews)
  const removeReview = useAccountStore((state) => state.removeReview)

  return (
    <>
      <SEO title="My reviews" noIndex />
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <Reveal variant="fade-up" y={12} duration={0.7}><p className="eyebrow-accent">Your reading notes</p></Reveal>
          <Reveal variant="fade-up" y={18} delay={0.06} duration={0.8}><h2 className="mt-2 font-serif text-3xl sm:text-4xl">My reviews.</h2></Reveal>
        </div>
        <Reveal variant="fade-right" x={16} delay={0.08} duration={0.75}>
          <Link to="/shop" className="folio-press link-underline text-[0.6rem] font-semibold uppercase tracking-[0.12em]">
            Find a book to review
          </Link>
        </Reveal>
      </div>

      {reviews.length === 0 ? (
        <Reveal variant="scale-in" y={14} duration={0.85}>
        <EmptyState
          icon={Star}
          title="No reviews yet"
          description="Finish a book and leave a note on its page. Your reviews will be collected here."
          actionLabel="Browse the collection"
          actionTo="/shop"
          className="py-14"
        />
        </Reveal>
      ) : (
        <StaggerGroup key={reviews.map((review) => review.id).join('|')} className="mt-6 space-y-4" variant="fade-up" stagger={0.07} y={14} duration={0.8}>
          {reviews.map((review) => {
            const book = getBookBySlug(review.bookSlug)
            return (
              <div key={review.id} className="border border-line bg-paper p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  {book && (
                    <Link to={`/book/${book.slug}`} className="w-14 shrink-0">
                      <BookCover book={book} showSpine={false} />
                    </Link>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        {book ? (
                          <Link to={`/book/${book.slug}`} className="font-serif text-xl leading-tight transition-colors hover:text-accent">
                            {book.title}
                          </Link>
                        ) : (
                          <p className="font-serif text-xl">Book unavailable</p>
                        )}
                        <p className="mt-1 text-[0.58rem] uppercase tracking-[0.1em] text-faint">
                          Reviewed {formatDate(review.date)} · {review.status}
                        </p>
                      </div>
                      <RatingStars rating={review.rating} size="sm" />
                    </div>
                    <h3 className="mt-3 font-serif text-lg">{review.title}</h3>
                    <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">{review.body}</p>
                    <div className="mt-4 flex items-center gap-4 border-t border-line pt-3">
                      {book && (
                        <Link to={`/book/${book.slug}#reviews`} className="text-[0.56rem] font-semibold uppercase tracking-[0.1em] text-accent hover:text-ink">
                          Edit on book page
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          removeReview(review.id)
                          toast.success('Review removed.')
                        }}
                        className="inline-flex items-center gap-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.1em] text-faint hover:text-danger"
                      >
                        <Trash2 className="h-3 w-3" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </StaggerGroup>
      )}

      <Reveal variant="fade-in" y={0} duration={0.7}>
      <p className="mt-6 border border-line bg-surface/40 p-4 text-[0.62rem] leading-relaxed text-faint">
        Reviews written here are stored in this browser. They are labelled as demo content and are never published to a
        server.
      </p>
      </Reveal>
    </>
  )
}
