import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  initScrollReveal,
  prefersReducedMotion,
  registerScrollReveals,
  resetScrollReveals,
  syncScrollReveals,
} from '@/lib/animations/scrollReveal'

/**
 * Owns the site-wide ScrollReveal lifecycle.
 * - One instance only, reset between routes so no stale store entries remain.
 * - A MutationObserver registers cards/states added by filters and dialogs.
 * - Reduced motion removes reveals entirely instead of hiding content.
 */
export default function ScrollRevealManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer
    let frame = 0

    const register = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        frame = 0
        if (prefersReducedMotion()) {
          resetScrollReveals()
          return
        }
        registerScrollReveals(document)
        syncScrollReveals()
      })
    }

    const onMotionChange = () => {
      resetScrollReveals()
      if (!media.matches) register()
    }

    observer = new MutationObserver(register)
    observer.observe(document.body, { childList: true, subtree: true })

    if (media.addEventListener) media.addEventListener('change', onMotionChange)
    else media.addListener(onMotionChange)

    return () => {
      observer.disconnect()
      if (frame) cancelAnimationFrame(frame)
      if (media.removeEventListener) media.removeEventListener('change', onMotionChange)
      else media.removeListener(onMotionChange)
      resetScrollReveals()
    }
  }, [])

  useEffect(() => {
    // Lazy route content mounts on the next frame; reset first so persistent
    // header/footer elements are re-registered cleanly for the new page.
    const frame = requestAnimationFrame(() => {
      resetScrollReveals()
      if (initScrollReveal()) {
        registerScrollReveals(document)
        syncScrollReveals()
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname])

  return null
}
