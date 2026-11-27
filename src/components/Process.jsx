import { useRef, useEffect } from 'react'
import styles from './Process.module.css'

const steps = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Understand the business, audience, and objectives. We ask the questions others skip — because the right brief produces the right outcome.',
    keywords: ['Research', 'Strategy', 'Goals'],
  },
  {
    num: '02',
    title: 'Define',
    desc: 'Establish the strategy, scope, and creative direction. Every project needs clear parameters before the first line of design or code.',
    keywords: ['Wireframes', 'Creative Direction', 'Scope'],
  },
  {
    num: '03',
    title: 'Design',
    desc: 'Craft the visual language, user experience, and interface architecture. Every layout decision serves clarity and purpose.',
    keywords: ['UI/UX', 'Typography', 'Prototyping'],
  },
  {
    num: '04',
    title: 'Develop',
    desc: 'Engineer the solution with clean, responsive, accessible frontend code—tested and refined across devices before release.',
    keywords: ['Engineering', 'Performance', 'QA'],
  },
  {
    num: '05',
    title: 'Deliver',
    desc: 'Launch and provide the agreed handover or ongoing support. The relationship continues beyond delivery.',
    keywords: ['Launch', 'Handover', 'Support'],
  },
]

export default function Process() {
  const lineRef = useRef(null)

  useEffect(() => {
    let rafId = 0
    const updateLine = () => {
      rafId = 0
      if (!lineRef.current) return
      const rect = lineRef.current.closest('section')?.getBoundingClientRect()
      if (!rect) return
      const progress = Math.max(0, Math.min(1,
        (window.innerHeight - rect.top) / (rect.height + window.innerHeight * 0.5)
      ))
      lineRef.current.style.transform = `scaleY(${progress})`
    }
    const handleScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateLine)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    rafId = requestAnimationFrame(updateLine)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section id="process" className={styles.section} aria-label="How We Work — Our Process">
      <div className={styles.bg} aria-hidden="true" />
      <div className={styles.rule} aria-hidden="true" />
      <div className="section-inner">

        {/* Header */}
        <div className={styles.header}>
          <div className="reveal">
            <span className="section-label">How We Work</span>
          </div>
          <h2 className={`${styles.title} reveal reveal-delay-1`}>
            A process built for{' '}
            <span className="gradient-text">exceptional results.</span>
          </h2>
        </div>

        {/* Steps */}
        <div className={styles.stepsWrap}>
          <div className={styles.lineTrack} aria-hidden="true">
            <div ref={lineRef} className={styles.line} />
          </div>

          <div className={styles.steps}>
            {steps.map((step, i) => (
              <div key={step.num} className={`${styles.step} reveal reveal-delay-${i + 1}`}>
                <div className={styles.stepLeft} aria-hidden="true">
                  <div className={styles.dot}>
                    <div className={styles.dotInner} />
                  </div>
                  <span className={styles.stepNum}>{step.num}</span>
                </div>
                <div className={styles.stepRight}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.desc}</p>
                  <div className={styles.keywords} aria-label="Keywords">
                    {step.keywords.map(k => (
                      <span key={k} className={styles.keyword}>{k}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
