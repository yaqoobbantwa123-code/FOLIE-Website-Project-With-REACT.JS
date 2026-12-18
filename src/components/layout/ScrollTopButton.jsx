import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { scrollToTop } from './SmoothScroll'
import { cn } from '@/utils/helpers'

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => scrollToTop({ immediate: false })}
      aria-label="Back to top"
      className={cn(
        'folio-press fixed bottom-5 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper/90 text-ink shadow-soft backdrop-blur transition-all duration-500 hover:border-accent hover:text-accent sm:bottom-7 sm:right-6',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  )
}
