import styles from './Ambition.module.css'

export default function Ambition() {
  return (
    <section id="ambition" className={styles.section} aria-label="Future-Focused Brand Statement">
      <div className={styles.rule} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <div className="section-inner">
        <div className={styles.inner}>
          <div className="reveal">
            <span className="section-label">Long-Term Vision</span>
          </div>

          <h2 className={`${styles.headline} reveal reveal-delay-1`}>
            Built for what{' '}
            <span className={styles.serif}>comes next.</span>
          </h2>

          <p className={`${styles.copy} reveal reveal-delay-2`}>
            ORQIVON begins with creative digital experiences, but our ambition reaches further.
            We are building toward a future where original ideas become useful technologies and
            digital products.
          </p>

          <div className={`${styles.divider} reveal reveal-delay-3`} aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

