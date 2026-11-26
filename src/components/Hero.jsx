import { Component, useRef, useEffect, Suspense, lazy } from 'react'
import styles from './Hero.module.css'

const HeroScene = lazy(() => import('../three/HeroScene'))

/* ── WebGL / 3D Error Boundary so Hero remains usable without WebGL ──────── */
class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

/* ── Word-by-word staggered reveal ──────────────────────────────────────── */
function AnimatedHeadline({ text, accent = false }) {
  const words = text.split(' ')
  return (
    <span className={styles.headline}>
      {words.map((word, i) => (
        <span key={i} className={styles.wordWrap}>
          <span
            className={`${styles.word} ${accent ? styles.wordAccent : ''}`}
            style={{ animationDelay: `${0.45 + i * 0.07}s` }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = e => {
      mouse.current = {
        x: (e.clientX / window.innerWidth  - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * -2,
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const scrollTo = id => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className={styles.hero} aria-label="ORQIVON — Creative Technology Studio">
      {/* 3D canvas — full-bleed background */}
      <div className={styles.canvasWrap} aria-hidden="true">
        <SceneErrorBoundary fallback={<div className={styles.canvasFallback} />}>
          <Suspense fallback={<div className={styles.canvasFallback} />}>
            <HeroScene mouse={mouse} />
          </Suspense>
        </SceneErrorBoundary>
      </div>

      {/* Gradient overlays */}
      <div className={styles.overlayBottom} aria-hidden="true" />
      <div className={styles.overlayLeft}   aria-hidden="true" />
      <div className={styles.overlayRight}  aria-hidden="true" />

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.inner}>

          {/* Eyebrow */}
          <div className={styles.eyebrow} style={{ animationDelay: '0.2s' }}>
            <span className={styles.eyebrowLine} />
            <span className="section-label">Creative Technology Studio</span>
          </div>

          {/* Headline */}
          <h1 className={styles.h1}>
            <AnimatedHeadline text="Beyond the" />
            <AnimatedHeadline text="Expected." accent />
          </h1>

          {/* Supporting statement */}
          <p className={styles.sub} style={{ animationDelay: '1.0s' }}>
            We build distinctive digital experiences, intelligent systems, and
            creative technology for a world that never stands still.
          </p>

          {/* CTAs */}
          <div className={styles.ctas} style={{ animationDelay: '1.2s' }}>
            <a
              href="#contact"
              className="btn-primary"
              onClick={e => { e.preventDefault(); scrollTo('#contact') }}
            >
              Start a Project
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                <path d="M1 12L12 1M12 1H4M12 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#work"
              className="btn-secondary"
              onClick={e => { e.preventDefault(); scrollTo('#work') }}
            >
              Explore Our Work
            </a>
          </div>

          {/* Minimal brand line */}
          <p className={styles.brandLine} style={{ animationDelay: '1.6s' }}>
            Building with intention. Thinking beyond convention.
          </p>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        className={styles.scrollIndicator}
        onClick={() => scrollTo('#intro')}
        aria-label="Scroll to studio introduction"
      >
        <span className={styles.scrollDot} />
        <span className={styles.scrollText}>Scroll</span>
      </button>
    </section>
  )
}
