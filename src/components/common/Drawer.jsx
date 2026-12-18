import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useScrollLock } from '@/hooks/useUI'
import { cn } from '@/utils/helpers'

export default function Drawer({
  open,
  onClose,
  title,
  eyebrow = 'FOLIÉ',
  children,
  footer,
  side = 'right',
  size = 'md',
  className,
  bodyClassName,
}) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  useScrollLock(open)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement
    const timer = setTimeout(() => closeRef.current?.focus(), 60)
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose?.()
      if (event.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusables = panel.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables.length) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('keydown', handleKey)
      previous?.focus?.()
    }
  }, [open, onClose])

  const sides = {
    right: open ? 'translate-x-0' : 'translate-x-full',
    left: open ? 'translate-x-0' : '-translate-x-full',
  }
  const sizes = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-xl', xl: 'max-w-2xl' }

  return createPortal(
    <div
      className={cn('fixed inset-0 z-[70]', open ? 'pointer-events-auto' : 'pointer-events-none')}
      aria-hidden={!open}
    >
      <div
        className={cn(
          'absolute inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity duration-500',
          open ? 'opacity-100' : 'opacity-0',
        )}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title || 'Dialog'}
        className={cn(
          'absolute bottom-0 top-0 flex w-full flex-col bg-paper shadow-soft transition-[transform,opacity] duration-500 ease-editorial will-change-transform',
          side === 'right' ? 'right-0 border-l border-line' : 'left-0 border-r border-line',
          sizes[size],
          sides[side],
          open ? 'opacity-100' : 'opacity-0',
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
          <div>
            <p className="eyebrow-accent">{eyebrow}</p>
            {title && <h2 className="mt-2 font-serif text-2xl">{title}</h2>}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="focus-ring -mr-2 flex h-10 w-10 items-center justify-center text-muted transition-colors hover:text-ink"
            aria-label="Close panel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div
          className={cn('flex-1 overflow-y-auto overscroll-contain', bodyClassName)}
          data-lenis-prevent
        >
          {children}
        </div>
        {footer && <div className="border-t border-line bg-surface/60 px-6 py-5 sm:px-8">{footer}</div>}
      </aside>
    </div>,
    document.body,
  )
}
