import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, MapPin, Quote } from 'lucide-react'
import SEO from '@/components/common/SEO'
import PageHeader from '@/components/common/PageHeader'
import Reveal from '@/components/common/Reveal'
import ImageReveal from '@/components/common/ImageReveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import EditorialArt from '@/components/editorial/EditorialArt'
import { aboutStats, aboutStory, editorialValues } from '@/data/homepage'
import { getPressMentions, getTestimonials } from '@/services/catalogService'
import { APP } from '@/config/api'

export default function About() {
  const press = getPressMentions()
  const testimonials = getTestimonials()

  return (
    <>
      <SEO
        title="About FOLIÉ"
        description="FOLIÉ is a curated bookstore founded in Dublin in 2019. Every title is read by our booksellers before it reaches the shelf. Discover our story, values and reading room."
      />
      <PageHeader
        eyebrow="Founded in Dublin, 2019"
        title="The art of"
        italic="reading."
        description="A bookstore for literature, ideas and beautifully made editions. Selected by readers, packed with care, and sent around the world."
        breadcrumbs={[{ label: 'About' }]}
      >
        <div className="flex flex-col items-start gap-2 border-l border-line pl-6 lg:items-end">
          <p className="font-serif text-5xl leading-none text-line">Est. 2019</p>
          <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-faint">Dublin · Ireland</p>
        </div>
      </PageHeader>

      <section className="bg-paper py-14 sm:py-20">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <ImageReveal>
                <EditorialArt seed="folie-about-room" className="aspect-[4/5] w-full" label="The FOLIÉ reading room in Dublin" />
              </ImageReveal>
              <div className="absolute -bottom-4 -right-4 hidden h-24 w-24 border-b border-r border-gold/50 sm:block" aria-hidden="true" />
              <div className="absolute -left-4 -top-4 hidden h-16 w-16 border-l border-t border-gold/50 sm:block" aria-hidden="true" />
            </div>
            <p className="mt-4 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-faint">
              The reading room · 14 Drury Street, Dublin 2
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal variant="fade-right">
              <p className="eyebrow-accent">Our story</p>
              <h2 className="mt-3 font-serif text-3xl leading-[1.08] sm:text-[2.6rem]">
                We began with a small room, a good lamp and a stubborn idea.
              </h2>
            </Reveal>
            <StaggerGroup className="mt-6 space-y-5 border-l border-line pl-6 sm:pl-8" stagger={0.1} y={18}>
              {aboutStory.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-pretty text-[0.94rem] leading-[1.9] text-muted">
                  {paragraph}
                </p>
              ))}
            </StaggerGroup>
            <Reveal className="mt-8 flex flex-wrap items-center gap-4" delay={0.12}>
              <Link to="/shop" className="folio-press group inline-flex h-12 items-center gap-3 bg-ink px-6 text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent">
                Browse the collection
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link to="/contact" className="link-underline text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted hover:text-ink">
                Visit the reading room
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ink py-12 text-paper sm:py-16" aria-label="FOLIÉ in numbers">
        <StaggerGroup className="container-editorial grid gap-8 sm:grid-cols-2 lg:grid-cols-4" variant="scale-in" stagger={0.08}>
          {aboutStats.map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-4xl leading-none sm:text-5xl">{stat.value}</p>
              <p className="mt-2 text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-paper/40">{stat.label}</p>
            </div>
          ))}
        </StaggerGroup>
      </section>

      <section className="bg-surface/40 py-14 sm:py-20">
        <div className="container-editorial">
          <Reveal className="max-w-2xl">
            <p className="eyebrow-accent">What we believe</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">Three things we will not compromise.</h2>
          </Reveal>
          <StaggerGroup className="mt-10 grid gap-8 md:grid-cols-3" stagger={0.1}>
            {editorialValues.map((value) => (
              <article key={value.number} className="border-t border-line pt-5">
                <span className="font-serif text-sm italic text-faint">{value.number}</span>
                <h3 className="mt-4 font-serif text-2xl">{value.title}</h3>
                <p className="mt-3 text-[0.84rem] leading-relaxed text-muted">{value.body}</p>
              </article>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-20">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4" variant="fade-right">
            <p className="eyebrow-accent">In the press</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight">Quietly noticed.</h2>
            <p className="mt-4 max-w-sm text-[0.86rem] leading-relaxed text-muted">
              We do not run campaigns for our own sake. But when people who care about books write about us, we are
              glad — and grateful.
            </p>
          </Reveal>
          <div className="lg:col-span-8">
            <StaggerGroup className="divide-y divide-line border-y border-line" stagger={0.07} y={16}>
              {press.map((mention) => (
                <div key={mention.name} className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <span className="shrink-0 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-faint">{mention.name}</span>
                  <p className="font-serif text-xl italic leading-snug text-ink sm:text-right">“{mention.quote}”</p>
                </div>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-surface/40 py-14 sm:py-20">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <Quote className="h-8 w-8 text-accent/50" strokeWidth={1.2} />
            <blockquote className="mt-5 font-serif text-[1.8rem] leading-[1.35] text-ink sm:text-[2.2rem]">
              “{testimonials[0]?.quote}”
            </blockquote>
            <p className="mt-4 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-faint">
              {testimonials[0]?.name} · {testimonials[0]?.location}
            </p>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow-accent">The reading room</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight">Come and sit with the books.</h2>
            <p className="mt-4 text-[0.9rem] leading-[1.85] text-muted">
              Our Dublin reading room is open six days a week. There is a table by the window, a kettle, and no
              expectation that you will buy anything. Author evenings run through the year, and the booksellers are
              always happy to talk.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="border border-line bg-paper p-4">
                <p className="inline-flex items-center gap-2 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">
                  <MapPin className="h-3.5 w-3.5 text-accent" /> Address
                </p>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">{APP.address}<br />Dublin 2, Ireland</p>
              </div>
              <div className="border border-line bg-paper p-4">
                <p className="inline-flex items-center gap-2 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-faint">
                  <BookOpen className="h-3.5 w-3.5 text-accent" /> Opening hours
                </p>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-muted">Mon”“Sat, 10am”“6pm<br />Sun, 12am”“5pm</p>
              </div>
            </div>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-accent hover:text-ink">
              Plan your visit <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

