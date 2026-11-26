import styles from './About.module.css'

const values = [
  {
    icon: '◈',
    title: 'Craft First',
    desc: 'We obsess over details because that is where the difference between good and exceptional lives.',
  },
  {
    icon: '◇',
    title: 'Strategic Thinking',
    desc: 'Every visual decision is grounded in business logic. Aesthetics and function are inseparable.',
  },
  {
    icon: '○',
    title: 'Genuine Collaboration',
    desc: 'We work alongside our clients, not at a distance. Your insights shape what we build.',
  },
  {
    icon: '△',
    title: 'Continuous Growth',
    desc: 'The digital landscape evolves constantly. We stay at the frontier so you do not have to.',
  },
]

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.bgGlow} />

      <div className="section-inner">
        <div className={styles.layout}>
          {/* Left — text */}
          <div className={styles.left}>
            <div className="reveal">
              <span className="section-label">About ORQIVON</span>
            </div>
            <h2 className={`${styles.title} reveal reveal-delay-1`}>
              Where technology{' '}
              <span className={styles.serif}>meets</span>
              {' '}human imagination.
            </h2>
            <div className={`${styles.body} reveal reveal-delay-2`}>
              <p>
                ORQIVON was founded on a simple but powerful belief: that the gap between
                a great idea and a remarkable digital experience should not exist. Technology
                is extraordinary. It just needs to be handled with care.
              </p>
              <p>
                We are a small, focused team of engineers, designers and strategists who
                take on fewer projects so we can give each one more. We do not operate as
                a production line. We operate as a creative partner.
              </p>
              <p>
                What sets us apart is the intersection of technical precision and design
                sensibility. We write code that performs. We design experiences that move people.
                We build systems that actually work in the real world.
              </p>
            </div>
            <div className={`${styles.ctaRow} reveal reveal-delay-3`}>
              <a
                href="#contact"
                className="btn-primary"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              >
                Start a Conversation
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Right — values */}
          <div className={styles.right}>
            {values.map((v, i) => (
              <div key={v.title} className={`${styles.value} reveal reveal-delay-${i + 1}`}>
                <span className={styles.valueIcon}>{v.icon}</span>
                <div>
                  <h4 className={styles.valueTitle}>{v.title}</h4>
                  <p className={styles.valueDesc}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

