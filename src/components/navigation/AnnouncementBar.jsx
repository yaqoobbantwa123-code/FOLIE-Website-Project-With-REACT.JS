import { useState } from 'react'
import { X } from 'lucide-react'
import { useUIStore } from '@/store/uiStore'
import { announcements } from '@/data/navigation'
import { useEffect } from 'react'
import { cn } from '@/utils/helpers'

export default function AnnouncementBar() {
  const visible = useUIStore((state) => state.announcementVisible)
  const dismiss = useUIStore((state) => state.dismissAnnouncement)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!visible) return
    const timer = setInterval(() => setIndex((current) => (current + 1) % announcements.length), 5200)
    return () => clearInterval(timer)
  }, [visible])

  if (!visible) return null

  return (
    <div className="relative z-[60] bg-ink text-paper">
      <div className="container-editorial flex h-9 items-center justify-center px-8">
        <div className="relative flex h-full items-center overflow-hidden" aria-live="polite">
          {announcements.map((message, messageIndex) => (
            <p
              key={message}
              className={cn(
                'absolute inset-0 flex items-center justify-center whitespace-nowrap text-center transition-all duration-700',
                messageIndex === index ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0',
              )}
              aria-hidden={messageIndex !== index}
            >
              <span className="hidden font-sans text-[0.58rem] font-medium uppercase tracking-[0.18em] sm:inline">
                {message}
              </span>
              <span className="font-sans text-[0.52rem] font-medium uppercase tracking-[0.12em] sm:hidden">
                {message.length > 46 ? `${message.slice(0, 43)}…` : message}
              </span>
            </p>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="focus-ring folio-press absolute right-3 top-1/2 -translate-y-1/2 p-1 text-paper/50 transition-colors duration-300 hover:text-paper"
      >
        <X className="h-3.5 w-3.5" />
      </button>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-ink to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-ink to-transparent" aria-hidden="true" />
    </div>
  )
}
