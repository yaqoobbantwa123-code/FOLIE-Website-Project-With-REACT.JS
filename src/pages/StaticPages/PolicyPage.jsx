import { Link } from 'react-router-dom'
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import EmptyState from '@/components/common/EmptyState'
import { getPolicy } from '@/services/catalogService'
import { APP } from '@/config/api'
import { cn } from '@/utils/helpers'

export default function PolicyPage({ policyKey }) {
  const policy = getPolicy(policyKey)

  if (!policy) {
    return (
      <EmptyState
        icon={ShieldCheck}
        title="Policy not found"
        description="This page may have moved. Our customer care pages are listed in the footer."
        actionLabel="Back to the shop"
        actionTo="/shop"
      />
    )
  }

  const title = `${policy.title} ${policy.italic}`

  return (
    <>
      <SEO title={title.replace(/\.$/, '')} description={policy.description} />

      <PageHeader
        eyebrow={policy.eyebrow}
        title={policy.title}
        italic={policy.italic}
        description={policy.description}
        breadcrumbs={[{ label: title.replace(/\.$/, '') }]}
      >
        <div className="flex flex-col items-start gap-1 border-l border-line pl-6 lg:items-end">
          <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-faint">Last updated</p>
          <p className="font-serif text-xl leading-tight">{policy.updated}</p>
        </div>
      </PageHeader>

      <div className="border-b border-line bg-surface/40">
        <div className="container-editorial flex flex-wrap items-center justify-between gap-3 py-3.5">
          <p className="inline-flex items-center gap-2 text-[0.62rem] text-muted">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" /> Written for readers, in plain language.
          </p>
          <p className="text-[0.58rem] uppercase tracking-[0.12em] text-faint">FOLIÉ · Customer care</p>
        </div>
      </div>

      <section className="bg-paper py-12 sm:py-16">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="text-[0.54rem] font-semibold uppercase tracking-[0.18em] text-faint">On this page</p>
              <nav className="mt-3 space-y-2" aria-label={`${title} sections`}>
                {policy.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-[0.74rem] leading-snug text-muted transition-colors hover:text-accent"
                  >
                    {section.heading}
                  </a>
                ))}
              </nav>

              <div className="mt-8 border-t border-line pt-5">
                <p className="text-[0.54rem] font-semibold uppercase tracking-[0.14em] text-faint">Questions?</p>
                <p className="mt-2 text-[0.72rem] leading-relaxed text-muted">
                  A bookseller will answer personally, usually within one working day.
                </p>
                <a
                  href={`mailto:${APP.supportEmail}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-accent hover:text-ink"
                >
                  <Mail className="h-3.5 w-3.5" /> Email us
                </a>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-9">
            <Reveal>
              <p className="max-w-3xl border-l-2 border-accent/60 pl-5 text-[0.94rem] leading-[1.9] text-muted sm:pl-6">
                {policy.intro}
              </p>
            </Reveal>

            <StaggerGroup className="mt-12 space-y-12" stagger={0.08}>
              {policy.sections.map((section, index) => (
                <section key={section.id} id={section.id} className="scroll-mt-28" aria-labelledby={`${section.id}-title`}>
                  <div className="flex items-baseline gap-4 border-b border-line pb-3">
                    <span className="font-serif text-sm italic text-faint">{String(index + 1).padStart(2, '0')}</span>
                    <h2 id={`${section.id}-title`} className="font-serif text-2xl leading-snug sm:text-[1.9rem]">
                      {section.heading}
                    </h2>
                  </div>

                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className="mt-4 text-[0.88rem] leading-[1.9] text-muted">
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="mt-5 space-y-3">
                      {section.bullets.map((item) => (
                        <li key={item} className="flex gap-3 text-[0.86rem] leading-relaxed text-muted">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <dl className="mt-5 divide-y divide-line border-y border-line">
                      {section.table.map((row) => (
                        <div key={row.label} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                          <dt className="text-[0.8rem] text-muted">{row.label}</dt>
                          <dd className="text-[0.8rem] font-medium text-ink sm:text-right">{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </section>
              ))}
            </StaggerGroup>

            <Reveal className="mt-14 flex flex-col gap-5 border border-line bg-surface/40 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6" variant="fade-up">
              <div>
                <p className="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-faint">Still unclear?</p>
                <p className="mt-1.5 text-[0.86rem] text-muted">
                  Write to us — we would rather explain than have you guess.
                </p>
              </div>
              <Link
                to="/contact"
                className={cn(
                  'folio-press inline-flex h-11 shrink-0 items-center gap-2 bg-ink px-5 text-[0.6rem]',
                  'font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent',
                )}
              >
                Contact the reading room <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>

            <p className="mt-8 border border-line bg-paper p-4 text-[0.62rem] leading-relaxed text-faint">
              <strong className="font-semibold text-muted">Demo notice:</strong> this is a sample policy for a
              front-end demonstration. It is not legal advice, and no real order, payment or personal data is processed
              by this site.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
