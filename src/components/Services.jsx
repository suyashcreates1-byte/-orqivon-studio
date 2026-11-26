import { useState } from 'react'
import styles from './Services.module.css'

/* ── Three studio divisions ─────────────────────────────────────────────── */
const divisions = [
  {
    id: '01',
    slug: 'digital-experiences',
    title: 'Digital Experiences',
    tagline: 'Primary commercial focus — built with intention.',
    desc: 'We design and develop bespoke websites and custom frontend experiences for businesses, startups, founders, and independent professionals.',
    items: [
      'Business websites',
      'Startup websites',
      'Landing pages',
      'Personal portfolios',
      'Website redesigns',
      'Custom frontend experiences',
    ],
    badge: 'Established service',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="4" y="8" width="40" height="32" rx="2.5" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M4 16h40" stroke="currentColor" strokeWidth="1.4"/>
        <circle cx="11" cy="12" r="1.5" fill="currentColor"/>
        <circle cx="17" cy="12" r="1.5" fill="currentColor"/>
        <path d="M17 26l-5 4 5 4M31 26l5 4-5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 36l4-12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: '02',
    slug: 'intelligent-systems',
    title: 'Intelligent Systems',
    tagline: 'Secondary capability — practical automation & tools.',
    desc: 'We explore and prototype practical ways to streamline operations through workflow concepts, AI-assisted tools, and connected integrations.',
    items: [
      'Workflow automation concepts',
      'AI-assisted tools',
      'API & platform integrations',
      'Productivity systems',
    ],
    badge: 'Emerging capability',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="7" stroke="currentColor" strokeWidth="1.4"/>
        <circle cx="24" cy="24" r="2.5" fill="currentColor"/>
        <path d="M24 6v6M24 36v6M6 24h6M36 24h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <path d="M10.1 10.1l4.2 4.2M33.7 33.7l4.2 4.2M10.1 37.9l4.2-4.2M33.7 14.3l4.2-4.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    id: '03',
    slug: 'creative-technology',
    title: 'Creative Technology',
    tagline: 'Experimental & expressive digital craft.',
    desc: 'We experiment with interactive interfaces, WebGL, and product concepts to push beyond ordinary web templates.',
    items: [
      'Interactive digital experiences',
      'Experimental 3D interfaces',
      'Custom digital interfaces',
      'Product concepts',
    ],
    badge: 'Experimental / Concept',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M12 36L24 8l12 28" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M15.5 28h17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        <circle cx="34" cy="38" r="4" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M34 34v4l3 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
]

const indicativePricing = [
  {
    tier: 'Essential Website',
    price: '₹5,000 – ₹8,000',
    desc: 'Focused single-page landing site or personal portfolio with clean responsive design and essential contact setup.',
  },
  {
    tier: 'Business Website',
    price: '₹9,000 – ₹15,000',
    desc: 'Multi-section website for growing businesses and startups with tailored storytelling, structured services, and conversion paths.',
  },
  {
    tier: 'Custom Experience',
    price: 'Custom quotation',
    desc: 'Bespoke interactive interfaces, 3D experiences, web applications, or automation-integrated builds scoped to your requirements.',
  },
]

export default function Services() {
  const [hovered, setHovered] = useState(null)

  return (
    <section id="services" className={styles.section} aria-label="Services — What We Do">
      <div className={styles.rule} aria-hidden="true" />
      <div className="section-inner">

        {/* Header */}
        <div className={styles.header}>
          <div className="reveal">
            <span className="section-label">What We Do</span>
          </div>
          <h2 className={`${styles.title} reveal reveal-delay-1`}>
            Three divisions.{' '}
            <span className="gradient-text">One studio.</span>
          </h2>
          <p className={`${styles.subtitle} reveal reveal-delay-2`}>
            Building distinctive digital experiences, intelligent systems, and creative technology—with
            clear separation between established client services and emerging explorations.
          </p>
        </div>

        {/* Divisions */}
        <div className={styles.grid}>
          {divisions.map((d, i) => (
            <article
              key={d.id}
              className={`${styles.card} reveal reveal-delay-${i + 1}`}
              onMouseEnter={() => setHovered(d.id)}
              onMouseLeave={() => setHovered(null)}
              data-cursor="hover"
              aria-label={d.title}
            >
              <div className={styles.cardTop}>
                <span className={styles.cardNum} aria-hidden="true">{d.id}</span>
                <div className={styles.iconWrap}>{d.icon}</div>
              </div>

              <h3 className={styles.cardTitle}>{d.title}</h3>
              <p className={styles.cardTagline}>{d.tagline}</p>
              <p className={styles.cardDesc}>{d.desc}</p>

              <ul className={styles.cardList} aria-label={`${d.title} services`}>
                {d.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {d.badge && (
                <span className={styles.badge}>{d.badge}</span>
              )}

              <a
                href="#contact"
                className={styles.cardCta}
                onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              >
                <span>Enquire</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>

              <div className={styles.glow} aria-hidden="true" />
            </article>
          ))}
        </div>

        {/* Indicative Pricing */}
        <div className={`${styles.pricingWrap} reveal`}>
          <div className={styles.pricingHead}>
            <span className="section-label">Indicative Website Pricing</span>
            <h3 className={styles.pricingTitle}>Transparent starting ranges.</h3>
          </div>

          <div className={styles.pricingGrid}>
            {indicativePricing.map((p) => (
              <div key={p.tier} className={styles.pricingCard}>
                <span className={styles.pricingTier}>{p.tier}</span>
                <strong className={styles.pricingAmount}>{p.price}</strong>
                <p className={styles.pricingDesc}>{p.desc}</p>
              </div>
            ))}
          </div>

          <p className={styles.pricingDisclaimer}>
            Final pricing depends on scope, functionality, complexity, content readiness, and
            integrations. Hosting, domains, and ongoing maintenance are not included unless
            explicitly agreed in scope.
          </p>
        </div>

        {/* Foot note */}
        <p className={`${styles.note} reveal`}>
          Not sure which division fits your project?{' '}
          <a
            href="#contact"
            className={styles.noteLink}
            onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
          >
            Start a conversation
          </a>{' '}and we&apos;ll guide you.
        </p>
      </div>
    </section>
  )
}
