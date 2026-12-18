import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Copy, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'
import SectionHeader from '@/components/common/SectionHeader'
import Reveal from '@/components/common/Reveal'
import { getOffers } from '@/services/catalogService'

export default function OffersSection() {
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
    <section className="border-b border-line bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeader
            number="08"
            eyebrow="Reader privileges"
            title="A little something"
            italic="extra."
            description="Occasional offers for our readers — never at the expense of the books, and never with a catch."
          />
          <Reveal delay={0.1} className="mt-8 border-t border-line pt-6">
            <p className="text-[0.72rem] leading-relaxed text-muted">
              Offers can be applied in the bag or at checkout. One code per order. All prices include VAT; shipping is calculated at the final step.
            </p>
            <Link
              to="/offers"
              className="link-underline mt-5 inline-flex text-[0.62rem] font-semibold uppercase tracking-[0.14em]"
            >
              Terms of our offers
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal>
            <div className="border-t border-line">
              {offers.map((offer) => (
                <div
                  key={offer.code}
                  className="group flex flex-col gap-4 border-b border-line py-6 transition-colors hover:bg-surface/40 sm:flex-row sm:items-center sm:gap-8 sm:px-4"
                >
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-[0.66rem] italic text-faint">{offer.code === 'FOLIE10' ? 'i.' : offer.code === 'READMORE15' ? 'ii.' : 'iii.'}</span>
                      <h3 className="font-serif text-xl leading-tight sm:text-2xl">{offer.title}</h3>
                    </div>
                    <p className="mt-1 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-accent">
                      {offer.subtitle}
                    </p>
                    <p className="mt-2 max-w-md text-[0.78rem] leading-relaxed text-muted">{offer.description}</p>
                    <p className="mt-1 text-[0.6rem] text-faint">{offer.detail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyCode(offer.code)}
                    className="group/code flex shrink-0 items-center justify-between gap-4 border border-dashed border-accent/50 bg-surface/50 px-4 py-3 text-left transition-colors hover:border-accent hover:bg-surface"
                    aria-label={`Copy offer code ${offer.code}`}
                  >
                    <span>
                      <span className="block text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-faint">Use code</span>
                      <span className="mt-0.5 block font-sans text-sm font-bold tracking-[0.14em] text-ink">{offer.code}</span>
                    </span>
                    {copied === offer.code ? (
                      <Check className="h-4 w-4 text-olive" />
                    ) : (
                      <Copy className="h-4 w-4 text-accent transition-transform group-hover/code:scale-110" />
                    )}
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <p className="text-[0.62rem] text-faint">Expires 31 December 2026.</p>
              <Link to="/shop" className="inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink hover:text-accent">
                Start browsing <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
