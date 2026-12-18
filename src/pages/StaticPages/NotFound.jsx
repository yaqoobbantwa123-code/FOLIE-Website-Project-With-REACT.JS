import { Link } from 'react-router-dom'
import SEO from '@/components/common/SEO'
import Reveal from '@/components/common/Reveal'
import { ArrowLeft, BookOpen } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found" description="The page you are looking for has moved or no longer exists." noIndex />
      <section className="flex min-h-[70vh] items-center justify-center bg-paper px-6 py-24">
        <Reveal className="mx-auto max-w-xl text-center" variant="scale-in">
          <p className="eyebrow-accent">Error 404</p>
          <p className="mt-6 font-serif text-[7rem] leading-none text-line">404</p>
          <h1 className="mt-4 font-serif text-3xl text-ink sm:text-4xl">This page has wandered off.</h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
            Like a misplaced bookmark, it may turn up again. In the meantime, the shelves are open.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="folio-press inline-flex h-12 items-center gap-2 bg-ink px-7 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back home
            </Link>
            <Link
              to="/shop"
              className="folio-press inline-flex h-12 items-center gap-2 border border-line px-7 text-[0.66rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:border-ink"
            >
              <BookOpen className="h-4 w-4" /> Browse books
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
