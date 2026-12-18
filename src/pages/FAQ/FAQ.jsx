import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Mail, Search } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import Accordion from '@/components/common/Accordion'
import EmptyState from '@/components/common/EmptyState'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { getFaqs } from '@/services/catalogService'
import { APP } from '@/config/api'

export default function FAQ() {
  const groups = getFaqs()
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return groups
    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) => item.q.toLowerCase().includes(term) || item.a.toLowerCase().includes(term),
        ),
      }))
      .filter((group) => group.items.length)
  }, [groups, query])

  const total = groups.reduce((sum, group) => sum + group.items.length, 0)

  return (
    <>
      <SEO
        title="FAQ"
        description="Answers to common questions about FOLIÉ orders, delivery, returns, editions, gifts and accounts."
      />
      <PageHeader
        eyebrow="Help, plainly put"
        title="Questions,"
        italic="answered."
        description={`${total} answers about orders, delivery, returns, editions and accounts. If yours is not here, a bookseller will answer personally.`}
        breadcrumbs={[{ label: 'FAQ' }]}
      >
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search the answers"
            aria-label="Search frequently asked questions"
            className="field-boxed bg-paper pl-9"
          />
        </div>
      </PageHeader>

      <section className="bg-paper py-12 sm:py-16">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal as="aside" className="lg:col-span-3" y={16}>
            <div className="lg:sticky lg:top-28">
              <p className="text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-faint">On this page</p>
              <nav className="mt-3 space-y-2" aria-label="FAQ sections">
                {groups.map((group) => (
                  <a
                    key={group.category}
                    href={`#${group.category.toLowerCase().replace(/[^a-z]+/g, '-')}`}
                    className="block text-[0.74rem] leading-snug text-muted transition-colors hover:text-accent"
                  >
                    {group.category}
                  </a>
                ))}
              </nav>
              <div className="mt-8 border-t border-line pt-5">
                <p className="text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">Still unsure?</p>
                <p className="mt-2 text-[0.74rem] leading-relaxed text-muted">
                  Write to a bookseller — no ticket number, no chatbot.
                </p>
                <a href={`mailto:${APP.supportEmail}`} className="mt-2 inline-flex items-center gap-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-accent hover:text-ink">
                  <Mail className="h-3.5 w-3.5" /> Email us
                </a>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <Reveal variant="scale-in">
                <EmptyState
                  icon={Search}
                  title={`No answers match “${query}”`}
                  description="Try a shorter phrase, or write to us directly. We answer every message personally."
                  actionLabel="Contact the reading room"
                  actionTo="/contact"
                />
              </Reveal>
            ) : (
              <StaggerGroup className="space-y-12" stagger={0.1}>
                {filtered.map((group) => (
                  <div key={group.category} id={group.category.toLowerCase().replace(/[^a-z]+/g, '-')} className="scroll-mt-28">
                    <div className="mb-2 flex items-baseline gap-4 border-b border-line pb-3">
                      <span className="font-serif text-sm italic text-faint">0{groups.indexOf(group) + 1}</span>
                      <h2 className="font-serif text-2xl">{group.category}</h2>
                    </div>
                    <Accordion items={group.items} defaultOpen={0} />
                  </div>
                ))}
              </StaggerGroup>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface/40 py-14">
        <Reveal className="container-editorial flex flex-col items-start justify-between gap-6 md:flex-row md:items-center" variant="fade-up">
          <div>
            <p className="eyebrow-accent">Personal help</p>
            <h2 className="mt-3 font-serif text-3xl">Could not find your answer?</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">A bookseller reads every message. We usually reply within one working day, often sooner.</p>
          </div>
          <Link to="/contact" className="folio-press inline-flex h-12 items-center gap-2 bg-ink px-6 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent">
            Write to us <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
      </section>
    </>
  )
}
