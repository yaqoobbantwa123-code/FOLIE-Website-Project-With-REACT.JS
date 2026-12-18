import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import BookCover from '@/components/books/BookCover'
import CategoryGlyph from '@/components/editorial/CategoryGlyph'
import { getCategories, getFeaturedBooks } from '@/services/catalogService'
import { cn } from '@/utils/helpers'

const shopLinks = [
  { label: 'All books', to: '/shop', note: 'The complete collection' },
  { label: 'Bestsellers', to: '/bestsellers', note: 'Most read this season' },
  { label: 'New arrivals', to: '/new-arrivals', note: 'Fresh from the press' },
  { label: 'Trending now', to: '/trending', note: 'What readers are loving' },
  { label: "Editor's picks", to: '/editors-picks', note: 'Chosen by our team' },
  { label: 'Compare books', to: '/compare', note: 'Decide between titles' },
]

export default function MegaMenu({ type = 'shop', onClose }) {
  const categories = getCategories()
  const featured = getFeaturedBooks(1)[0]
  const literature = categories.find((category) => category.slug === 'literature')

  return (
    <div
      className="absolute inset-x-0 top-full z-40 hidden border-b border-line bg-paper/98 shadow-soft backdrop-blur-sm transition-opacity duration-300 animate-fade-up lg:block"
      onMouseLeave={onClose}
    >
      <div className="container-editorial py-9">
        {type === 'shop' ? (
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-3 border-r border-line pr-8">
              <p className="eyebrow-accent mb-4">The collection</p>
              <ul className="space-y-3.5">
                {shopLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      onClick={onClose}
                      className="group flex items-baseline justify-between gap-3 transition-colors duration-300 hover:text-accent"
                    >
                      <span>
                        <span className="block font-serif text-lg leading-tight">{link.label}</span>
                        <span className="mt-0.5 block text-[0.6rem] uppercase tracking-[0.1em] text-faint">
                          {link.note}
                        </span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-5">
              <div className="mb-4 flex items-center justify-between">
                <p className="eyebrow-accent">Browse by category</p>
                <Link
                  to="/categories"
                  onClick={onClose}
                  className="text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-muted hover:text-ink"
                >
                  View all twelve
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                {categories.slice(0, 10).map((category) => (
                  <Link
                    key={category.slug}
                    to={`/category/${category.slug}`}
                    onClick={onClose}
                    className="group flex items-center gap-3 border-b border-line/60 py-2 transition-colors duration-300 hover:text-accent"
                  >
                    <CategoryGlyph motif={category.motif} size="sm" className="text-faint group-hover:text-accent" />
                    <span className="flex-1 font-serif text-[1.02rem]">{category.name}</span>
                    <span className="text-[0.58rem] text-faint">{category.count}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="col-span-4">
              <p className="eyebrow-accent mb-4">The featured edition</p>
              {featured && (
                <Link
                  to={`/book/${featured.slug}`}
                  onClick={onClose}
                  className="group flex gap-4 border border-line bg-surface/50 p-4 transition-all duration-300 hover:border-accent/50 hover:bg-surface"
                >
                  <div className="w-20 shrink-0">
                    <BookCover book={featured} showSpine={false} />
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <span className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-accent">
                      {featured.category?.name}
                    </span>
                    <span className="mt-1.5 font-serif text-lg leading-tight">{featured.title}</span>
                    <span className="mt-1 text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                      {featured.author?.name}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[0.6rem] font-semibold uppercase tracking-[0.12em]">
                      Read the first pages
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              )}
              <p className="mt-4 text-[0.68rem] leading-relaxed text-muted">
                Every title is read by our editors before it reaches the shelf. Discover the books we are living with this season.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-10">
            <div className="col-span-9">
              <div className="mb-4 flex items-center justify-between">
                <p className="eyebrow-accent">Twelve ways in</p>
                <Link
                  to="/categories"
                  onClick={onClose}
                  className="text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-muted hover:text-ink"
                >
                  All categories
                </Link>
              </div>
              <div className="grid grid-cols-4 gap-x-7 gap-y-1">
                {categories.map((category) => (
                  <Link
                    key={category.slug}
                    to={`/category/${category.slug}`}
                    onClick={onClose}
                    className={cn(
                      'group flex flex-col gap-2 border-b border-line/60 py-4 transition-colors hover:text-accent',
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <CategoryGlyph motif={category.motif} size="md" className="text-faint transition-colors group-hover:text-accent" />
                      <span className="text-[0.55rem] text-faint">{category.count} titles</span>
                    </div>
                    <span className="font-serif text-lg leading-tight">{category.name}</span>
                    <span className="text-[0.58rem] uppercase tracking-[0.1em] text-muted">{category.tagline}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="col-span-3">
              <p className="eyebrow-accent mb-4">Editor’s category</p>
              {literature && (
                <Link
                  to={`/category/${literature.slug}`}
                  onClick={onClose}
                  className="group relative block overflow-hidden bg-[#35423B] p-6 text-cream"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border border-cream/15" />
                  <div className="pointer-events-none absolute -bottom-12 -left-8 h-36 w-36 rounded-full border border-cream/10" />
                  <CategoryGlyph motif={literature.motif} size="lg" className="text-gold/80" />
                  <p className="mt-10 font-serif text-2xl leading-tight text-cream">{literature.name}</p>
                  <p className="mt-2 text-xs leading-relaxed text-cream-muted">{literature.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-cream">
                    Explore {literature.count} titles <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
