import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react'
import SEO from '@/components/common/SEO'
import Breadcrumbs from '@/components/common/Breadcrumbs'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import ImageReveal from '@/components/common/ImageReveal'
import AuthorPortrait from '@/components/editorial/AuthorPortrait'
import BookCard from '@/components/books/BookCard'
import BookCover from '@/components/books/BookCover'
import NotFound from '@/pages/StaticPages/NotFound'
import { getAuthorBySlug, getAuthors } from '@/services/catalogService'

export default function AuthorDetail() {
  const { slug } = useParams()
  const author = getAuthorBySlug(slug)
  const authors = getAuthors()
  if (!author) return <NotFound />

  const otherAuthors = authors.filter((entry) => entry.slug !== slug).slice(0, 4)
  const leadBook = author.books[0]

  return (
    <>
      <SEO
        title={author.name}
        description={author.short}
      />

      <div className="bg-surface/40">
        <div className="container-editorial py-4">
          <Breadcrumbs items={[{ label: 'Authors', to: '/authors' }, { label: author.name }]} />
        </div>
      </div>

      <section className="border-b border-line bg-paper py-10 sm:py-14 lg:py-16">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5" variant="fade-right">
            <div className="relative mx-auto max-w-[360px] lg:mx-0">
              <div className="border border-line p-2">
                <ImageReveal variant="image-left" duration={1.05}>
                  <AuthorPortrait author={author} size="lg" />
                </ImageReveal>
              </div>
              <div className="absolute -bottom-4 -right-4 h-20 w-20 border-b border-r border-gold/50" aria-hidden="true" />
              <span className="absolute -left-3 -top-3 h-16 w-16 border-l border-t border-gold/50" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <p className="eyebrow-accent">{author.role}</p>
            <h1 className="mt-3 font-serif text-[2.6rem] leading-[1] tracking-[-0.02em] sm:text-[3.6rem]">{author.name}</h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-faint">
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {author.location}</span>
              <span>Born {author.born}</span>
              <span>{author.books.length} {author.books.length === 1 ? 'title' : 'titles'} on FOLIÉ</span>
            </p>
            <p className="mt-6 max-w-xl text-pretty font-serif text-xl leading-[1.6] text-ink sm:text-2xl">{author.short}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {author.knownFor?.map((tag) => (
                <span key={tag} className="border border-line px-3 py-1.5 text-[0.58rem] font-medium uppercase tracking-[0.1em] text-muted">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-line pt-6">
              <a
                href="#books"
                className="group inline-flex h-11 items-center gap-3 bg-ink px-6 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
              >
                Browse the books
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
              <Link to="/journal" className="link-underline text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">
                Read in the journal
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface/40 py-14 sm:py-20">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow-accent">The portrait</p>
            <h2 className="mt-2 font-serif text-3xl leading-tight">A life in reading.</h2>
            {leadBook && (
              <Link to={`/book/${leadBook.slug}`} className="group mt-8 block">
                <div className="relative mx-auto w-[58%] max-w-[230px] -rotate-2 transition-transform duration-700 group-hover:rotate-0 lg:mx-0">
                  <BookCover book={leadBook} />
                </div>
                <p className="mt-4 text-center text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-faint lg:text-left">
                  Begin with {leadBook.title}
                </p>
              </Link>
            )}
          </div>
          <div className="lg:col-span-8">
            <div className="space-y-6 border-l border-line pl-6 sm:pl-10">
              {author.bio?.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-pretty text-[0.98rem] leading-[1.9] text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
            <blockquote className="mt-10 border-t border-line pt-8 font-serif text-2xl italic leading-relaxed text-ink sm:text-3xl">
              “The books we keep are not the ones that answered our questions. They are the ones that taught us better ones.”
            </blockquote>
            <p className="mt-3 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-faint">
              {author.name}, on the reading room
            </p>
          </div>
        </div>
      </section>

      <section id="books" className="bg-paper py-16 sm:py-20">
        <div className="container-editorial">
          <Reveal variant="fade-up">
            <div className="flex items-end justify-between gap-6 border-b border-line pb-6">
              <div>
                <p className="eyebrow-accent">The shelf</p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl">
                  Books by {author.name.split(' ')[0]}
                </h2>
              </div>
              <span className="shrink-0 text-[0.62rem] uppercase tracking-[0.12em] text-faint">
                {author.books.length} {author.books.length === 1 ? 'title' : 'titles'}
              </span>
            </div>
          </Reveal>
          <StaggerGroup className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
            {author.books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="border-t border-line bg-surface/40 py-14">
        <div className="container-editorial">
          <Reveal variant="fade-up">
            <div className="flex items-center justify-between gap-6">
              <div>
                <p className="eyebrow-accent">Keep exploring</p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl">More from the directory</h2>
              </div>
              <Link to="/authors" className="inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em]">
                All authors <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
          <StaggerGroup className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" variant="fade-up" stagger={0.06}>
            {otherAuthors.map((entry) => (
              <Link key={entry.slug} to={`/authors/${entry.slug}`} className="group flex items-center gap-4">
                <div className="w-16 shrink-0">
                  <AuthorPortrait author={entry} size="sm" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-serif text-lg leading-tight transition-colors group-hover:text-accent">{entry.name}</p>
                  <p className="mt-1 truncate text-[0.56rem] uppercase tracking-[0.1em] text-faint">{entry.role}</p>
                </div>
              </Link>
            ))}
          </StaggerGroup>
          <Reveal variant="fade-in" delay={0.08} className="mt-10 border-t border-line pt-6">
            <Link to="/authors" className="inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">
              <ArrowLeft className="h-3.5 w-3.5" /> Back to all authors
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
