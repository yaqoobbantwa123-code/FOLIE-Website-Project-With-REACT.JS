import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

let lenisInstance = null

export const getLenis = () => lenisInstance

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const scrollToTop = ({ immediate = true } = {}) => {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { immediate, force: true })
  } else {
    window.scrollTo({ top: 0, behavior: immediate || prefersReducedMotion() ? 'auto' : 'smooth' })
  }
}

const getAnchorTarget = (hash) => {
  if (!hash || hash === '#') return null
  let id = hash.slice(1)
  try {
    id = decodeURIComponent(id)
  } catch {
    // Keep the raw id for malformed escape sequences.
  }
  const byId = document.getElementById(id)
  if (byId) return byId
  try {
    return document.querySelector(hash)
  } catch {
    return null
  }
}

export const scrollToElement = (target, { offset = -96, immediate = false } = {}) => {
  const resolved = typeof target === 'string' ? getAnchorTarget(target) : target
  if (!resolved) return
  const reduce = prefersReducedMotion()
  // Lenis already honours CSS `scroll-margin-top`; avoid doubling it with the
  // manual offset used for targets that do not declare one.
  const scrollMargin = parseFloat(getComputedStyle(resolved).scrollMarginTop) || 0
  const lenisOffset = scrollMargin ? 0 : offset
  if (lenisInstance) {
    lenisInstance.scrollTo(resolved, { offset: lenisOffset, immediate: immediate || reduce, force: true })
  } else {
    const top = resolved.getBoundingClientRect().top + window.scrollY - (scrollMargin || -offset)
    window.scrollTo({ top: Math.max(0, top), behavior: immediate || reduce ? 'auto' : 'smooth' })
  }
}

/**
 * The site's single Lenis instance, synchronised with GSAP ScrollTrigger.
 * - Rebuilt only when reduced-motion preference changes; never duplicated.
 * - Handles route changes, hash/anchor links, and ScrollTrigger refresh.
 * - ScrollReveal.js reads native scroll events emitted by Lenis, so no extra
 *   bridge or second scroll controller is needed.
 */
export default function SmoothScroll() {
  const location = useLocation()
  const lenisRef = useRef(null)
  const [reduced, setReduced] = useState(() => prefersReducedMotion())

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event) => setReduced(event.matches)
    if (media.addEventListener) media.addEventListener('change', onChange)
    else media.addListener(onChange)
    return () => {
      if (media.removeEventListener) media.removeEventListener('change', onChange)
      else media.removeListener(onChange)
    }
  }, [])

  useEffect(() => {
    if (reduced) return undefined

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      syncTouch: false,
      anchors: false, // we handle anchors ourselves for consistent offset
    })
    lenisRef.current = lenis
    lenisInstance = lenis

    const update = (time) => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    // Keep ScrollTrigger measurements in sync as images/fonts settle.
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh, { once: true })
    const fontsReady = document.fonts?.ready?.then(() => ScrollTrigger.refresh()).catch(() => {})

    return () => {
      window.removeEventListener('load', refresh)
      gsap.ticker.remove(update)
      lenis.off('scroll', ScrollTrigger.update)
      lenis.destroy()
      lenisRef.current = null
      lenisInstance = null
      void fontsReady
    }
  }, [reduced])

  // Route navigation: jump to top (or to hash target) then refresh triggers.
  useEffect(() => {
    const hash = location.hash

    const run = () => {
      if (hash) {
        const target = getAnchorTarget(hash)
        if (target) {
          scrollToElement(target, { offset: -96, immediate: false })
          // Refresh after the scroll settles so trigger positions are accurate.
          window.setTimeout(() => ScrollTrigger.refresh(), reduced ? 0 : 450)
          return
        }
      }
      // New page without hash: go to top.
      if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true, force: true })
      else window.scrollTo(0, 0)
      ScrollTrigger.refresh()
    }

    // Two RAFs let Suspense/lazy route content mount before measuring; the
    // delayed refresh also covers late-loaded chunks and route content.
    const raf1 = requestAnimationFrame(() => requestAnimationFrame(run))
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 350)
    return () => {
      cancelAnimationFrame(raf1)
      window.clearTimeout(refreshTimer)
    }
  }, [location.pathname, location.hash, reduced])

  // In-page anchor clicks (hash links) for consistent smooth behavior.
  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = event.target.closest?.('a[href*="#"]')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      if (!href || href === '#') return
      const url = new URL(href, window.location.href)
      if (url.pathname !== window.location.pathname) return
      if (!url.hash) return
      const target = getAnchorTarget(url.hash)
      if (!target) return
      event.preventDefault()
      scrollToElement(target, { offset: -96 })
      // Update hash without a native jump.
      window.history.pushState(null, '', url.hash)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}

export const useSmoothScroll = () =>
  useCallback((target) => {
    scrollToElement(target)
  }, [])
