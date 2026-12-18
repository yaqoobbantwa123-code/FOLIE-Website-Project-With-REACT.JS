import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/utils/helpers'
import Reveal from './Reveal'

export default function SectionHeader({
  eyebrow,
  number,
  title,
  italic,
  description,
  linkLabel,
  linkTo,
  align = 'left',
  light = false,
  appearance,
  className,
  titleClassName,
}) {
  // "dark" appearance = fixed cream palette for always-dark surfaces (theme-safe).
  const onDark = appearance === 'dark' || light
  return (
    <div
      className={cn(
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
        align === 'center' && 'md:flex-col md:items-center md:text-center',
        className,
      )}
    >
      <Reveal className={cn('max-w-2xl', align === 'center' && 'max-w-3xl')}>
        {(eyebrow || number) && (
          <div className={cn('mb-5 flex items-center gap-4', align === 'center' && 'justify-center')}>
            {number && (
              <span className={cn('font-serif text-xs italic', onDark ? 'text-cream-faint' : 'text-faint')}>
                {number}
              </span>
            )}
            <span className={cn('h-px w-8', onDark ? 'bg-cream/25' : 'bg-line')} aria-hidden="true" />
            <span className={cn('eyebrow', onDark && 'text-cream-muted')}>{eyebrow}</span>
          </div>
        )}
        <h2
          className={cn(
            'text-balance font-serif leading-[1.02] tracking-[-0.02em]',
            'text-[2.2rem] sm:text-[2.9rem] lg:text-[3.6rem]',
            onDark ? 'text-cream' : 'text-ink',
            titleClassName,
          )}
        >
          {title}{' '}
          {italic && <em className={cn('font-normal italic', onDark ? 'text-gold' : 'text-accent')}>{italic}</em>}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-5 max-w-xl text-pretty text-sm leading-relaxed sm:text-[0.95rem]',
              onDark ? 'text-cream-muted' : 'text-muted',
              align === 'center' && 'mx-auto',
            )}
          >
            {description}
          </p>
        )}
      </Reveal>
      {linkTo && linkLabel && (
        <Reveal delay={0.1} className="shrink-0">
          <Link
            to={linkTo}
            className={cn(
              'group inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition-colors',
              onDark ? 'text-cream-muted hover:text-cream' : 'text-ink hover:text-accent',
            )}
          >
            {linkLabel}
            <span
              className={cn(
                'folio-press flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-500 ease-editorial group-hover:translate-x-1',
                onDark ? 'border-cream/25 group-hover:border-cream/60' : 'border-line group-hover:border-accent',
              )}
            >
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
      )}
    </div>
  )
}
