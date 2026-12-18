import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, A11y } from 'swiper/modules'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import 'swiper/css'
import BookCard from './BookCard'
import Reveal from '@/components/common/Reveal'
import { cn } from '@/utils/helpers'

export default function BookCarousel({ books = [], className, slides = 4, dark = false }) {
  const swiperRef = useRef(null)

  return (
    <Reveal variant="fade-up" y={20} duration={0.9} className={cn('relative', className)}>
      <div className="mb-6 flex items-center justify-end gap-2">
        <button
          type="button"
          aria-label="Previous books"
          onClick={() => swiperRef.current?.slidePrev()}
          className={cn(
            'folio-press focus-ring flex h-10 w-10 items-center justify-center rounded-full border transition-[color,background-color,border-color,transform] duration-300',
            dark
              ? 'border-paper/25 text-paper hover:border-paper hover:bg-paper hover:text-ink'
              : 'border-line text-ink hover:border-ink hover:bg-ink hover:text-paper',
          )}
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Next books"
          onClick={() => swiperRef.current?.slideNext()}
          className={cn(
            'folio-press focus-ring flex h-10 w-10 items-center justify-center rounded-full border transition-[color,background-color,border-color,transform] duration-300',
            dark
              ? 'border-paper/25 text-paper hover:border-paper hover:bg-paper hover:text-ink'
              : 'border-line text-ink hover:border-ink hover:bg-ink hover:text-paper',
          )}
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      <Swiper
        modules={[Navigation, A11y]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper
        }}
        spaceBetween={20}
        slidesPerView={1.25}
        breakpoints={{
          480: { slidesPerView: 1.8, spaceBetween: 20 },
          640: { slidesPerView: 2.2, spaceBetween: 24 },
          1024: { slidesPerView: Math.min(slides, 3), spaceBetween: 26 },
          1280: { slidesPerView: slides, spaceBetween: 28 },
        }}
        className="!overflow-visible"
      >
        {books.map((book) => (
          <SwiperSlide key={book.id} className="h-auto pb-2">
            <BookCard book={book} reveal={false} />
          </SwiperSlide>
        ))}
      </Swiper>
    </Reveal>
  )
}