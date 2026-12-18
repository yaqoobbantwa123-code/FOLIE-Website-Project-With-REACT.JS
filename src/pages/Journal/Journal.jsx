import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import ImageReveal from '@/components/common/ImageReveal'
import EditorialArt from '@/components/editorial/EditorialArt'
import NewsletterForm from '@/components/common/NewsletterForm'
import { getBlogCategories, getBlogPosts } from '@/services/catalogService'
import { cn, formatDate } from '@/utils/helpers'

export default function Journal() {
  const posts = getBlogPosts()
  const categories = getBlogCategories()
  const [filter, setFilter] = useState('All')
  const featured = posts.filter((post) => post.featured)
  const lead = featured[0] || posts[0]

  const filtered = useMemo(
    () => (filter === 'All' ? posts : posts.filter((post) => post.category === filter)),
    [posts, filter],
  )

  return (
    <>
      <SEO
        title="The Journal"
        description="Essays, reading lists and notes from the FOLIÉ reading room — on attention, craft, bookshops and the reading life."
      />
      <PageHeader
        eyebrow="The FOLIÉ Journal"
        title="Notes on"
        italic="reading well."
        description="Essays on attention and craft, reading lists for the season, and conversations from the reading room. Published slowly, and only when there is something worth saying."
        breadcrumbs={[{ label: 'Journal' }]}
      >
        <div className="flex flex-col items-start gap-1 border-l border-line pl-6 lg:items-end">
          <p className="font-serif text-4xl leading-none">{posts.length}</p>
          <p className="text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-faint">Essays & notes</p>
        </div>
      </PageHeader>

      {lead && (
        <section className="border-b border-line bg-paper py-10 sm:py-14">
          <div className="container-editorial">
            <Link to={`/journal/${lead.slug}`} className="group grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <Reveal className="lg:col-span-7" variant="image-left">
                <ImageReveal variant="image-left">
                  <EditorialArt seed={lead.slug} className="aspect-[16/10] w-full transition-transform duration-[900ms] ease-editorial group-hover:scale-[1.02]" label={lead.title} />
                </ImageReveal>
              </Reveal>
              <Reveal className="lg:col-span-5" variant="fade-right" delay={0.08}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="bg-sand px-2.5 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-ink">{lead.category}</span>
                  <span className="inline-flex items-center gap-1.5 text-[0.56rem] uppercase tracking-[0.12em] text-faint">
                    <Clock className="h-3 w-3" /> {lead.readTime} min read
                  </span>
                </div>
                <h2 className="mt-4 text-balance font-serif text-3xl leading-[1.08] transition-colors group-hover:text-accent sm:text-[2.6rem]">
                  {lead.title}
                </h2>
                <p className="mt-4 text-pretty text-[0.9rem] leading-[1.85] text-muted">{lead.dek}</p>
                <p className="mt-5 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-faint">
                  {formatDate(lead.date)} · The editors
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink">
                  Read the essay <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Reveal>
            </Link>
          </div>
        </section>
      )}

      <section className="bg-paper py-12 sm:py-16">
        <div className="container-editorial">
          <Reveal className="flex flex-col gap-5 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow-accent">The archive</p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl">All writing</h2>
            </div>
            <div className="no-scrollbar flex gap-1 overflow-x-auto">
              {['All', ...categories].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={cn(
                    'folio-press shrink-0 border px-3 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.1em] transition-colors',
                    filter === category ? 'border-ink bg-ink text-paper' : 'border-line text-muted hover:border-ink hover:text-ink',
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>

          <StaggerGroup className="mt-8 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {filtered.map((post) => (
              <Link key={post.slug} to={`/journal/${post.slug}`} className="group flex flex-col">
                <ImageReveal className="overflow-hidden">
                  <div className="relative">
                    <EditorialArt seed={post.slug} className="aspect-[4/3] w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.03]" label={post.title} compact />
                    <span className="absolute left-3 top-3 z-10 bg-paper/90 px-2 py-1 text-[0.48rem] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
                      {post.category}
                    </span>
                  </div>
                </ImageReveal>
                <div className="flex flex-1 flex-col pt-4">
                  <p className="text-[0.54rem] font-semibold uppercase tracking-[0.14em] text-faint">
                    {formatDate(post.date)} · {post.readTime} min read
                  </p>
                  <h3 className="mt-2 font-serif text-xl leading-snug transition-colors group-hover:text-accent">{post.title}</h3>
                  <p className="mt-2 line-clamp-2 text-[0.78rem] leading-relaxed text-muted">{post.dek}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.56rem] font-semibold uppercase tracking-[0.12em] text-accent">
                    Read <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="border-t border-line bg-ink py-14 text-paper sm:py-16">
        <div className="container-editorial grid gap-8 md:grid-cols-[1fr_minmax(0,420px)] md:items-center md:gap-16">
          <Reveal>
            <p className="eyebrow text-gold">Letters from the reading room</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">A note on what to read next.</h2>
            <p className="mt-3 max-w-md text-[0.82rem] leading-relaxed text-paper/45">
              Twice a month, an essay and a short shelf. No algorithms, no urgency, and nothing else.
            </p>
          </Reveal>
          <Reveal delay={0.1} variant="fade-left">
            <NewsletterForm light compact buttonLabel="Join the list" />
          </Reveal>
        </div>
      </section>
    </>
  )
}
