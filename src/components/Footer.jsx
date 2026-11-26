import styles from './Footer.module.css'

const CONTACT_EMAIL = 'hell.orqivon.studio@gmail.com'

const navLinks = [
  { label: 'Home',     href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Work',     href: '#work' },
  { label: 'Studio',   href: '#studio' },
  { label: 'Process',  href: '#process' },
  { label: 'Contact',  href: '#contact' },
]

const divisions = [
  'Digital Experiences',
  'Intelligent Systems',
  'Creative Technology',
]

// Social links intentionally omitted until verified profile URLs are configured.
const socials = []

const handleLink = (href) => {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.topBorder} aria-hidden="true" />

      <div className="section-inner">
        {/* Top grid */}
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoMark}>O</span>
              <span className={styles.logoText}>RQIVON</span>
            </div>
            <p className={styles.tagline}>
              Building distinctive digital experiences, intelligent systems, and creative technology.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>
              {CONTACT_EMAIL}
            </a>
            {socials.length > 0 && (
              <div className={styles.socials}>
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className={styles.social}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Navigation</h4>
            <ul className={styles.colLinks}>
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); handleLink(href) }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Divisions */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Divisions</h4>
            <ul className={styles.colLinks}>
              {divisions.map((d) => (
                <li key={d}>
                  <a
                    href="#services"
                    onClick={(e) => { e.preventDefault(); handleLink('#services') }}
                  >
                    {d}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact CTA */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Start a Project</h4>
            <p className={styles.ctaText}>
              Have an idea worth building? Let&apos;s turn it into something meaningful.
            </p>
            <a
              href="#contact"
              className="btn-primary"
              style={{ marginTop: '16px', display: 'inline-flex' }}
              onClick={(e) => { e.preventDefault(); handleLink('#contact') }}
            >
              Start a Project
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottom}>
          <span>© {year} ORQIVON. All rights reserved.</span>
          <span className={styles.bottomRight}>
            Beyond the Expected.
          </span>
        </div>
      </div>
    </footer>
  )
}
