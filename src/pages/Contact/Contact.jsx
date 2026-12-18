import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import EditorialArt from '@/components/editorial/EditorialArt'
import Reveal from '@/components/common/Reveal'
import ImageReveal from '@/components/common/ImageReveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { APP } from '@/config/api'

const schema = z.object({
  name: z.string().min(2, 'Please tell us your name.'),
  email: z.string().min(1, 'Enter your email address.').email('Enter a valid email address.'),
  subject: z.string().min(1, 'Choose a subject.'),
  orderNumber: z.string().optional(),
  message: z.string().min(20, 'Please write at least 20 characters so we can help properly.'),
  copy: z.boolean().optional(),
})

const subjects = ['A book recommendation', 'An order or delivery', 'Returns & refunds', 'Author events', 'Press & partnerships', 'Something else']

export default function Contact() {
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { name: '', email: '', subject: '', orderNumber: '', message: '', copy: true } })

  const onSubmit = () => {
    setSent(true)
    toast.success('Message received (demo).', { description: 'No email was sent — this form is a simulation.' })
  }

  return (
    <>
      <SEO
        title="Contact"
        description="Write to the FOLIÉ reading room in Dublin. Book recommendations, order questions, returns and author events — a bookseller answers every message."
      />
      <PageHeader
        eyebrow="Write to the reading room"
        title="We answer"
        italic="every letter."
        description="A question about an order, a request for a recommendation, or simply a book you think we should stock — there is a person at the other end of this form."
        breadcrumbs={[{ label: 'Contact' }]}
      >
        <div className="space-y-1.5 text-[0.62rem] text-faint lg:text-right">
          <p className="font-semibold uppercase tracking-[0.14em] text-ink">{APP.supportEmail}</p>
          <p>Replies within one working day</p>
        </div>
      </PageHeader>

      <section className="bg-paper py-12 sm:py-16 lg:py-20">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7" variant="fade-right">
            {sent ? (
              <div className="border border-olive/30 bg-olive/[0.05] p-8 animate-fade-up" key="contact-sent">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-olive/10 text-olive">
                  <Check className="h-6 w-6" />
                </span>
                <h2 className="mt-5 font-serif text-3xl">Thank you for writing.</h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
                  In a live shop your message would now be with a bookseller, who would reply personally within one
                  working day. This is a demo — nothing was sent and no details were stored.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      reset()
                    }}
                    className="folio-press inline-flex h-11 items-center bg-ink px-5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
                  >
                    Write another message
                  </button>
                  <Link to="/shop" className="folio-press inline-flex h-11 items-center border border-line px-5 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted hover:border-ink hover:text-ink">
                    Browse the collection
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="border border-line bg-surface/30 p-5 sm:p-8 animate-fade-in" noValidate key="contact-form">
                <p className="eyebrow-accent">Send a message</p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl">How can we help?</h2>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Your name</label>
                    <input {...register('name')} className="field-boxed mt-1" autoComplete="name" aria-invalid={Boolean(errors.name)} />
                    {errors.name && <p className="mt-1 text-[0.68rem] text-danger">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Email address</label>
                    <input type="email" {...register('email')} className="field-boxed mt-1" autoComplete="email" aria-invalid={Boolean(errors.email)} />
                    {errors.email && <p className="mt-1 text-[0.68rem] text-danger">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Subject</label>
                    <select {...register('subject')} className="field-boxed mt-1" aria-invalid={Boolean(errors.subject)}>
                      <option value="">Choose a subject</option>
                      {subjects.map((subject) => <option key={subject} value={subject}>{subject}</option>)}
                    </select>
                    {errors.subject && <p className="mt-1 text-[0.68rem] text-danger">{errors.subject.message}</p>}
                  </div>
                  <div>
                    <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Order number (optional)</label>
                    <input {...register('orderNumber')} className="field-boxed mt-1 uppercase" placeholder="FOL-XXXXX" autoComplete="off" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Your message</label>
                    <textarea
                      {...register('message')}
                      rows={6}
                      className="field-boxed mt-1 resize-y"
                      placeholder="Tell us what you are looking for, or what we can put right."
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && <p className="mt-1 text-[0.68rem] text-danger">{errors.message.message}</p>}
                  </div>
                </div>

                <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-[0.68rem] leading-relaxed text-muted">
                  <input type="checkbox" {...register('copy')} className="mt-0.5 h-3.5 w-3.5 accent-accent" />
                  Send me a copy of this message (demo only).
                </label>

                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="folio-press inline-flex h-12 items-center gap-3 bg-ink px-6 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent disabled:opacity-50"
                  >
                    Send message <Send className="h-3.5 w-3.5" />
                  </button>
                  <p className="text-[0.6rem] text-faint">Demo form — no message is actually sent.</p>
                </div>
              </form>
            )}
          </Reveal>

          <Reveal className="lg:col-span-5" variant="fade-left" delay={0.08}>
            <aside>
              <div className="border border-line bg-paper p-5">
                <ImageReveal>
                  <EditorialArt seed="folie-contact-reading-room" className="aspect-[16/10] w-full" label="The FOLIÉ reading room" compact />
                </ImageReveal>
                <StaggerGroup className="mt-5 space-y-4" stagger={0.07} y={14}>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <p className="text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">The reading room</p>
                      <p className="mt-1 text-[0.82rem] leading-relaxed text-ink">14 Drury Street<br />Dublin 2, D02 A321<br />Ireland</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <p className="text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">Email</p>
                      <a href={`mailto:${APP.supportEmail}`} className="mt-1 block text-[0.82rem] text-ink hover:text-accent">{APP.supportEmail}</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <p className="text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">Telephone</p>
                      <a href="tel:+35315550142" className="mt-1 block text-[0.82rem] text-ink hover:text-accent">+353 1 555 0142</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <p className="text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">Opening hours</p>
                      <p className="mt-1 text-[0.82rem] leading-relaxed text-ink">Mon–Sat, 10am–6pm<br />Sun, 12pm–5pm</p>
                    </div>
                  </div>
                </StaggerGroup>
              </div>

              <Reveal className="mt-4 border border-line bg-surface/40 p-5" delay={0.16}>
                <p className="eyebrow-accent">Before you write</p>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">
                  Many questions about delivery, returns and editions are answered in our FAQ. It may be the fastest way
                  to find what you need.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                  <Link to="/faq" className="link-underline text-[0.6rem] font-semibold uppercase tracking-[0.12em]">Read the FAQ</Link>
                  <Link to="/order-tracking" className="link-underline text-[0.6rem] font-semibold uppercase tracking-[0.12em]">Track an order</Link>
                </div>
              </Reveal>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  )
}
