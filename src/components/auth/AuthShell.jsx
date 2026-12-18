import { Link } from 'react-router-dom'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import BrandLogo from '@/components/common/BrandLogo'
import SEO from '@/components/common/SEO'
import Reveal from '@/components/common/Reveal'
import { cn } from '@/utils/helpers'

/**
 * Shared shell for the five authentication screens. Authentication is
 * simulated in this front-end demo -- the notice is part of the design, not an
 * afterthought.
 */
export default function AuthShell({
  eyebrow,
  title,
  italic,
  description,
  children,
  footer,
  seoTitle,
  seoDescription,
  wide = false,
}) {
  return (
    <>
      <SEO
        title={seoTitle || title}
        description={seoDescription || 'Sign in to your FOLIE reading room. Authentication is simulated in this front-end demo.'}
        noIndex
      />

      <section className="bg-paper">
        <div className="container-editorial py-8 sm:py-12 lg:py-16">
          <Reveal variant="scale-in" y={18} duration={1} immediate className="mx-auto max-w-5xl">
            <div className="grid overflow-hidden border border-line bg-paper shadow-soft lg:grid-cols-[0.92fr_1.08fr]">
              <div className="relative hidden flex-col justify-between overflow-hidden bg-ink-deep p-10 text-cream lg:flex">
                <Reveal variant="fade-in" delay={0.08} duration={0.9} immediate className="relative z-10">
                  <BrandLogo size="md" tagline appearance="dark" />
                </Reveal>

                <div className="relative z-10 py-16">
                  <Reveal variant="fade-up" delay={0.14} y={16} duration={0.85} immediate>
                    <p className="font-sans text-[0.56rem] font-semibold uppercase tracking-[0.28em] text-gold">
                      The reading room
                    </p>
                  </Reveal>
                  <Reveal variant="fade-up" delay={0.2} y={22} duration={1} immediate>
                    <p className="mt-6 font-serif text-[2.1rem] leading-[1.15] text-cream">
                      &ldquo;A book is a place<br />you can return to.&rdquo;
                    </p>
                  </Reveal>
                  <Reveal variant="fade-in" delay={0.3} duration={0.9} immediate>
                    <p className="mt-5 max-w-[240px] text-[0.78rem] leading-relaxed text-cream-muted">
                      Save your reading list, follow your parcels and keep the books you love in one quiet place.
                    </p>
                  </Reveal>
                </div>

                <Reveal variant="fade-in" delay={0.36} duration={0.9} immediate className="relative z-10 border-t border-cream/10 pt-5">
                  <p className="flex items-center gap-2 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-cream-muted">
                    <ShieldCheck className="h-3.5 w-3.5 text-gold" /> Demo authentication
                  </p>
                  <p className="mt-2 text-[0.66rem] leading-relaxed text-cream-faint">
                    No credentials are verified and no email is sent. Data stays in this browser.
                  </p>
                </Reveal>

                <div className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full border border-cream/10" aria-hidden="true" />
                <div className="pointer-events-none absolute -right-10 top-1/3 h-44 w-44 rounded-full border border-gold/20" aria-hidden="true" />
                <div className="pointer-events-none absolute -left-16 bottom-10 h-52 w-52 rounded-full border border-cream/[0.07]" aria-hidden="true" />
              </div>

              <div className={cn('p-6 sm:p-10 lg:p-12', wide && 'lg:p-10')}>
                <div className="flex items-center justify-between gap-4 lg:hidden">
                  <BrandLogo size="sm" />
                  <Link to="/" className="text-[0.58rem] uppercase tracking-[0.12em] text-faint transition-colors hover:text-ink">
                    Home
                  </Link>
                </div>

                <div className="mt-8 lg:mt-0">
                  <Reveal variant="fade-up" delay={0.06} y={14} duration={0.8} immediate>
                    <p className="eyebrow-accent">{eyebrow}</p>
                  </Reveal>
                  <Reveal variant="fade-up" delay={0.12} y={20} duration={0.95} immediate>
                    <h1 className="mt-3 font-serif text-[2.1rem] leading-[1.02] tracking-[-0.02em] sm:text-[2.6rem]">
                      {title} {italic && <em className="italic text-accent">{italic}</em>}
                    </h1>
                  </Reveal>
                  {description && (
                    <Reveal variant="fade-in" delay={0.18} duration={0.85} immediate>
                      <p className="mt-3 text-[0.82rem] leading-relaxed text-muted">{description}</p>
                    </Reveal>
                  )}
                </div>

                <Reveal variant="fade-up" delay={0.22} y={16} duration={0.9} immediate className="mt-8">
                  {children}
                </Reveal>

                {footer && (
                  <Reveal variant="fade-in" delay={0.3} duration={0.8} immediate className="mt-8 border-t border-line pt-6">
                    {footer}
                  </Reveal>
                )}

                <Link
                  to="/"
                  className="mt-8 inline-flex items-center gap-2 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-faint transition-colors hover:text-ink"
                >
                  <ArrowLeft className="h-3 w-3" /> Back to the bookshop
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
