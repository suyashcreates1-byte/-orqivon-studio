import styles from './Intro.module.css'

export default function Intro() {
  return (
    <section id="intro" className={styles.section} aria-label="Studio introduction">
      <div className={styles.rule} aria-hidden="true" />
      <div className="section-inner">
        <div className={styles.layout}>

          {/* Left — headline */}
          <div className={styles.left}>
            <div className="reveal">
              <span className="section-label">The Studio</span>
            </div>
            <h2 className={`${styles.headline} reveal reveal-delay-1`}>
              Technology is our medium.{' '}
              <span className={styles.serif}>Imagination</span>{' '}
              is our starting point.
            </h2>
          </div>

          {/* Right — description */}
          <div className={`${styles.right} reveal reveal-delay-2`}>
            <p className={styles.body}>
              ORQIVON combines creative thinking, thoughtful design, and technology to build
              useful and distinctive digital experiences. We work at the intersection of
              engineering precision and creative ambition.
            </p>
            <p className={styles.body}>
              We are not a production line. Every project receives focused attention,
              genuine thinking, and purposeful craft.
            </p>
            <div className={styles.tagline}>
              "Beyond the Expected."
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

