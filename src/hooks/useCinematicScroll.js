import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Restrained GSAP/ScrollTrigger parallax for decorative editorial elements.
 * Only targets `[data-parallax]` nodes, never elements owned by
 * ScrollReveal.js, and is disabled on mobile/reduced motion.
 */
export function useEditorialParallax(ref, { selector = '[data-parallax]', amount = 22 } = {}) {
  useLayoutEffect(() => {
    const root = ref.current
    if (!root || reduced() || window.matchMedia('(max-width: 767px)').matches) return undefined

    const nodes = Array.from(root.querySelectorAll(selector))
    if (!nodes.length) return undefined

    const context = gsap.context(() => {
      nodes.forEach((node, index) => {
        const direction = index % 2 === 0 ? 1 : -1
        gsap.fromTo(
          node,
          { y: amount * direction },
          {
            y: -amount * direction,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        )
      })
    }, root)

    return () => context.revert()
  }, [ref, selector, amount])
}

/** Scrubbed reading progress for long editorial articles. */
export function useReadingProgress(scopeRef, barRef) {
  useLayoutEffect(() => {
    const root = scopeRef.current
    const bar = barRef.current
    if (!root || !bar || reduced()) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      )
    }, root)

    return () => context.revert()
  }, [scopeRef, barRef])
}
