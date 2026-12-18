import { useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock, Copy, Mail, Share2,
} from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import Breadcrumbs from '@/components/common/Breadcrumbs'
import Reveal from '@/components/common/Reveal'
import ImageReveal from '@/components/common/ImageReveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { useReadingProgress } from '@/hooks/useCinematicScroll'
import EditorialArt from '@/components/editorial/EditorialArt'
import AuthorPortrait from '@/components/editorial/AuthorPortrait'
import { getBlogPostBySlug, getRelatedPosts } from '@/services/catalogService'
import { formatDate } from '@/utils/helpers'

function ArticleBody({ content = [] }) {
  return (
    <div className="space-y-6">
      {content.map((block, index) => {
        if (block.type === 'h2') {
          return (
            <h2 key={index} className="!mt-12 font-serif text-[1.8rem] leading-snug text-ink sm:text-[2.1rem]">
              {block.text}
            </h2>
          )
        }
        if (block.type === 'blockquote') {
          return (
            <blockquote key={index} className="!my-10 border-l-2 border-accent pl-6 sm:pl-8">
              <p className="font-serif text-[1.5rem] italic leading-[1.5] text-ink sm:text-[1.8rem]">
                “{block.text}”
              </p>
            </blockquote>
          )
        }
        if (block.type === 'list') {
          return (
            <ul key={index} className="!my-8 space-y-3 border-y border-line py-6">
              {block.items?.map((item) => (
                <li key={item} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          )
        }
        return (
          <p key={index} className="text-pretty text-[1rem] leading-[1.95] text-muted first:first-letter:float-left first:first-letter:mr-3 first:first-letter:font-serif first:first-letter:text-[3.4rem] first:first-letter:leading-[0.82] first:first-letter:text-ink">
            {block.text}
          </p>
        )
      })}
    </div>
  )
}

export default function JournalArticle() {
  const { slug } = useParams()
  const post = getBlogPostBySlug(slug)
  const related = getRelatedPosts(slug, 3)
  const [copied, setCopied] = useState(false)
  const articleRef = useRef(null)
  const progressRef = useRef(null)

  // Scrubbed reading progress is a distinct ScrollTrigger effect; it never
  // touches the opacity/transform properties owned by ScrollReveal.js.
  useReadingProgress(articleRef, progressRef)

  if (!post) {
    return (
      <>
        <SEO title="Essay not found" noIndex />
        <section className="flex min-h-[60vh] items-center justify-center bg-paper px-6 py-20">
          <div className="max-w-lg text-center">
            <p className="eyebrow-accent">The journal</p>
            <h1 className="mt-4 font-serif text-4xl">This essay is not on the shelf.</h1>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              It may have been moved, or the address mistyped. The archive is still open.
            </p>
            <Link
              to="/journal"
              className="mt-8 inline-flex h-12 items-center gap-2 bg-ink px-7 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to the journal
            </Link>
          </div>
        </section>
      </>
    )
  }

  const author = post.author
  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      toast.success('Link copied.', { description: 'Share it with a reader you like.' })
      setTimeout(() => setCopied(false), 2200)
    } catch {
      toast.error('Copy failed', { description: shareUrl })
    }
  }

  const share = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title: post.title, text: post.dek, url: shareUrl })
        return
      } catch {
        // The reader cancelled the share sheet — nothing to report.
        return
      }
    }
    copyLink()
  }

  return (
    <>
      <SEO title={post.title} description={post.dek} type="article" />

      <article ref={articleRef} className="bg-paper">
        <div className="sticky top-0 z-30 h-px bg-transparent" aria-hidden="true">
          <span ref={progressRef} className="folio-reading-progress block h-px w-full bg-accent" />
        </div>
        <header className="border-b border-line bg-surface/40">
          <div className="container-editorial py-8 sm:py-12">
            <Breadcrumbs items={[{ label: 'Journal', to: '/journal' }, { label: post.category }]} />

            <Reveal className="mx-auto mt-10 max-w-4xl text-center" variant="fade-up">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <span className="bg-sand px-2.5 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.16em] text-ink">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[0.56rem] uppercase tracking-[0.12em] text-faint">
                  <Clock className="h-3 w-3" /> {post.readTime} min read
                </span>
              </div>
              <h1 className="mt-6 text-balance font-serif text-[2.4rem] leading-[1.02] tracking-[-0.025em] sm:text-[3.4rem] lg:text-[4rem]">
                {post.title}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-[0.98rem] leading-relaxed text-muted sm:text-[1.05rem]">
                {post.dek}
              </p>
              <p className="mt-6 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-faint">
                {formatDate(post.date)} · by {author?.name || 'The editors'}
              </p>
            </Reveal>
          </div>

          <div className="container-editorial pb-10">
            <ImageReveal><EditorialArt seed={post.slug} className="aspect-[16/8] w-full" label={post.title} /></ImageReveal>
          </div>
        </header>

        <div className="container-editorial grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="text-[0.54rem] font-semibold uppercase tracking-[0.18em] text-faint">Share this essay</p>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={share}
                  aria-label="Share this essay"
                  className="focus-ring flex h-9 w-9 items-center justify-center border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Share2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={copyLink}
                  aria-label="Copy link to this essay"
                  className="focus-ring flex h-9 w-9 items-center justify-center border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-olive" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
                <a
                  href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`${post.dek}\n\n${shareUrl}`)}`}
                  aria-label="Share this essay by email"
                  className="focus-ring flex h-9 w-9 items-center justify-center border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-8 hidden border-t border-line pt-5 lg:block">
                <p className="text-[0.54rem] font-semibold uppercase tracking-[0.16em] text-faint">Published</p>
                <p className="mt-1.5 text-[0.74rem] text-muted">{formatDate(post.date)}</p>
                {author && (
                  <>
                    <p className="mt-5 text-[0.54rem] font-semibold uppercase tracking-[0.16em] text-faint">Written by</p>
                    <Link to={`/authors/${author.slug}`} className="mt-2 flex items-center gap-3 group">
                      <AuthorPortrait author={author} round className="w-10 shrink-0" />
                      <span>
                        <span className="block font-serif text-base leading-tight transition-colors group-hover:text-accent">
                          {author.name}
                        </span>
                        <span className="mt-0.5 block text-[0.56rem] uppercase tracking-[0.1em] text-faint">
                          {author.role}
                        </span>
                      </span>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            <Reveal>
              <ArticleBody content={post.content} />
            </Reveal>

            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
              <Link
                to="/journal"
                className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> All essays
              </Link>
              <p className="font-serif text-sm italic text-faint">FOLIÉ — the art of reading</p>
            </div>

            {author && (
              <Reveal className="mt-10" variant="fade-up" delay={0.05}>
                <section className="border border-line bg-surface/40 p-5 sm:p-6" aria-label="About the author">
                  <div className="flex flex-col gap-5 sm:flex-row">
                    <Link to={`/authors/${author.slug}`} className="w-20 shrink-0 folio-lift">
                      <ImageReveal variant="image">
                        <AuthorPortrait author={author} className="w-full" />
                      </ImageReveal>
                    </Link>
                    <div>
                      <p className="text-[0.54rem] font-semibold uppercase tracking-[0.16em] text-faint">The author</p>
                      <h2 className="mt-2 font-serif text-2xl">
                        <Link to={`/authors/${author.slug}`} className="transition-colors hover:text-accent">
                          {author.name}
                        </Link>
                      </h2>
                      <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{author.short}</p>
                      <Link
                        to={`/authors/${author.slug}`}
                        className="mt-3 inline-flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-accent hover:text-ink"
                      >
                        Books by {author.name.split(' ')[0]} <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </section>
              </Reveal>
            )}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-line bg-surface/40 py-14 sm:py-16" aria-labelledby="more-reading">
          <div className="container-editorial">
            <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="eyebrow-accent">Keep reading</p>
                <h2 id="more-reading" className="mt-2 font-serif text-3xl">More from the journal</h2>
              </div>
              <Link to="/journal" className="link-underline text-[0.6rem] font-semibold uppercase tracking-[0.14em]">
                The archive
              </Link>
            </Reveal>
            <StaggerGroup className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
              {related.map((entry) => (
                <Link key={entry.slug} to={`/journal/${entry.slug}`} className="group flex flex-col">
                  <ImageReveal className="overflow-hidden">
                    <EditorialArt
                      seed={entry.slug}
                      compact
                      className="aspect-[4/3] w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                      label={entry.title}
                    />
                  </ImageReveal>
                  <p className="mt-4 text-[0.54rem] font-semibold uppercase tracking-[0.14em] text-accent">
                    {entry.category}
                  </p>
                  <h3 className="mt-2 font-serif text-xl leading-snug transition-colors group-hover:text-accent">
                    {entry.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[0.78rem] leading-relaxed text-muted">{entry.dek}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.56rem] font-semibold uppercase tracking-[0.12em] text-accent">
                    Read <ArrowUpRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}
    </>
  )
}

