# FOLIÉ animation system

## Ownership

- `scrollReveal.js` — the only ScrollReveal.js instance and all reveal presets.
- `ScrollRevealManager.jsx` — route reset, dynamic-content registration, reduced-motion teardown.
- `Reveal`, `StaggerGroup`, `ImageReveal` — declarative wrappers used by pages/components.
- `useCinematicScroll.js` — the only additional GSAP/ScrollTrigger layer, limited to decorative parallax and reading progress.
- `SmoothScroll.jsx` — the only Lenis instance, synced with ScrollTrigger.

## Declarative API

```jsx
<Reveal variant="fade-up" delay={0.08}>...</Reveal>
<Reveal variant="fade-left">...</Reveal>
<Reveal variant="scale-in">...</Reveal>
<StaggerGroup variant="fade-up" stagger={0.06}>{cards}</StaggerGroup>
<ImageReveal variant="image-right">...</ImageReveal>
```

Available variants: `fade-up`, `fade-down`, `fade-left`, `fade-right`, `fade-in`, `scale-in`, `image`, `image-left`, `image-right`.

## Visibility-first rule (critical)

ScrollReveal.js is a **timing trigger only**. It is configured with `opacity: 1`,
`distance: 0` and `scale: 1`, so it never writes a hidden `opacity`/`transform`
onto content. Its `visibility: hidden` stylesheet is neutralised by a
higher-specificity `html [data-sr] { visibility: visible !important }` guard.
The actual entrance runs in CSS on the `is-revealing` / `is-revealed` classes
added by the callbacks, using `translate`, `scale`, `filter` and `clip-path`.
If JS or ScrollReveal fails, no callback class is added and the page simply
stays static and fully visible.

## Rules

1. Never instantiate ScrollReveal, Lenis, or ScrollTrigger in a page/component.
2. Never reintroduce `opacity: 0` or `visibility: hidden` as a pre-animation state on content.
3. Repeated dynamic cards belong in a keyed `StaggerGroup`. Each child gets its own increasing delay and its own CSS animation, so filtered/paginated additions reveal reliably.
4. `Reveal immediate` opts a node out of the delay.
5. Reduced motion skips registration entirely; global CSS also collapses any animation duration.
6. GSAP/ScrollTrigger effects only target `[data-parallax]` or reading-progress nodes; the hero intro is CSS-driven and visibility-first too.
7. Lenis remains the single smooth-scroll instance; it does not own content visibility.
