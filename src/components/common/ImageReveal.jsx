import { cn } from '@/utils/helpers'

/**
 * Elegant image entrance driven by ScrollReveal.js.
 * The central manager adds the reveal callbacks; the CSS mask in index.css
 * wipes away from the element once ScrollReveal reports it revealed.
 */
export default function ImageReveal({
  children,
  className,
  variant = 'image',
  delay = 0,
  duration = 1.1,
  y = 0,
  once = true,
}) {
  return (
    <div
      className={cn('folio-image-reveal', className)}
      data-sr={variant}
      data-sr-delay={delay}
      data-sr-distance={Math.abs(y)}
      data-sr-duration={duration}
      data-sr-once={once ? 'true' : 'false'}
    >
      {children}
    </div>
  )
}
