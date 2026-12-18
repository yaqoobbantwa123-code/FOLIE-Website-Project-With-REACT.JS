import ScrollReveal from 'scrollreveal'

/**
 * RESTORATION KILL SWITCH.
 * ScrollReveal.js hides `[data-sr]` nodes as soon as it initialises. When the
 * reveal callback does not run (fast scroll, route change, dynamic content,
 * viewport measurement mismatch), that hidden state becomes permanent and
 * content disappears. The website must never depend on an animation callback
 * to become visible, so the reveal layer is disabled here until a safe,
 * visibility-first implementation is proven. All declarative attributes stay
 * in the markup but are inert.
 */
export const ANIMATIONS_ENABLED = true

/**
 * Centralised ScrollReveal.js layer for FOLIÉ.
 *
 * Components only describe intent with `data-sr` / `data-sr-stagger`
 * attributes. This module owns the single ScrollReveal instance, creates the
 * presets, and resets/registers reveals when routes or dynamic content change.
 * GSAP/ScrollTrigger animations deliberately target different properties and
 * elements so the two systems never fight over `opacity` or `transform`.
 */

const EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'

const PRESETS = {
  'fade-up': { origin: 'bottom', distance: 26, scale: 1, duration: 0.82 },
  'fade-down': { origin: 'top', distance: 22, scale: 1, duration: 0.8 },
  'fade-left': { origin: 'left', distance: 34, scale: 1, duration: 0.88 },
  'fade-right': { origin: 'right', distance: 34, scale: 1, duration: 0.88 },
  'fade-in': { origin: 'bottom', distance: 0, scale: 1, duration: 0.9 },
  'scale-in': { origin: 'bottom', distance: 10, scale: 0.965, duration: 0.9 },
  image: { origin: 'bottom', distance: 16, scale: 1.02, duration: 1.05 },
  'image-left': { origin: 'left', distance: 26, scale: 1.015, duration: 1 },
  'image-right': { origin: 'right', distance: 26, scale: 1.015, duration: 1 },
}

let instance = null
const registered = new Set()

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function getScrollReveal() {
  if (!ANIMATIONS_ENABLED || typeof window === 'undefined') return null
  if (!instance) instance = ScrollReveal()
  return instance
}

const readSeconds = (element, attribute, fallback) => {
  const value = Number.parseFloat(element.getAttribute(attribute))
  return Number.isFinite(value) ? value : fallback
}

const buildOptions = (element, presetName, overrides = {}) => {
  const preset = PRESETS[presetName] || PRESETS['fade-up']
  const mobile = window.matchMedia('(max-width: 640px)').matches
  const x = Number.parseFloat(element.getAttribute('data-sr-x')) || 0
  let distance = readSeconds(element, 'data-sr-distance', preset.distance)
  if (x) distance = Math.abs(x)
  if (mobile) distance *= 0.62

  const duration = readSeconds(element, 'data-sr-duration', preset.duration) * 1000
  const immediate = element.getAttribute('data-sr-immediate') === 'true'
  const delay = immediate ? 0 : readSeconds(element, 'data-sr-delay', 0) * 1000
  const origin = x > 0 ? 'right' : x < 0 ? 'left' : preset.origin

  // CSS reads these to run the actual entrance animation. The animation starts
  // in the `beforeReveal` callback, i.e. after ScrollReveal's own delay has
  // elapsed, so no element is pre-hidden while waiting for its turn.
  element.style.setProperty('--sr-duration', `${duration}ms`)
  element.style.setProperty('--sr-distance', `${Math.round(distance)}px`)

  // SAFETY: ScrollReveal is used only as a timing trigger. It must never write
  // hidden opacity/transform state onto real content — those are what made the
  // previous implementation disappear. The injected visibility rule is
  // neutralised by the higher-specificity guard in index.css.
  return {
    distance: '0px',
    duration,
    delay,
    easing: EASING,
    interval: 0,
    mobile: true,
    desktop: true,
    opacity: 1,
    origin,
    reset: false,
    cleanup: false,
    scale: 1,
    rotate: { x: 0, y: 0, z: 0 },
    useDelay: 'always',
    // Trigger as soon as a node enters the viewport. This prevents very short
    // or late-measured editorial elements from being left hidden.
    viewFactor: 0,
    viewOffset: { top: 0, right: 0, bottom: 0, left: 0 },
    beforeReveal: (node) => {
      node.classList.add('is-revealing')
    },
    afterReveal: (node) => {
      node.classList.remove('is-revealing')
      node.classList.add('is-revealed')
    },
    ...overrides,
  }
}

const mark = (element) => {
  registered.add(element)
  element.setAttribute('data-sr-registered', '')
}

const unmark = (element) => {
  registered.delete(element)
  element.removeAttribute('data-sr-registered')
  element.classList.remove('is-revealing', 'is-revealed')
}

const prepareImage = (element) => element.classList.add('folio-image-reveal')

const registerSingle = (element) => {
  if (registered.has(element) || element.hasAttribute('data-sr-id')) return
  if (element.hasAttribute('data-sr-stagger')) return
  if (element.closest('[data-sr-stagger]')) return

  const sr = getScrollReveal()
  if (!sr || sr.noop) return

  const preset = element.getAttribute('data-sr') || 'fade-up'
  if (preset.startsWith('image')) prepareImage(element)

  sr.reveal(element, buildOptions(element, preset))
  mark(element)
}

const registerGroup = (group) => {
  const selector = group.getAttribute('data-sr-item-selector')
  const items = selector
    ? Array.from(group.querySelectorAll(selector))
    : Array.from(group.children)

  if (!items.length) return

  const sr = getScrollReveal()
  if (!sr || sr.noop) return

  const preset = group.getAttribute('data-sr-stagger') || 'fade-up'
  const interval = readSeconds(group, 'data-sr-interval', 0.08) * 1000
  const baseDelay = readSeconds(group, 'data-sr-delay', 0) * 1000
  const fresh = items.filter((item) => !registered.has(item) && !item.hasAttribute('data-sr-id'))

  // Register items individually with an increasing delay instead of relying on
  // ScrollReveal's interval sequencer. The sequencer can miss an item when a
  // fast scroll happens inside its short blocked window; explicit delays keep
  // the staggered look while every node still reveals on its own scroll event.
  const groupOptions = buildOptions(group, preset, { delay: baseDelay })
  const duration = group.style.getPropertyValue('--sr-duration')
  const distance = group.style.getPropertyValue('--sr-distance')

  fresh.forEach((item) => {
    const index = items.indexOf(item)
    // Give each child a preset so the CSS animation can pick a direction, and
    // copy the timing vars from the group registration.
    item.setAttribute('data-sr', preset)
    item.style.setProperty('--sr-duration', duration)
    item.style.setProperty('--sr-distance', distance)
    sr.reveal(item, { ...groupOptions, interval: 0, delay: baseDelay + index * interval })
    mark(item)
  })
  mark(group)
}

/**
 * Register every declarative reveal in a scope. Safe to call repeatedly:
 * already registered nodes are skipped, and dynamic additions are picked up.
 */
export function registerScrollReveals(scope = document) {
  if (!ANIMATIONS_ENABLED || prefersReducedMotion()) return
  const root = scope instanceof Element ? scope : document

  // Drop stale references from filtered/removed dynamic content so repeated
  // state changes cannot grow the registry indefinitely.
  registered.forEach((element) => {
    if (!element.isConnected) {
      if (instance && !instance.noop) instance.clean(element)
      unmark(element)
    }
  })

  const candidates = []
  if (root.matches?.('[data-sr], [data-sr-stagger]')) candidates.push(root)
  candidates.push(...root.querySelectorAll('[data-sr], [data-sr-stagger]'))

  // Groups first, so their children are never registered twice.
  candidates.filter((node) => node.hasAttribute('data-sr-stagger')).forEach(registerGroup)
  candidates
    .filter((node) => node.hasAttribute('data-sr'))
    .forEach(registerSingle)
}

/** Tear down all generated styles/listeners before a route re-registration. */
export function resetScrollReveals() {
  if (instance && !instance.noop) instance.destroy()
  registered.forEach(unmark)
  registered.clear()

  // Undo any state left by a previously enabled reveal layer (hot reload,
  // stale cache, or a route that mounted before the kill switch was applied).
  if (!ANIMATIONS_ENABLED && typeof document !== 'undefined') {
    document.documentElement.classList.remove('sr')
    document.querySelectorAll('[data-sr], [data-sr-stagger] > *').forEach((element) => {
      element.classList.remove('is-revealing', 'is-revealed')
      element.style.removeProperty('opacity')
      element.style.removeProperty('visibility')
      element.style.removeProperty('transform')
      element.removeAttribute('data-sr-id')
      element.removeAttribute('data-sr-registered')
    })
  }
}

export function initScrollReveal() {
  if (!ANIMATIONS_ENABLED || prefersReducedMotion()) {
    resetScrollReveals()
    return null
  }
  return getScrollReveal()
}

/** Re-evaluate viewport visibility after a batch of registrations. */
export function syncScrollReveals() {
  if (!ANIMATIONS_ENABLED) return
  const sr = getScrollReveal()
  if (sr && !sr.noop) sr.sync()
}
