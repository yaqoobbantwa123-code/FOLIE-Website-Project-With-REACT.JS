import { cn } from '@/utils/helpers'

/**
 * Declarative ScrollReveal.js wrapper.
 * The shared manager in `ScrollRevealManager` turns these attributes into a
 * single, centralised reveal instance; no per-component GSAP listeners.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  className,
  variant,
  delay = 0,
  y = 24,
  x = 0,
  duration = 0.9,
  once = true,
  immediate = false,
  ...props
}) {
  const distance = x ? Math.abs(x) : Math.abs(y)
  const preset =
    variant ||
    (distance === 0 ? 'fade-in' : x > 0 ? 'fade-right' : x < 0 ? 'fade-left' : y < 0 ? 'fade-down' : 'fade-up')

  return (
    <Tag
      className={cn(className)}
      data-sr={preset}
      data-sr-delay={delay}
      data-sr-distance={distance}
      data-sr-x={x}
      data-sr-duration={duration}
      data-sr-once={once ? 'true' : 'false'}
      data-sr-immediate={immediate ? 'true' : undefined}
      {...props}
    >
      {children}
    </Tag>
  )
}
