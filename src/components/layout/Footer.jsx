import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import BrandLogo from '@/components/common/BrandLogo'
import NewsletterForm from '@/components/common/NewsletterForm'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { footerColumns } from '@/data/navigation'
import { APP } from '@/config/api'

const policies = [
  { label: 'Privacy policy', to: '/privacy-policy' },
  { label: 'Terms & conditions', to: '/terms' },
  { label: 'Shipping policy', to: '/shipping-policy' },
  { label: 'Returns & refunds', to: '/returns-policy' },
]

/**
 * Footer uses a fixed dark palette (`cream` / `ink-deep` tokens) so it stays
 * readable and consistent in BOTH light and dark mode. It must never depend on
 * theme-flipping `paper`/`ink` values — that was the root cause of the dark-mode
 * text disappearance (see audit notes in the delivery summary).
 */
export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-cream/10 bg-ink-deep text-cream">
      <Reveal className="border-b border-cream/10" y={18}>
        <div className="container-editorial grid gap-8 py-12 md:grid-cols-[1fr_minmax(0,420px)] md:items-center md:gap-16 lg:py-14">
          <div>
            <p className="font-sans text-[0.58rem] font-semibold uppercase tracking-[0.28em] text-gold">
              Letters from the reading room
            </p>
            <p className="mt-3 max-w-lg font-serif text-2xl leading-tight text-cream sm:text-3xl">
              Twice a month, a considered note on what to read next.
            </p>
          </div>
          <NewsletterForm appearance="dark" compact buttonLabel="Join the list" />
        </div>
      </Reveal>

      <StaggerGroup className="container-editorial grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8" stagger={0.07} y={18}>
        <div className="lg:col-span-4">
          <BrandLogo size="md" tagline appearance="dark" />
          <p className="mt-6 max-w-xs text-[0.82rem] leading-relaxed text-cream-muted">
            A curated bookstore for literature, ideas and beautiful editions. Selected by readers, packed with care in Dublin, and sent around the world.
          </p>
          <div className="mt-7 space-y-2.5 text-[0.72rem] text-cream-muted">
            <a href={`mailto:${APP.supportEmail}`} className="group flex items-center gap-2.5 transition-colors hover:text-cream">
              <Mail className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span className="break-all">{APP.supportEmail}</span>
            </a>
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span>{APP.address}</span>
            </p>
            <a href="tel:+35315550142" className="flex items-center gap-2.5 transition-colors hover:text-cream">
              <Phone className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span>+353 1 555 0142</span>
            </a>
          </div>
        </div>

        {footerColumns.map((column) => (
          <nav key={column.title} className="lg:col-span-2" aria-label={column.title}>
            <p className="font-sans text-[0.56rem] font-semibold uppercase tracking-[0.24em] text-cream-faint">
              {column.title}
            </p>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[0.78rem] text-cream-muted transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="lg:col-span-2">
          <p className="font-sans text-[0.56rem] font-semibold uppercase tracking-[0.24em] text-cream-faint">
            Visit the reading room
          </p>
          <p className="mt-4 text-[0.78rem] leading-relaxed text-cream-muted">
            14 Drury Street<br />
            Dublin 2, D02 A321<br />
            Ireland
          </p>
          <p className="mt-3 text-[0.7rem] leading-relaxed text-cream-faint">
            Mon–Sat, 10am–6pm<br />
            Sun, 12pm–5pm
          </p>
          <Link
            to="/contact"
            className="group mt-5 inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-cream transition-colors hover:text-gold"
          >
            Plan a visit
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </StaggerGroup>

      <Reveal className="border-t border-cream/10" y={14}>
        <div className="container-editorial flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {policies.map((policy) => (
              <Link
                key={policy.to}
                to={policy.to}
                className="text-[0.62rem] uppercase tracking-[0.1em] text-cream-faint transition-colors hover:text-cream"
              >
                {policy.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-1 text-[0.62rem] text-cream-faint/90 sm:flex-row sm:items-center sm:gap-5">
            <span>© {new Date().getFullYear()} FOLIÉ. All rights reserved.</span>
            <span>Front-end demo — payments and accounts are simulated.</span>
          </div>
        </div>
      </Reveal>

      <div className="relative select-none overflow-hidden" aria-hidden="true">
        <p className="pointer-events-none -mb-[2.5vw] mt-2 whitespace-nowrap text-center font-serif text-[19vw] leading-[0.72] tracking-[0.06em] text-cream/[0.04]">
          FOLIÉ
        </p>
      </div>
    </footer>
  )
}
