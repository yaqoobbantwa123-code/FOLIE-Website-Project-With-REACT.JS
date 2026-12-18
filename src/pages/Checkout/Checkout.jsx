import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  ArrowLeft, ArrowRight, Check, CreditCard, Lock, ShoppingBag, Tag, Truck,
} from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import EmptyState from '@/components/common/EmptyState'
import BookCover from '@/components/books/BookCover'
import Breadcrumbs from '@/components/common/Breadcrumbs'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { useCart } from '@/hooks/useCart'
import { useCartStore } from '@/store/cartStore'
import { useAccountStore } from '@/store/accountStore'
import { deliveryMethods } from '@/data/offers'
import { APP } from '@/config/api'
import { cn, formatPrice } from '@/utils/helpers'

const schema = z.object({
  email: z.string().min(1, 'Email is required.').email('Enter a valid email address.'),
  firstName: z.string().min(2, 'Enter your first name.'),
  lastName: z.string().min(2, 'Enter your last name.'),
  phone: z.string().min(6, 'Enter a contact number.'),
  line1: z.string().min(4, 'Enter your street address.'),
  line2: z.string().optional(),
  city: z.string().min(2, 'Enter your city.'),
  postalCode: z.string().min(3, 'Enter your postal code.'),
  country: z.string().min(2, 'Choose a country.'),
  cardName: z.string().min(2, 'Enter the name on the card.'),
  cardNumber: z.string().regex(/^\d{4} \d{4} \d{4} \d{4}$/, 'Enter a 16-digit card number.'),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Use MM/YY.'),
  cvc: z.string().regex(/^\d{3,4}$/, 'Enter 3 or 4 digits.'),
  newsletter: z.boolean().optional(),
  terms: z.boolean().refine((value) => value === true, 'Please accept the terms to continue.'),
})

const steps = [
  { id: 1, label: 'Your details', fields: ['email', 'firstName', 'lastName', 'phone'] },
  { id: 2, label: 'Delivery', fields: ['line1', 'city', 'postalCode', 'country'] },
  { id: 3, label: 'Payment', fields: ['cardName', 'cardNumber', 'expiry', 'cvc'] },
  { id: 4, label: 'Review', fields: ['terms'] },
]

const countries = ['Ireland', 'United Kingdom', 'France', 'Germany', 'Italy', 'Spain', 'Netherlands', 'Portugal', 'United States', 'Canada', 'Australia']

function Field({ label, error, children, className }) {
  return (
    <div className={className}>
      <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">{label}</label>
      <div className="mt-1">{children}</div>
      {error && <p className="mt-1 text-[0.68rem] text-danger" role="alert">{error.message}</p>}
    </div>
  )
}

export default function Checkout() {
  const navigate = useNavigate()
  const { items, totals, couponCode } = useCart()
  const clearCart = useCartStore((state) => state.clearCart)
  const deliveryMethod = useCartStore((state) => state.deliveryMethod)
  const setDeliveryMethod = useCartStore((state) => state.setDeliveryMethod)
  const applyCoupon = useCartStore((state) => state.applyCoupon)
  const removeCoupon = useCartStore((state) => state.removeCoupon)
  const user = useAccountStore((state) => state.user)
  const addresses = useAccountStore((state) => state.addresses)
  const placeOrder = useAccountStore((state) => state.placeOrder)
  const defaultAddress = addresses.find((address) => address.isDefault) || addresses[0]

  const [step, setStep] = useState(1)
  const [couponInput, setCouponInput] = useState('')
  const [couponError, setCouponError] = useState('')
  const [placing, setPlacing] = useState(false)

  const defaults = useMemo(
    () => ({
      email: user?.email || '',
      firstName: user?.firstName || defaultAddress?.firstName || '',
      lastName: user?.lastName || defaultAddress?.lastName || '',
      phone: user?.phone || defaultAddress?.phone || '',
      line1: defaultAddress?.line1 || '',
      line2: defaultAddress?.line2 || '',
      city: defaultAddress?.city || '',
      postalCode: defaultAddress?.postalCode || '',
      country: defaultAddress?.country || 'Ireland',
      cardName: '',
      cardNumber: '',
      expiry: '',
      cvc: '',
      newsletter: true,
      terms: false,
    }),
    [user, defaultAddress],
  )

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    watch,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: defaults, mode: 'onTouched' })

  const values = watch()

  if (!items.length) {
    return (
      <>
        <SEO title="Checkout" noIndex />
        <section className="bg-paper py-24">
          <div className="container-editorial">
            <Reveal variant="scale-in" y={14} duration={0.85} immediate>
              <EmptyState
                icon={ShoppingBag}
                title="There is nothing to check out"
                description="Add a book to your bag and return here when you are ready. Your details are never sent anywhere in this demo."
                actionLabel="Browse the collection"
                actionTo="/shop"
                className="py-10"
              />
            </Reveal>
          </div>
        </section>
      </>
    )
  }

  const next = async () => {
    const valid = await trigger(steps[step - 1].fields)
    if (valid) setStep((current) => Math.min(steps.length, current + 1))
  }

  const back = () => setStep((current) => Math.max(1, current - 1))

  const onSubmit = (data) => {
    setPlacing(true)
    const method = deliveryMethods.find((entry) => entry.id === deliveryMethod) || deliveryMethods[0]
    const order = placeOrder({
      items,
      totals,
      address: {
        firstName: data.firstName,
        lastName: data.lastName,
        line1: data.line1,
        line2: data.line2,
        city: data.city,
        postalCode: data.postalCode,
        country: data.country,
        phone: data.phone,
        email: data.email,
      },
      deliveryMethod: method.name,
      paymentMethod: `Visa ending ${data.cardNumber.slice(-4)} (simulated)`,
      couponCode,
    })
    clearCart()
    toast.success('Order placed — thank you.', { description: 'This is a simulated order. No payment was taken.' })
    navigate(`/order-success/${order.id}`, { state: { order }, replace: true })
  }

  const handleCoupon = (event) => {
    event.preventDefault()
    if (!couponInput.trim()) return
    const result = applyCoupon(couponInput)
    if (result.success) {
      setCouponInput('')
      setCouponError('')
      toast.success(result.message)
    } else {
      setCouponError(result.message)
    }
  }

  const applyDemoCard = () => {
    setValue('cardName', `${values.firstName || 'Clara'} ${values.lastName || 'Whitmore'}`.trim(), { shouldValidate: true })
    setValue('cardNumber', '4242 4242 4242 4242', { shouldValidate: true })
    setValue('expiry', '12/28', { shouldValidate: true })
    setValue('cvc', '424', { shouldValidate: true })
    toast.message('Demo card details filled.', { description: 'No real payment will be taken.' })
  }

  return (
    <>
      <SEO title="Checkout" description="Complete your FOLIÉ order. Checkout is simulated in this demo." noIndex />
      <div className="border-b border-line bg-surface/40">
        <div className="container-editorial py-4">
          <Breadcrumbs items={[{ label: 'Bag', to: '/cart' }, { label: 'Checkout' }]} />
        </div>
      </div>

      <section className="bg-paper py-10 sm:py-14">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-6 border-b border-line pb-8 md:flex-row md:items-end">
            <div>
              <Reveal variant="fade-up" y={14} duration={0.7}>
                <p className="eyebrow-accent">Secure checkout · demo</p>
              </Reveal>
              <Reveal variant="fade-up" y={20} delay={0.06} duration={0.85}>
                <h1 className="mt-3 font-serif text-4xl leading-none sm:text-5xl">Complete your order.</h1>
              </Reveal>
              <Reveal variant="fade-in" y={0} delay={0.12} duration={0.8}>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                  No card is charged and no details leave your browser. Payment and account actions are simulated for this front-end demonstration.
                </p>
              </Reveal>
            </div>
            <Reveal variant="fade-right" x={18} delay={0.1} duration={0.8}>
              <Link to="/cart" className="folio-press inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">
                <ArrowLeft className="h-3.5 w-3.5" /> Back to bag
              </Link>
            </Reveal>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal variant="fade-down" y={10} duration={0.75}>
                <ol className="flex items-center gap-2 overflow-x-auto border-b border-line pb-6">
                  {steps.map((entry, index) => {
                    const complete = step > entry.id
                    const active = step === entry.id
                    return (
                      <li key={entry.id} className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => entry.id < step && setStep(entry.id)}
                          disabled={entry.id > step}
                          className={cn(
                            'folio-press flex items-center gap-2 whitespace-nowrap text-[0.58rem] font-semibold uppercase tracking-[0.12em] transition-colors',
                            active ? 'text-ink' : complete ? 'text-accent' : 'text-faint',
                          )}
                          aria-current={active ? 'step' : undefined}
                        >
                          <span
                            className={cn(
                              'flex h-6 w-6 items-center justify-center rounded-full border text-[0.58rem]',
                              active ? 'border-ink bg-ink text-paper' : complete ? 'border-accent text-accent' : 'border-line',
                            )}
                          >
                            {complete ? <Check className="h-3 w-3" /> : entry.id}
                          </span>
                          {entry.label}
                        </button>
                        {index < steps.length - 1 && <span className="h-px w-4 bg-line sm:w-8" aria-hidden="true" />}
                      </li>
                    )
                  })}
                </ol>
              </Reveal>

              <form onSubmit={handleSubmit(onSubmit)} className="mt-8" noValidate>
                <div key={step}>
                  {step === 1 && (
                    <Reveal variant="fade-in" y={0} duration={0.7} immediate>
                      <div className="space-y-5">
                        <div>
                          <p className="eyebrow-accent">Step one</p>
                          <h2 className="mt-2 font-serif text-2xl sm:text-3xl">Who is the parcel for?</h2>
                          <p className="mt-2 text-sm text-muted">
                            {user ? `Signed in as ${user.email}.` : 'You can check out as a guest — no account required.'}
                          </p>
                        </div>
                        <Field label="Email address" error={errors.email}>
                          <input type="email" autoComplete="email" {...register('email')} className="field-boxed" placeholder="you@example.com" aria-invalid={Boolean(errors.email)} />
                        </Field>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field label="First name" error={errors.firstName}>
                            <input {...register('firstName')} className="field-boxed" autoComplete="given-name" aria-invalid={Boolean(errors.firstName)} />
                          </Field>
                          <Field label="Last name" error={errors.lastName}>
                            <input {...register('lastName')} className="field-boxed" autoComplete="family-name" aria-invalid={Boolean(errors.lastName)} />
                          </Field>
                        </div>
                        <Field label="Phone number" error={errors.phone}>
                          <input type="tel" {...register('phone')} className="field-boxed" autoComplete="tel" placeholder="+353 ..." aria-invalid={Boolean(errors.phone)} />
                        </Field>
                        <label className="flex items-start gap-2.5 text-xs text-muted">
                          <input type="checkbox" {...register('newsletter')} className="mt-0.5 accent-accent" />
                          Send me the FOLIÉ Sunday letter, twice a month. (Demo only.)
                        </label>
                      </div>
                    </Reveal>
                  )}

                  {step === 2 && (
                    <Reveal variant="fade-in" y={0} duration={0.7} immediate>
                      <div className="space-y-5">
                        <div>
                          <p className="eyebrow-accent">Step two</p>
                          <h2 className="mt-2 font-serif text-2xl sm:text-3xl">Where should it arrive?</h2>
                        </div>
                        {addresses.length > 0 && user && (
                          <div className="border border-line bg-surface/40 p-4">
                            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-faint">Saved addresses</p>
                            <div className="mt-2 flex flex-wrap gap-2">
                              {addresses.map((address) => (
                                <button
                                  key={address.id}
                                  type="button"
                                  onClick={() => {
                                    setValue('line1', address.line1, { shouldValidate: true })
                                    setValue('line2', address.line2 || '')
                                    setValue('city', address.city, { shouldValidate: true })
                                    setValue('postalCode', address.postalCode, { shouldValidate: true })
                                    setValue('country', address.country, { shouldValidate: true })
                                  }}
                                  className="folio-press border border-line bg-paper px-3 py-2 text-left text-[0.64rem] hover:border-accent"
                                >
                                  <span className="block font-medium">{address.label}</span>
                                  <span className="block text-[0.58rem] text-faint">{address.line1}, {address.city}</span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        <Field label="Street address" error={errors.line1}>
                          <input {...register('line1')} className="field-boxed" autoComplete="address-line1" aria-invalid={Boolean(errors.line1)} />
                        </Field>
                        <Field label="Apartment, floor, etc. (optional)" error={errors.line2}>
                          <input {...register('line2')} className="field-boxed" autoComplete="address-line2" />
                        </Field>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field label="City" error={errors.city}>
                            <input {...register('city')} className="field-boxed" autoComplete="address-level2" aria-invalid={Boolean(errors.city)} />
                          </Field>
                          <Field label="Postal code" error={errors.postalCode}>
                            <input {...register('postalCode')} className="field-boxed" autoComplete="postal-code" aria-invalid={Boolean(errors.postalCode)} />
                          </Field>
                        </div>
                        <Field label="Country" error={errors.country}>
                          <select {...register('country')} className="field-boxed" autoComplete="country-name">
                            {countries.map((country) => (
                              <option key={country} value={country}>{country}</option>
                            ))}
                          </select>
                        </Field>
                        <div className="pt-2">
                          <p className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Delivery method</p>
                          <div className="mt-2 space-y-2">
                            {deliveryMethods.map((method) => (
                              <label
                                key={method.id}
                                className={cn(
                                  'folio-lift flex cursor-pointer items-start justify-between gap-4 border p-3.5 transition-colors',
                                  deliveryMethod === method.id ? 'border-accent bg-accent/5' : 'border-line hover:border-faint',
                                )}
                              >
                                <span className="flex items-start gap-3">
                                  <span className={cn('mt-1 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border', deliveryMethod === method.id ? 'border-accent' : 'border-line')}>
                                    {deliveryMethod === method.id && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
                                  </span>
                                  <input
                                    type="radio"
                                    name="deliveryMethod"
                                    checked={deliveryMethod === method.id}
                                    onChange={() => setDeliveryMethod(method.id)}
                                    className="sr-only"
                                  />
                                  <span>
                                    <span className="block text-sm font-medium">{method.name}</span>
                                    <span className="block text-[0.64rem] text-faint">{method.estimate}</span>
                                  </span>
                                </span>
                                <span className="shrink-0 text-[0.7rem] tabular-nums text-muted">
                                  {method.price === 0 ? 'Free' : formatPrice(method.price)}
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  )}

                  {step === 3 && (
                    <Reveal variant="fade-in" y={0} duration={0.7} immediate>
                      <div className="space-y-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="eyebrow-accent">Step three</p>
                            <h2 className="mt-2 font-serif text-2xl sm:text-3xl">Payment</h2>
                          </div>
                          <button
                            type="button"
                            onClick={applyDemoCard}
                            className="folio-press border border-dashed border-accent/50 px-3 py-2 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-accent hover:bg-accent/5"
                          >
                            Use demo card
                          </button>
                        </div>
                        <div className="flex items-start gap-2.5 border border-olive/30 bg-olive/5 p-3.5 text-[0.68rem] leading-relaxed text-muted">
                          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
                          <p>
                            <strong className="text-ink">Simulated payment.</strong> Do not enter real card details. This form does not send data anywhere; the checkout completes locally for demonstration.
                          </p>
                        </div>
                        <Field label="Name on card" error={errors.cardName}>
                          <input {...register('cardName')} className="field-boxed" autoComplete="cc-name" aria-invalid={Boolean(errors.cardName)} />
                        </Field>
                        <Field label="Card number" error={errors.cardNumber}>
                          <div className="relative">
                            <input
                              {...register('cardNumber')}
                              className="field-boxed pl-10"
                              inputMode="numeric"
                              placeholder="4242 4242 4242 4242"
                              autoComplete="cc-number"
                              aria-invalid={Boolean(errors.cardNumber)}
                            />
                            <CreditCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
                          </div>
                        </Field>
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field label="Expiry (MM/YY)" error={errors.expiry}>
                            <input {...register('expiry')} className="field-boxed" inputMode="numeric" placeholder="12/28" autoComplete="cc-exp" aria-invalid={Boolean(errors.expiry)} />
                          </Field>
                          <Field label="Security code" error={errors.cvc}>
                            <input {...register('cvc')} className="field-boxed" inputMode="numeric" placeholder="424" autoComplete="cc-csc" aria-invalid={Boolean(errors.cvc)} />
                          </Field>
                        </div>
                        <p className="text-[0.6rem] leading-relaxed text-faint">
                          By continuing you agree to the FOLIÉ <Link to="/terms" className="underline">terms</Link> and <Link to="/privacy-policy" className="underline">privacy policy</Link>. All payments are simulated in this demo.
                        </p>
                      </div>
                    </Reveal>
                  )}

                  {step === 4 && (
                    <Reveal variant="fade-in" y={0} duration={0.7} immediate>
                      <div className="space-y-6">
                        <div>
                          <p className="eyebrow-accent">Step four</p>
                          <h2 className="mt-2 font-serif text-2xl sm:text-3xl">Review your order</h2>
                          <p className="mt-2 text-sm text-muted">One last look before it leaves the reading room.</p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="border border-line p-4">
                            <div className="flex items-center justify-between">
                              <p className="text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">Contact</p>
                              <button type="button" onClick={() => setStep(1)} className="folio-press text-[0.56rem] uppercase tracking-[0.1em] text-accent">Edit</button>
                            </div>
                            <p className="mt-2 text-sm">{values.firstName} {values.lastName}</p>
                            <p className="text-xs text-muted">{values.email}</p>
                            <p className="text-xs text-muted">{values.phone}</p>
                          </div>
                          <div className="border border-line p-4">
                            <div className="flex items-center justify-between">
                              <p className="text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">Delivery address</p>
                              <button type="button" onClick={() => setStep(2)} className="folio-press text-[0.56rem] uppercase tracking-[0.1em] text-accent">Edit</button>
                            </div>
                            <p className="mt-2 text-sm">{values.line1}{values.line2 ? `, ${values.line2}` : ''}</p>
                            <p className="text-xs text-muted">{values.city}, {values.postalCode}</p>
                            <p className="text-xs text-muted">{values.country}</p>
                          </div>
                          <div className="border border-line p-4">
                            <div className="flex items-center justify-between">
                              <p className="text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">Delivery</p>
                              <button type="button" onClick={() => setStep(2)} className="folio-press text-[0.56rem] uppercase tracking-[0.1em] text-accent">Edit</button>
                            </div>
                            <p className="mt-2 text-sm">{deliveryMethods.find((method) => method.id === deliveryMethod)?.name}</p>
                            <p className="text-xs text-muted">{deliveryMethods.find((method) => method.id === deliveryMethod)?.estimate}</p>
                          </div>
                          <div className="border border-line p-4">
                            <div className="flex items-center justify-between">
                              <p className="text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">Payment</p>
                              <button type="button" onClick={() => setStep(3)} className="folio-press text-[0.56rem] uppercase tracking-[0.1em] text-accent">Edit</button>
                            </div>
                            <p className="mt-2 text-sm">Visa ending {values.cardNumber?.slice(-4) || '••••'}</p>
                            <p className="text-xs text-muted">Simulated · no charge</p>
                          </div>
                        </div>

                        <StaggerGroup key={items.map((i) => i.id).join('|')} className="divide-y divide-line border-y border-line" variant="fade-up" stagger={0.05} y={12} duration={0.75}>
                          {items.map((item) => (
                            <li key={item.id} className="flex items-center gap-4 py-3">
                              <div className="w-10 shrink-0">
                                <BookCover book={item.book} showSpine={false} />
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="truncate font-serif text-sm">{item.book.title}</p>
                                <p className="text-[0.58rem] uppercase tracking-[0.1em] text-faint">{item.qty} × {item.format}</p>
                              </div>
                              <span className="text-sm tabular-nums">{formatPrice(item.book.price * item.qty)}</span>
                            </li>
                          ))}
                        </StaggerGroup>

                        <label className="flex items-start gap-2.5 text-xs text-muted">
                          <input type="checkbox" {...register('terms')} className="mt-0.5 accent-accent" />
                          <span>
                            I agree to the <Link to="/terms" className="underline hover:text-ink">terms of sale</Link> and understand that this is a simulated checkout. No payment will be taken.
                          </span>
                        </label>
                        {errors.terms && <p className="text-xs text-danger" role="alert">{errors.terms.message}</p>}
                      </div>
                    </Reveal>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                  {step > 1 && (
                    <button type="button" onClick={back} className="folio-press inline-flex h-12 items-center gap-2 border border-line px-5 text-[0.64rem] font-semibold uppercase tracking-[0.14em] transition-colors hover:border-ink">
                      <ArrowLeft className="h-3.5 w-3.5" /> Back
                    </button>
                  )}
                  {step < steps.length ? (
                    <button type="button" onClick={next} className="folio-press inline-flex h-12 flex-1 items-center justify-center gap-2 bg-ink px-6 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-accent sm:flex-none sm:min-w-[220px]">
                      Continue <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={placing}
                      className="folio-press inline-flex h-12 flex-1 items-center justify-center gap-2 bg-ink px-6 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors hover:bg-accent disabled:opacity-50 sm:flex-none sm:min-w-[240px]"
                    >
                      {placing ? 'Placing order…' : `Place order · ${formatPrice(totals.total)}`}
                      <Lock className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <p className="flex items-center gap-1.5 text-[0.58rem] text-faint">
                    <Lock className="h-3 w-3" /> Simulated, local checkout
                  </p>
                </div>
              </form>
            </div>

            <aside className="lg:col-span-5">
              <Reveal variant="fade-left" x={28} duration={0.9}>
                <div className="sticky top-28 border border-line bg-surface/50">
                  <div className="flex items-center justify-between border-b border-line px-5 py-4">
                    <p className="font-serif text-lg">Your bag</p>
                    <span className="text-[0.58rem] uppercase tracking-[0.12em] text-faint">{totals.count} {totals.count === 1 ? 'book' : 'books'}</span>
                  </div>
                  <StaggerGroup key={items.map((i) => i.id).join('|')} className="max-h-[300px] divide-y divide-line overflow-y-auto px-5" data-lenis-prevent variant="fade-up" stagger={0.05} y={10} duration={0.7}>
                    {items.map((item) => (
                      <li key={item.id} className="flex items-center gap-3 py-3">
                        <div className="w-10 shrink-0">
                          <BookCover book={item.book} showSpine={false} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-sm">{item.book.title}</p>
                          <p className="text-[0.56rem] uppercase tracking-[0.1em] text-faint">{item.qty} × {item.format}</p>
                        </div>
                        <span className="shrink-0 text-[0.72rem] tabular-nums">{formatPrice(item.book.price * item.qty)}</span>
                      </li>
                    ))}
                  </StaggerGroup>

                  <div className="border-t border-line px-5 py-4">
                    {!couponCode ? (
                      <form onSubmit={handleCoupon} className="flex gap-2">
                        <label htmlFor="checkout-coupon" className="sr-only">Offer code</label>
                        <div className="relative flex-1">
                          <Tag className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-faint" />
                          <input
                            id="checkout-coupon"
                            value={couponInput}
                            onChange={(event) => {
                              setCouponInput(event.target.value)
                              setCouponError('')
                            }}
                            placeholder="Offer code"
                            className="h-10 w-full border border-line bg-transparent pl-8 pr-3 text-xs uppercase focus:border-accent focus:outline-none"
                          />
                        </div>
                        <button type="submit" className="folio-press h-10 bg-ink px-3 text-[0.56rem] font-semibold uppercase tracking-[0.1em] text-paper hover:bg-accent">
                          Apply
                        </button>
                      </form>
                    ) : (
                      <p className="flex items-center justify-between text-xs text-olive">
                        {totals.coupon?.label}
                        <button type="button" onClick={removeCoupon} className="folio-press text-faint underline hover:text-danger">remove</button>
                      </p>
                    )}
                    {couponError && <p className="mt-2 text-xs text-danger">{couponError}</p>}

                    <dl className="mt-4 space-y-2 border-t border-line pt-4 text-xs">
                      <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="tabular-nums">{formatPrice(totals.subtotal)}</dd></div>
                      {totals.discount > 0 && (
                        <div className="flex justify-between text-olive"><dt>Discount</dt><dd className="tabular-nums">−{formatPrice(totals.discount)}</dd></div>
                      )}
                      <div className="flex justify-between"><dt className="text-muted">Delivery</dt><dd className="tabular-nums">{totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping)}</dd></div>
                      <div className="flex items-baseline justify-between border-t border-line pt-3">
                        <dt className="font-serif text-base">Total</dt>
                        <dd className="font-serif text-xl tabular-nums">{formatPrice(totals.total)}</dd>
                      </div>
                    </dl>
                    <p className="mt-3 flex items-start gap-2 text-[0.58rem] leading-relaxed text-faint">
                      <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      Free standard delivery over {formatPrice(APP.freeShippingThreshold)}. All orders are packed plastic-free in Dublin.
                    </p>
                  </div>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
