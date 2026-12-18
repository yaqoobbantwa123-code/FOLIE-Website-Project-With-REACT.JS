import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useScrollLock } from '@/hooks/useUI'
import { cn } from '@/utils/helpers'

export default function Modal({ open, onClose, title, eyebrow, children, size = 'lg', className, hideClose = false }) {
  const closeRef = useRef(null)
  useScrollLock(open)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement
    const timer = setTimeout(() => closeRef.current?.focus(), 60)
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose?.()
    }
    document.addEventListener('keydown', handleKey)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('keydown', handleKey)
      previous?.focus?.()
    }
  }, [open, onClose])

  const sizes = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl' }

  return createPortal(
    <div className={cn('fixed inset-0 z-[80]', open ? 'pointer-events-auto' : 'pointer-events-none')}>
      <div
        className={cn(
          'absolute inset-0 bg-ink/50 backdrop-blur-[2px] transition-opacity duration-300',
          open ? 'opacity-100' : 'opacity-0',
        )}
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute inset-0 flex items-start justify-center overflow-y-auto p-4 sm:items-center sm:p-8" data-lenis-prevent>
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Dialog'}
          className={cn(
            'relative w-full bg-paper shadow-lift transition-all duration-500 ease-editorial will-change-transform',
            open ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-5 scale-[0.985] opacity-0',
            sizes[size],
            className,
          )}
        >
          {!hideClose && (
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="focus-ring absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-paper/80 text-muted backdrop-blur transition-colors hover:text-ink"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>
          )}
          {(title || eyebrow) && (
            <div className="border-b border-line px-6 py-5 pr-16 sm:px-8">
              {eyebrow && <p className="eyebrow-accent">{eyebrow}</p>}
              {title && <h2 className="mt-2 font-serif text-2xl">{title}</h2>}
            </div>
          )}
          {children}
        </div>
      </div>
    </div>,
    document.body,
  )
}
