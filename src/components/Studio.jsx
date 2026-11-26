import styles from './Studio.module.css'

const principles = [
  {
    num: '01',
    title: 'Think Differently',
    desc: 'We question conventional approaches and look for better possibilities. The obvious answer is rarely the most interesting one.',
  },
  {
    num: '02',
    title: 'Build With Purpose',
    desc: 'Every design decision and technical choice should serve a reason. We eliminate the decorative and reinforce the meaningful.',
  },
  {
    num: '03',
    title: 'Never Stop Exploring',
    desc: 'We continuously experiment, learn, and evolve with technology. Stagnation is the only real failure in a field that never stops moving.',
  },
]

const strengths = [
  { title: 'Thoughtful design', desc: 'Clean visual hierarchy and intentional typography built around your audience.' },
  { title: 'Purposeful technology', desc: 'Modern, maintainable frontend engineering without unnecessary bloat.' },
  { title: 'Direct communication', desc: 'Work directly with the founder-led studio from initial brief to launch.' },
  { title: 'Attention to detail', desc: 'Refined responsiveness, accessibility, and interactions across devices.' },
  { title: 'Practical solutions', desc: 'Right-sized websites and tools tailored to real business objectives.' },
  { title: 'Honest project delivery', desc: 'Transparent scope, realistic timelines, and clear handover.' },
]

export default function Studio() {
  return (
    <section id="studio" className={styles.section} aria-label="The Studio — Our Philosophy">
      <div className={styles.bgGlow} aria-hidden="true" />
      <div className={styles.rule} aria-hidden="true" />
      <div className="section-inner">

        {/* Header */}
        <div className={styles.header}>
          <div className="reveal">
            <span className="section-label">Our Philosophy</span>
          </div>
          <h2 className={`${styles.headline} reveal reveal-delay-1`}>
            We don&apos;t believe in ordinary{' '}
            <span className={styles.serif}>digital experiences.</span>
          </h2>
          <p className={`${styles.intro} reveal reveal-delay-2`}>
            ORQIVON is an ambitious, founder-led creative technology studio. We are building
            something we believe in — not just executing briefs. Every project is an opportunity
            to push what&apos;s possible.
          </p>
        </div>

        {/* Principles */}
        <div className={styles.principles}>
          {principles.map((p, i) => (
            <div
              key={p.num}
              className={`${styles.principle} reveal reveal-delay-${i + 1}`}
            >
              <div className={styles.principleNum} aria-hidden="true">{p.num}</div>
              <div className={styles.principleBody}>
                <h3 className={styles.principleTitle}>{p.title}</h3>
                <p className={styles.principleDesc}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Why ORQIVON */}
        <div className={`${styles.whyWrap} reveal`}>
          <div className={styles.whyHead}>
            <span className="section-label">Why ORQIVON</span>
            <h3 className={styles.whyTitle}>How we approach every engagement.</h3>
          </div>
          <div className={styles.strengthsGrid}>
            {strengths.map((s) => (
              <div key={s.title} className={styles.strengthCard}>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
