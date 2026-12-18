import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, CreditCard, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import Modal from '@/components/common/Modal'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { cn } from '@/utils/helpers'

const seedCards = [
  { id: 'card1', brand: 'Visa', last4: '4242', name: 'Clara Whitmore', expiry: '12/28', isDefault: true },
  { id: 'card2', brand: 'Mastercard', last4: '8210', name: 'Clara Whitmore', expiry: '06/27', isDefault: false },
]

const schema = z.object({
  name: z.string().min(2, 'Enter the name on the card.'),
  number: z.string().regex(/^\d{4} \d{4} \d{4} \d{4}$/, 'Enter a 16-digit card number.'),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Use MM/YY.'),
})

export default function AccountPaymentMethods() {
  const [cards, setCards] = useState(seedCards)
  const [open, setOpen] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: '', number: '', expiry: '' },
  })

  const onSubmit = (data) => {
    const digits = data.number.replace(/\s/g, '')
    const brand = digits.startsWith('4') ? 'Visa' : digits.startsWith('5') ? 'Mastercard' : 'Card'
    setCards((current) => [
      ...current,
      {
        id: `card-${Date.now()}`,
        brand,
        last4: digits.slice(-4),
        name: data.name,
        expiry: data.expiry,
        isDefault: current.length === 0,
      },
    ])
    setOpen(false)
    toast.success('Card added — demo only.', { description: 'No card details were stored or verified.' })
  }

  return (
    <>
      <SEO title="Payment methods" noIndex />
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <Reveal variant="fade-up" y={12} duration={0.7}><p className="eyebrow-accent">At checkout</p></Reveal>
          <Reveal variant="fade-up" y={18} delay={0.06} duration={0.8}><h2 className="mt-2 font-serif text-3xl sm:text-4xl">Payment methods.</h2></Reveal>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="folio-press inline-flex h-10 items-center gap-2 bg-ink px-4 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-paper transition-colors hover:bg-accent"
        >
          <Plus className="h-3.5 w-3.5" /> Add card
        </button>
      </div>

      <StaggerGroup key={cards.map((card) => card.id).join('|')} className="mt-6 grid gap-5 sm:grid-cols-2" variant="scale-in" stagger={0.08} y={14} duration={0.8}>
        {cards.map((card) => (
          <article key={card.id} className={cn('folio-lift relative overflow-hidden border p-5', card.isDefault ? 'border-accent/50 bg-paper' : 'border-line bg-paper')}>
            <div className="flex items-start justify-between">
              <CreditCard className="h-6 w-6 text-accent" strokeWidth={1.4} />
              <span className="font-serif text-lg italic text-faint">{card.brand}</span>
            </div>
            <p className="mt-6 font-mono text-lg tracking-[0.14em]">•••• •••• •••• {card.last4}</p>
            <div className="mt-3 flex items-end justify-between gap-3">
              <div>
                <p className="text-[0.5rem] uppercase tracking-[0.14em] text-faint">Card holder</p>
                <p className="mt-0.5 text-[0.68rem] uppercase tracking-[0.06em]">{card.name}</p>
              </div>
              <div className="text-right">
                <p className="text-[0.5rem] uppercase tracking-[0.14em] text-faint">Expires</p>
                <p className="mt-0.5 text-[0.68rem]">{card.expiry}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
              {card.isDefault ? (
                <span className="inline-flex items-center gap-1 text-[0.52rem] font-semibold uppercase tracking-[0.12em] text-olive">
                  <Check className="h-3 w-3" /> Default card
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setCards((current) => current.map((entry) => ({ ...entry, isDefault: entry.id === card.id })))
                    toast.success('Default card updated.')
                  }}
                  className="text-[0.56rem] font-semibold uppercase tracking-[0.1em] text-muted hover:text-ink"
                >
                  Make default
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setCards((current) => current.filter((entry) => entry.id !== card.id))
                  toast.success('Card removed.')
                }}
                className="ml-auto inline-flex items-center gap-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.1em] text-faint hover:text-danger"
              >
                <Trash2 className="h-3 w-3" /> Remove
              </button>
            </div>
          </article>
        ))}
      </StaggerGroup>

      <Reveal variant="fade-in" y={0} duration={0.7}>
      <div className="mt-6 border border-line bg-surface/40 p-4 text-[0.62rem] leading-relaxed text-faint">
        <strong className="font-semibold text-muted">Demo notice:</strong> these are seeded, masked placeholders.
        Card numbers are never stored. This page exists to demonstrate the account interface; no payment can be made from it.
      </div>
      </Reveal>

      <Modal open={open} onClose={() => setOpen(false)} title="Add a card" eyebrow="Simulated payment method" size="sm">
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 sm:p-8" noValidate>
          <div className="flex items-start gap-2.5 border border-olive/30 bg-olive/5 p-3 text-[0.66rem] leading-relaxed text-muted">
            <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
            For the demo, use 4242 4242 4242 4242. Do not enter a real card number.
          </div>
          <div className="mt-4 space-y-4">
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Name on card</label>
              <input {...register('name')} className="field-boxed mt-1" autoComplete="cc-name" />
              {errors.name && <p className="mt-1 text-[0.68rem] text-danger">{errors.name.message}</p>}
            </div>
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Card number</label>
              <input {...register('number')} className="field-boxed mt-1" inputMode="numeric" placeholder="4242 4242 4242 4242" autoComplete="cc-number" />
              {errors.number && <p className="mt-1 text-[0.68rem] text-danger">{errors.number.message}</p>}
            </div>
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Expiry (MM/YY)</label>
              <input {...register('expiry')} className="field-boxed mt-1" inputMode="numeric" placeholder="12/28" autoComplete="cc-exp" />
              {errors.expiry && <p className="mt-1 text-[0.68rem] text-danger">{errors.expiry.message}</p>}
            </div>
          </div>
          <button type="submit" className="folio-press mt-6 flex h-11 w-full items-center justify-center bg-ink text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent">
            Save demo card
          </button>
        </form>
      </Modal>
    </>
  )
}
