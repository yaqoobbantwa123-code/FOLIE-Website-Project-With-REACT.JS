import { useEffect, useRef, useState } from 'react'

/**
 * Premium initial loading experience for FOLIÉ.
 * - Brand-led, editorial reveal (no spinner).
 * - Progress reflects real readiness (fonts + window load) with a gentle
 *   animated baseline so it never feels stuck.
 * - Exits smoothly and never blocks permanently (hard max lifetime).
 * - Respects prefers-reduced-motion.
 */
export default function InitialLoader() {
  const [progress, setProgress] = useState(8)
  const [phase, setPhase] = useState('enter') // enter | exit | done
  const doneRef = useRef(false)
  const progressRef = useRef(8)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    root.classList.add('folie-loading')

    const setP = (value) => {
      const next = Math.min(100, Math.max(progressRef.current, value))
      progressRef.current = next
      setProgress(next)
    }

    // Gentle baseline progress so the bar feels alive even on fast loads.
    let raf
    const start = performance.now()
    const tick = (now) => {
      if (doneRef.current) return
      const elapsed = now - start
      // Ease toward 90% over ~2.2s; never claim completion until truly ready.
      const target = 90 * (1 - Math.exp(-elapsed / 1200))
      setP(Math.max(8, target))
      raf = window.requestAnimationFrame(tick)
    }
    raf = window.requestAnimationFrame(tick)

    const finish = () => {
      if (doneRef.current) return
      doneRef.current = true
      window.cancelAnimationFrame(raf)
      setP(100)

      const exitDelay = reduce ? 0 : 420
      const removeDelay = reduce ? 0 : 980
      window.setTimeout(() => setPhase('exit'), exitDelay)
      window.setTimeout(() => {
        setPhase('done')
        root.classList.remove('folie-loading')
      }, exitDelay + removeDelay)
    }

    const whenReady = async () => {
      try {
        // Wait for fonts (brand typography) and the window load event.
        const fonts = document.fonts?.ready ? document.fonts.ready : Promise.resolve()
        const load = new Promise((resolve) => {
          if (document.readyState === 'complete') resolve()
          else window.addEventListener('load', resolve, { once: true })
        })
        await Promise.all([fonts, load])
      } catch {
        // Never block the experience on a readiness check failure.
      } finally {
        finish()
      }
    }

    whenReady()

    // Hard safety cap: never block the site, even if a resource hangs.
    const hardCap = window.setTimeout(finish, 4200)

    return () => {
      window.cancelAnimationFrame(raf)
      window.clearTimeout(hardCap)
      root.classList.remove('folie-loading')
    }
  }, [])

  if (phase === 'done') return null

  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <div
      className={`folio-loader ${phase === 'exit' ? 'is-exit' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading FOLIÉ"
    >
      <div className="folio-loader__inner">
        <p className="folio-loader__eyebrow">
          <span className="folio-loader__eyebrow-line" aria-hidden="true" />
          <span className="folio-loader__eyebrow-text">The Art of Reading</span>
          <span className="folio-loader__eyebrow-line" aria-hidden="true" />
        </p>

        <div className="folio-loader__mark" aria-hidden="true">
          {/* Abstract opening folio / book mark */}
          <svg viewBox="0 0 120 84" width="120" height="84" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g className="folio-loader__book">
              <path className="folio-loader__cover folio-loader__cover--left" d="M60 14 L14 8 L14 74 L60 80 Z" />
              <path className="folio-loader__cover folio-loader__cover--right" d="M60 14 L106 8 L106 74 L60 80 Z" />
              <path className="folio-loader__page folio-loader__page--1" d="M60 16 L22 11 L22 70 L60 76 Z" />
              <path className="folio-loader__page folio-loader__page--2" d="M60 16 L98 11 L98 70 L60 76 Z" />
              <path className="folio-loader__page folio-loader__page--3" d="M60 16 L30 12 L30 69 L60 75 Z" />
              <path className="folio-loader__spine" d="M60 12 L60 82" />
            </g>
          </svg>
        </div>

        <div className="folio-loader__wordmark" aria-label="FOLIÉ">
          <span className="folio-loader__wordmark-text">
            {'FOLIÉ'.split('').map((char, i) => (
              <span
                key={`${char}-${i}`}
                className="folio-loader__char"
                style={reduce ? undefined : { animationDelay: `${120 + i * 70}ms` }}
              >
                {char}
              </span>
            ))}
          </span>
          <span className="folio-loader__wordmark-rule" aria-hidden="true" />
        </div>

        <p className="folio-loader__tagline">A curated house of books</p>

        <div className="folio-loader__progress" aria-hidden="true">
          <span className="folio-loader__progress-track">
            <span className="folio-loader__progress-fill" style={{ width: `${progress}%` }} />
          </span>
          <span className="folio-loader__progress-meta">
            <span className="folio-loader__progress-label">Entering the reading room</span>
            <span className="folio-loader__progress-value">{Math.round(progress).toString().padStart(2, '0')}</span>
          </span>
        </div>
      </div>

      <div className="folio-loader__frame" aria-hidden="true">
        <span className="folio-loader__frame-line folio-loader__frame-line--tl" />
        <span className="folio-loader__frame-line folio-loader__frame-line--br" />
      </div>
    </div>
  )
}
