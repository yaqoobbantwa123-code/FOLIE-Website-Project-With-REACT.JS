import { useState } from 'react'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import SectionHeader from '@/components/common/SectionHeader'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { getTestimonials, getPressMentions } from '@/services/catalogService'
import { cn } from '@/utils/helpers'

export default function TestimonialsSection() {
  const testimonials = getTestimonials()
  const press = getPressMentions()
  const [index, setIndex] = useState(0)
  const active = testimonials[index]

  const go = (direction) => {
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length)
  }

  return (
    <section className="border-b border-line bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-editorial">
        <SectionHeader
          number="10"
          eyebrow="From our readers"
          title="What stays"
          italic="with them."
          align="center"
          className="text-center"
        />

        <Reveal variant="fade-up" delay={0.06} className="relative mx-auto mt-12 max-w-4xl text-center">
          <Quote className="mx-auto h-8 w-8 text-accent/30" strokeWidth={1} aria-hidden="true" />
          <div key={active.id} className="animate-fade-up">
            <blockquote className="mt-6 text-balance font-serif text-[1.5rem] leading-[1.45] text-ink sm:text-[1.9rem] lg:text-[2.2rem]">
              “{active.quote}”
            </blockquote>
            <div className="mt-8 flex flex-col items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sand font-serif text-sm text-ink">
                {active.initials}
              </span>
              <div>
                <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink">{active.name}</p>
                <p className="mt-1 text-[0.6rem] uppercase tracking-[0.12em] text-faint">
                  {active.role} · {active.location}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => go(-1)}
              className="folio-press focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              aria-label="Previous testimonial"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Reader testimonials">
              {testimonials.map((testimonial, dot) => (
                <button
                  key={testimonial.id}
                  type="button"
                  onClick={() => setIndex(dot)}
                  aria-label={`Testimonial ${dot + 1}`}
                  aria-selected={dot === index}
                  role="tab"
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-500',
                    dot === index ? 'w-6 bg-accent' : 'w-1.5 bg-line hover:bg-faint',
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              className="folio-press focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              aria-label="Next testimonial"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </Reveal>

        <StaggerGroup
          className="mt-16 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 md:grid-cols-4"
          variant="fade-up"
          stagger={0.06}
          delay={0.04}
        >
          {press.map((mention) => (
            <div key={mention.name} className="folio-lift text-center">
              <p className="font-serif text-lg text-ink sm:text-xl">{mention.name}</p>
              <p className="mt-1 text-[0.56rem] uppercase tracking-[0.14em] text-faint">{mention.quote}</p>
            </div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
