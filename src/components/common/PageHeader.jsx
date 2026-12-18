import { cn } from '@/utils/helpers'
import Breadcrumbs from './Breadcrumbs'
import Reveal from './Reveal'

export default function PageHeader({
  eyebrow,
  title,
  italic,
  description,
  breadcrumbs = [],
  children,
  align = 'left',
  className,
  variant = 'paper',
}) {
  const isDark = variant === 'ink'
  return (
    <header
      className={cn(
        'relative overflow-hidden border-b',
        isDark ? 'border-paper/10 bg-ink text-paper' : 'border-line bg-surface/40',
        className,
      )}
    >
      <div className="container-editorial relative py-12 sm:py-16 lg:py-20">
        {breadcrumbs.length > 0 && (
          <Reveal variant="fade-down" y={10} duration={0.75} immediate>
            <Breadcrumbs items={breadcrumbs} className="mb-8" light={isDark} />
          </Reveal>
        )}
        <div
          className={cn(
            'flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between',
            align === 'center' && 'items-center text-center',
          )}
        >
          <div className="max-w-3xl">
            {eyebrow && (
              <Reveal variant="fade-up" y={14} duration={0.8} immediate>
                <p className={cn('mb-4', isDark ? 'eyebrow text-paper/50' : 'eyebrow-accent')}>{eyebrow}</p>
              </Reveal>
            )}
            <Reveal variant="fade-up" delay={0.06} y={22} duration={0.95} immediate>
              <h1
                className={cn(
                  'text-balance font-serif leading-[0.98] tracking-[-0.025em]',
                  'text-[2.6rem] sm:text-[3.6rem] lg:text-[4.4rem]',
                  isDark ? 'text-paper' : 'text-ink',
                )}
              >
                {title}{' '}
                {italic && (
                  <em className={cn('italic', isDark ? 'text-gold' : 'text-accent')}>{italic}</em>
                )}
              </h1>
            </Reveal>
            {description && (
              <Reveal variant="fade-in" delay={0.12} duration={0.9} immediate>
                <p
                  className={cn(
                    'mt-5 max-w-2xl text-pretty text-sm leading-relaxed sm:text-[0.95rem]',
                    isDark ? 'text-paper/60' : 'text-muted',
                  )}
                >
                  {description}
                </p>
              </Reveal>
            )}
          </div>
          {children && <Reveal variant="fade-up" delay={0.16} y={16} duration={0.85} className="shrink-0">{children}</Reveal>}
        </div>
      </div>
    </header>
  )
}
