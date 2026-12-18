import { cn } from '@/utils/helpers'

/**
 * Declarative staggered ScrollReveal.js entrance.
 * Direct children are registered as one sequenced group by the central
 * manager, so grids animate consistently without duplicate ScrollTriggers.
 */
export default function StaggerGroup({
  children,
  className,
  variant = 'fade-up',
  stagger = 0.08,
  y = 24,
  x = 0,
  duration = 0.85,
  delay = 0,
  once = true,
  selector,
}) {
  const distance = x ? Math.abs(x) : Math.abs(y)

  return (
    <div
      className={cn(className)}
      data-sr-stagger={variant}
      data-sr-interval={stagger}
      data-sr-delay={delay}
      data-sr-distance={distance}
      data-sr-x={x}
      data-sr-duration={duration}
      data-sr-once={once ? 'true' : 'false'}
      data-sr-item-selector={selector === ':scope > *' ? undefined : selector}
    >
      {children}
    </div>
  )
}
