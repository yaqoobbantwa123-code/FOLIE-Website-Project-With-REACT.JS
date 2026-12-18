import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Star } from 'lucide-react'
import { useEditorialParallax } from '@/hooks/useCinematicScroll'
import BookCover from '@/components/books/BookCover'
import RatingStars from '@/components/common/RatingStars'
import { getBookBySlug } from '@/services/catalogService'
import { homepage } from '@/data/homepage'
import { pressMentions } from '@/data/testimonials'
import { formatPrice } from '@/utils/helpers'

export default function Hero() {
  const root = useRef(null)
  const main = getBookBySlug('the-longest-winter-in-lisbon')
  const left = getBookBySlug('the-cartography-of-silence')
  const right = getBookBySlug('the-art-of-unhurried-living')

  // Visibility-first hero intro. The class is added only after mount, so the
  // hero is fully visible when JS is unavailable or the effect never runs.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const frame = requestAnimationFrame(() => root.current?.classList.add('hero-ready'))
    return () => {
      cancelAnimationFrame(frame)
      root.current?.classList.remove('hero-ready')
    }
  }, [])

  // ScrollTrigger parallax is limited to decorative, non-ScrollReveal nodes.
  useEditorialParallax(root)

  return (
    <section ref={root} className="relative overflow-hidden border-b border-line bg-paper">
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <div className="container-editorial relative h-full">
          <span className="absolute inset-y-0 left-[25%] w-px bg-line/40" />
          <span className="absolute inset-y-0 left-[50%] w-px bg-line/40" />
          <span className="absolute inset-y-0 left-[75%] w-px bg-line/40" />
        </div>
      </div>

      <div className="container-editorial relative grid items-center gap-12 pb-0 pt-12 sm:pt-16 lg:min-h-[calc(100vh-112px)] lg:grid-cols-12 lg:gap-6 lg:py-14">
        <div className="relative z-10 lg:col-span-6 lg:pr-6">
          <div className="hero-eyebrow flex items-center gap-4">
            <span className="eyebrow-accent">{homepage.eyebrow}</span>
            <span className="h-px w-12 bg-line" aria-hidden="true" />
          </div>

          <h1 className="display mt-7 text-ink">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">A season of</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-line block">
                <em className="font-normal italic text-accent">reading</em> well.
              </span>
            </span>
          </h1>

          <p className="hero-intro mt-7 max-w-md text-pretty text-[0.95rem] leading-relaxed text-muted sm:text-base">
            {homepage.intro}
          </p>

          <div className="hero-actions mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              to={homepage.primaryCta.to}
              className="folio-press group inline-flex h-13 items-center gap-4 bg-ink px-7 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-accent"
            >
              {homepage.primaryCta.label}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link
              to={homepage.secondaryCta.to}
              className="link-underline text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink hover:text-accent"
            >
              {homepage.secondaryCta.label}
            </Link>
          </div>

          <dl className="hero-stats mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6 lg:mt-16">
            {homepage.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-serif text-2xl text-ink sm:text-[1.7rem]">{stat.value}</dd>
                <dd className="mt-1 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-frame relative lg:col-span-6">
          <div className="relative mx-auto aspect-[5/5.4] w-full max-w-[560px]">
            <div data-parallax className="absolute inset-x-[6%] top-[3%] h-[88%] rounded-t-[999px] border border-line bg-surface/45" aria-hidden="true" />
            <div data-parallax className="absolute inset-x-[16%] top-[12%] h-[76%] rounded-t-[999px] border border-line/60" aria-hidden="true" />
            <div data-parallax className="absolute -right-4 top-[8%] h-40 w-40 rounded-full border border-gold/25 sm:h-56 sm:w-56" aria-hidden="true" />

            {left && (
              <Link
                to={`/book/${left.slug}`}
                className="hero-book-back absolute left-[2%] top-[23%] z-10 w-[32%] -rotate-[9deg] transition-transform duration-700 ease-editorial hover:-translate-y-2 hover:rotate-[-6deg] sm:left-[4%]"
                aria-label={`View ${left.title}`}
              >
                <BookCover book={left} />
              </Link>
            )}
            {right && (
              <Link
                to={`/book/${right.slug}`}
                className="hero-book-back absolute bottom-[12%] right-[1%] z-10 w-[30%] rotate-[8deg] transition-transform duration-700 ease-editorial hover:-translate-y-2 hover:rotate-[5deg] sm:right-[3%]"
                aria-label={`View ${right.title}`}
              >
                <BookCover book={right} />
              </Link>
            )}
            {main && (
              <Link
                to={`/book/${main.slug}`}
                className="hero-book-main absolute left-1/2 top-[11%] z-20 w-[46%] -translate-x-1/2 -rotate-[2.5deg] transition-transform duration-700 ease-editorial hover:-translate-y-2 hover:rotate-0"
                aria-label={`View ${main.title}`}
              >
                <BookCover book={main} />
              </Link>
            )}

            <div className="hero-note absolute bottom-[5%] left-[3%] z-30 w-[63%] max-w-[260px] border border-line bg-paper/95 p-4 shadow-soft backdrop-blur-sm sm:bottom-[7%] sm:left-[6%] sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[0.52rem] font-semibold uppercase tracking-[0.18em] text-accent">
                  The book of the season
                </p>
                <span className="font-serif text-[0.62rem] italic text-faint">No. 06</span>
              </div>
              <p className="mt-2.5 font-serif text-[1.05rem] leading-snug">“A novel of immense stillness and precision.”</p>
              <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-2.5">
                <span className="text-[0.55rem] uppercase tracking-[0.12em] text-muted">The Paris Review</span>
                <RatingStars rating={main?.rating || 4.8} size="xs" />
              </div>
            </div>

            <div className="hero-side-label absolute -right-1 top-1/3 hidden origin-center rotate-90 items-center gap-3 text-[0.5rem] font-semibold uppercase tracking-[0.32em] text-faint xl:flex">
              FOLIÉ <span className="h-px w-8 bg-line" /> The Art of Reading
            </div>

            {main && (
              <div className="absolute right-[2%] top-[2%] z-20 hidden text-right sm:block">
                <p className="font-serif text-[0.65rem] italic text-faint">From {formatPrice(main.price)}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-10 border-t border-line lg:mt-2">
        <div className="container-editorial flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5">
          <span className="hidden text-[0.52rem] font-semibold uppercase tracking-[0.24em] text-faint sm:block">
            As featured in
          </span>
          {pressMentions.map((press) => (
            <span key={press.name} className="font-serif text-sm italic text-muted/80 sm:text-base">
              {press.name}
            </span>
          ))}
          <span className="inline-flex items-center gap-1.5 text-[0.52rem] font-semibold uppercase tracking-[0.16em] text-faint">
            <Star className="h-3 w-3 fill-gold text-gold" /> 4.9 from 2,400 readers
          </span>
        </div>
      </div>
    </section>
  )
}
