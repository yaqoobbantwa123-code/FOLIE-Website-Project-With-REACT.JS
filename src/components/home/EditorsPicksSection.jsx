import { Link } from 'react-router-dom'
import { ArrowRight, Quote } from 'lucide-react'
import SectionHeader from '@/components/common/SectionHeader'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import ImageReveal from '@/components/common/ImageReveal'
import BookCover from '@/components/books/BookCover'
import Price from '@/components/common/Price'
import { getEditorsPicks } from '@/services/catalogService'

export default function EditorsPicksSection() {
  const picks = getEditorsPicks(6)
  const lead = picks[0]
  const secondary = picks[1]
  const list = picks.slice(2, 6)

  if (!lead) return null

  return (
    <section className="relative overflow-hidden border-b border-line bg-surface/70 py-20 sm:py-24 lg:py-28">
      <div className="container-editorial">
        <SectionHeader
          number="06"
          eyebrow="The editor's shelf"
          title="Books that"
          italic="stay with us."
          description="Not the books with the biggest campaigns — the ones our editors press into each other’s hands. A personal shelf, made public."
          linkLabel="Explore editor's picks"
          linkTo="/editors-picks"
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative lg:col-span-5" variant="fade-right">
            <div className="relative mx-auto max-w-[400px] lg:mx-0 lg:max-w-none">
              <div className="relative z-10 w-[62%] -rotate-[2deg]">
                <ImageReveal>
                  <Link to={`/book/${lead.slug}`} aria-label={`View ${lead.title}`}>
                    <BookCover book={lead} />
                  </Link>
                </ImageReveal>
              </div>
              {secondary && (
                <div className="absolute -bottom-8 right-0 z-20 w-[42%] rotate-[4deg] transition-transform duration-700 hover:rotate-[2deg]">
                  <ImageReveal delay={0.12} variant="image-right">
                    <Link to={`/book/${secondary.slug}`} aria-label={`View ${secondary.title}`}>
                      <BookCover book={secondary} />
                    </Link>
                  </ImageReveal>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-[14%] left-[4%] z-0 h-[68%] max-w-[300px] border border-line" aria-hidden="true" />
              <Quote className="absolute -left-2 top-2 h-8 w-8 text-accent/30" strokeWidth={1} aria-hidden="true" />
            </div>

            <Reveal className="relative z-30 mt-16 border border-line bg-paper/95 p-5 shadow-soft backdrop-blur-sm sm:mt-20 lg:mt-24 lg:max-w-sm" variant="scale-in" delay={0.1}>
              <p className="font-serif text-[1.02rem] italic leading-relaxed text-ink">
                “The best books do not announce themselves. They wait until you are ready, and then they change the shape of the room.”
              </p>
              <div className="mt-3 flex items-center gap-2.5 border-t border-line pt-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sand font-serif text-[0.55rem]">MB</span>
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-muted">
                  Margot Bell — Editorial Director
                </p>
              </div>
            </Reveal>
          </Reveal>

          <div className="lg:col-span-7">
            <StaggerGroup className="border-t border-line" stagger={0.07} variant="fade-left">
              {list.map((book, index) => (
                <div key={book.id} className="group border-b border-line">
                  <Link to={`/book/${book.slug}`} className="flex gap-5 py-5 transition-colors sm:gap-6 sm:py-6">
                    <span className="w-5 shrink-0 pt-1 font-serif text-[0.7rem] italic text-faint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="w-16 shrink-0 transition-transform duration-500 ease-editorial group-hover:-translate-y-1 sm:w-20">
                      <BookCover book={book} showSpine={false} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-accent">
                        {book.category?.name} · Editor’s pick
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl leading-tight transition-colors group-hover:text-accent sm:text-2xl">
                        {book.title}
                      </h3>
                      <p className="mt-0.5 text-[0.62rem] uppercase tracking-[0.12em] text-muted">{book.author?.name}</p>
                      <p className="mt-2 line-clamp-2 max-w-xl text-[0.82rem] leading-relaxed text-muted">
                        {book.description}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-4">
                        <Price price={book.price} originalPrice={book.originalPrice} size="sm" />
                        <span className="inline-flex items-center gap-1 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-ink transition-colors group-hover:text-accent">
                          Read more <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  )
}
