import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, BadgePercent, Check, Copy, Gift, HelpCircle, Package, Tag, Truck,
} from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { getOffers } from '@/services/catalogService'
import { cn, formatDate } from '@/utils/helpers'

const ACCENTS = {
  olive: { border: 'border-olive/40', badge: 'bg-olive/10 text-olive', bar: 'bg-olive' },
  gold: { border: 'border-gold/50', badge: 'bg-gold/10 text-gold', bar: 'bg-gold' },
  accent: { border: 'border-accent/40', badge: 'bg-accent/10 text-accent', bar: 'bg-accent' },
}

const STEPS = [
  {
    icon: Tag,
    title: 'Choose an offer',
    body: 'Copy the code beside the offer you would like to use. Each code can be applied once per order.',
  },
  {
    icon: Package,
    title: 'Fill your bag',
    body: 'Add the books you have been meaning to read. Some offers require a minimum spend, shown clearly on the card.',
  },
  {
    icon: BadgePercent,
    title: 'Apply at checkout',
    body: 'Paste the code into the “Offer code” field in your bag or at checkout. The discount appears in your total immediately.',
  },
]

export default function Offers() {
  const offers = getOffers()
  const [copied, setCopied] = useState(null)

  const copyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(code)
      toast.success(`Code ${code} copied.`, { description: 'Apply it in your bag or at checkout.' })
      setTimeout(() => setCopied(null), 2200)
    } catch {
      toast.error('Copy failed', { description: `Please note the code manually: ${code}` })
    }
  }

  return (
    <>
      <SEO
        title="Reader offers"
        description="Current FOLIÉ reader offers — a welcome discount, a reading room code and complimentary delivery. Apply a code in your bag or at checkout."
      />
      <PageHeader
        eyebrow="Reader privileges"
        title="A little something"
        italic="extra."
        description="Occasional offers for our readers. No countdown timers, no manufactured urgency — just a fair reason to begin, or to keep going."
        breadcrumbs={[{ label: 'Offers' }]}
      >
        <div className="flex flex-col items-start gap-1 border-l border-line pl-6 lg:items-end">
          <p className="font-serif text-4xl leading-none">{offers.length}</p>
          <p className="text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-faint">Live offers</p>
        </div>
      </PageHeader>

      <section className="bg-paper py-12 sm:py-16">
        <div className="container-editorial">
          <StaggerGroup className="grid gap-5 lg:grid-cols-3" variant="scale-in" stagger={0.1}>
            {offers.map((offer, index) => {
              const accent = ACCENTS[offer.accent] || ACCENTS.accent
              return (
                <article key={offer.id} className={cn('relative flex h-full flex-col overflow-hidden border bg-paper', accent.border)}>
                  <span className={cn('absolute inset-x-0 top-0 h-0.5', accent.bar)} aria-hidden="true" />
                  <div className="flex-1 p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className={cn('inline-flex items-center gap-1.5 px-2 py-1 text-[0.5rem] font-semibold uppercase tracking-[0.14em]', accent.badge)}>
                        <Gift className="h-3 w-3" /> Offer {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[0.54rem] uppercase tracking-[0.12em] text-faint">
                        Until {formatDate(offer.expires, { month: 'short', year: 'numeric' })}
                      </span>
                    </div>

                    <h2 className="mt-5 font-serif text-[1.9rem] leading-[1.1]">{offer.title}</h2>
                    <p className="mt-2 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-accent">
                      {offer.subtitle}
                    </p>
                    <p className="mt-4 text-[0.84rem] leading-relaxed text-muted">{offer.description}</p>
                    <p className="mt-4 border-t border-line pt-3 text-[0.64rem] leading-relaxed text-faint">
                      {offer.detail}
                    </p>

                    {offer.minimumSpend > 0 && (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-[0.6rem] text-faint">
                        <Truck className="h-3 w-3" /> Minimum spend €{offer.minimumSpend}
                      </p>
                    )}
                  </div>

                  <div className="border-t border-line p-6 pt-5">
                    <button
                      type="button"
                      onClick={() => copyCode(offer.code)}
                      aria-label={`Copy offer code ${offer.code}`}
                      className="folio-press group flex w-full items-center justify-between gap-4 border border-dashed border-accent/50 bg-surface/50 px-4 py-3 text-left transition-colors hover:border-accent hover:bg-surface"
                    >
                      <span>
                        <span className="block text-[0.48rem] font-semibold uppercase tracking-[0.18em] text-faint">
                          Use code
                        </span>
                        <span className="mt-0.5 block font-sans text-base font-bold tracking-[0.14em] text-ink">
                          {offer.code}
                        </span>
                      </span>
                      {copied === offer.code ? (
                        <Check className="h-4 w-4 text-olive" />
                      ) : (
                        <Copy className="h-4 w-4 text-accent transition-transform group-hover:scale-110" />
                      )}
                    </button>
                  </div>
                </article>
              )
            })}
          </StaggerGroup>

          <Reveal className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-line bg-surface/40 px-5 py-4" delay={0.12}>
            <p className="text-[0.7rem] leading-relaxed text-muted">
              One code per order. Offers cannot be combined and are subject to availability.
            </p>
            <Link to="/shop" className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink hover:text-accent">
              Start browsing <ArrowRight className="h-3 w-3" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-surface/40 py-14 sm:py-16" aria-labelledby="how-to-use">
        <div className="container-editorial">
          <Reveal className="max-w-2xl">
            <p className="eyebrow-accent">Using a code</p>
            <h2 id="how-to-use" className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
              Three small steps.
            </h2>
            <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">
              Codes are applied in the bag, before you reach payment. If a code is not accepted, the reason will be
              shown beneath the field — usually a minimum spend or an expired date.
            </p>
          </Reveal>
          <StaggerGroup className="mt-10 grid gap-8 md:grid-cols-3" stagger={0.09}>
            {STEPS.map((step) => (
              <div key={step.title} className="border-t border-line pt-5">
                <step.icon className="h-5 w-5 text-accent" strokeWidth={1.4} />
                <h3 className="mt-4 font-serif text-xl">{step.title}</h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-muted">{step.body}</p>
              </div>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-16" aria-labelledby="offer-terms">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5" variant="fade-right">
            <p className="eyebrow-accent">The small print</p>
            <h2 id="offer-terms" className="mt-3 font-serif text-3xl leading-tight">Terms of our offers.</h2>
            <p className="mt-4 text-[0.88rem] leading-relaxed text-muted">
              We keep these as plain as possible. If something is unclear, write to a bookseller and we will explain it
              without a legal paragraph.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <Link to="/faq" className="link-underline text-[0.6rem] font-semibold uppercase tracking-[0.12em]">
                Read the FAQ
              </Link>
              <Link to="/contact" className="link-underline text-[0.6rem] font-semibold uppercase tracking-[0.12em]">
                Ask a question
              </Link>
            </div>
          </Reveal>
          <StaggerGroup className="space-y-4 text-[0.84rem] leading-relaxed text-muted lg:col-span-7" stagger={0.05} y={14}>
            {[
              'One offer code may be used per order. Codes cannot be combined with each other or with gift-card credit.',
              'Percentage offers apply to the book subtotal only, before delivery. Delivery charges are shown separately at checkout.',
              'Minimum-spend offers are calculated on the book subtotal after any other reductions, and before delivery.',
              'Offers are valid until the date shown on each card, or while stock lasts. We may withdraw an offer at any time, but never after an order has been placed.',
              'Sale and limited-edition titles may be excluded from offers. Any exclusion is stated on the book page.',
              'In this front-end demo, no payment is taken and no order is dispatched. Offers are simulated for demonstration purposes.',
            ].map((term) => (
              <div key={term} className="flex gap-3 border-b border-line pb-4 last:border-0">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <p>{term}</p>
              </div>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="border-t border-line bg-ink py-14 text-paper sm:py-16">
        <div className="container-editorial flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow text-gold">Still deciding?</p>
            <h2 className="mt-3 max-w-xl font-serif text-3xl leading-tight sm:text-4xl">
              A bookseller can find the right book for the code.
            </h2>
            <p className="mt-3 max-w-lg text-[0.82rem] leading-relaxed text-paper/45">
              Tell us what you have read and loved. We will reply with three titles, and no obligation to buy any of
              them.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex h-12 items-center gap-2 bg-paper px-6 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-gold"
            >
              <HelpCircle className="h-3.5 w-3.5" /> Ask for a recommendation
            </Link>
            <Link
              to="/shop"
              className="inline-flex h-12 items-center gap-2 border border-paper/25 px-6 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:border-paper/60"
            >
              Browse all books <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
