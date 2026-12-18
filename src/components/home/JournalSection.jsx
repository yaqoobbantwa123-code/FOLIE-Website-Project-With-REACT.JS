import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import SectionHeader from '@/components/common/SectionHeader'
import Reveal from '@/components/common/Reveal'
import EditorialArt from '@/components/editorial/EditorialArt'
import { getBlogPosts } from '@/services/catalogService'
import { formatDate } from '@/utils/helpers'

export default function JournalSection() {
  const posts = getBlogPosts()
  const lead = posts[0]
  const secondary = posts.slice(1, 3)

  return (
    <section className="border-b border-line bg-surface/50 py-20 sm:py-24 lg:py-28">
      <div className="container-editorial">
        <SectionHeader
          number="09"
          eyebrow="The FOLIÉ Journal"
          title="Notes on"
          italic="reading."
          description="Essays, reading lists and conversations from the reading room. A slower corner of the internet, published twice a month."
          linkLabel="Read the journal"
          linkTo="/journal"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {lead && (
            <Reveal className="lg:col-span-7">
              <Link to={`/journal/${lead.slug}`} className="group block">
                <div className="overflow-hidden">
                  <EditorialArt
                    seed={lead.slug}
                    className="aspect-[16/10] w-full transition-transform duration-[900ms] ease-editorial group-hover:scale-[1.025]"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-accent">
                  <span>{lead.category}</span>
                  <span className="h-px w-5 bg-line" />
                  <span className="text-faint">{formatDate(lead.date)}</span>
                </div>
                <h3 className="mt-2.5 max-w-2xl font-serif text-[1.7rem] leading-[1.15] transition-colors group-hover:text-accent sm:text-[2.1rem]">
                  {lead.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{lead.dek}</p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-[0.6rem] uppercase tracking-[0.12em] text-faint">{lead.readTime} min read</span>
                  <ArrowRight className="h-3.5 w-3.5 text-faint transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                </div>
              </Link>
            </Reveal>
          )}

          <div className="flex flex-col divide-y divide-line border-t border-line lg:col-span-5 lg:border-t-0">
            {secondary.map((post, index) => (
              <Reveal key={post.slug} delay={index * 0.06} className="group py-0 first:pt-0">
                <Link to={`/journal/${post.slug}`} className="flex gap-5 py-6 first:pt-0 lg:py-7">
                  <div className="w-24 shrink-0 overflow-hidden sm:w-28">
                    <EditorialArt seed={post.slug} compact className="aspect-[4/5] w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.54rem] font-semibold uppercase tracking-[0.16em] text-accent">{post.category}</p>
                    <h3 className="mt-1.5 font-serif text-lg leading-snug transition-colors group-hover:text-accent sm:text-xl">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[0.78rem] leading-relaxed text-muted">{post.dek}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[0.55rem] uppercase tracking-[0.12em] text-faint">
                        {formatDate(post.date, { month: 'short', day: 'numeric' })} · {post.readTime} min
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={0.15} className="pt-6">
              <Link
                to="/journal"
                className="inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink hover:text-accent"
              >
                All essays & stories <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
