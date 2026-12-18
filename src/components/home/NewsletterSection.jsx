import NewsletterForm from '@/components/common/NewsletterForm'
import Reveal from '@/components/common/Reveal'
import { Check } from 'lucide-react'

const benefits = ['Two letters a month, never more', 'First access to signed editions', 'Reading notes from our editors']

export default function NewsletterSection() {
  return (
    <section className="relative overflow-hidden border-b border-cream/10 bg-[#2C3630] py-20 text-cream sm:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="container-editorial h-full">
          <span className="absolute inset-y-0 left-[30%] w-px bg-cream/[0.06]" />
          <span className="absolute inset-y-0 left-[70%] w-px bg-cream/[0.06]" />
        </div>
        <div className="absolute -bottom-32 -right-24 h-[420px] w-[420px] rounded-full border border-cream/[0.07]" />
        <div className="absolute -bottom-20 -right-10 h-[300px] w-[300px] rounded-full border border-cream/[0.07]" />
      </div>

      <div className="container-editorial relative grid gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow-accent text-gold">The Sunday letter</p>
          <h2 className="mt-4 max-w-lg text-balance font-serif text-[2.2rem] leading-[1.08] text-cream sm:text-[2.9rem] lg:text-[3.3rem]">
            A quiet letter for a <em className="italic text-gold">reading life.</em>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-cream-muted">
            New books worth your attention, essays from the reading room, and the occasional recommendation from a bookseller. Written by people, not algorithms.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6 lg:pl-10">
          <div className="border border-cream/15 bg-[#25302A]/70 p-6 backdrop-blur-sm sm:p-8">
            <p className="font-serif text-xl text-cream">Join 18,000 readers.</p>
            <p className="mt-1 text-[0.7rem] text-cream-muted">No noise. Unsubscribe whenever you like.</p>
            <NewsletterForm appearance="dark" className="mt-6" buttonLabel="Subscribe" />
            <ul className="mt-6 space-y-2 border-t border-cream/10 pt-5">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2.5 text-[0.68rem] text-cream-muted">
                  <Check className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.58rem] leading-relaxed text-cream-faint">
              Demo signup only — no data is stored on a server and no email will be sent.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
