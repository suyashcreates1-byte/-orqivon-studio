import { useState, useEffect, useRef } from 'react'
import styles from './SynoraPage.module.css'
import DashboardPreview from './components/DashboardPreview'
import {
  FEATURES,
  WORKFLOW_STEPS,
  CONCEPT_INTEGRATIONS,
  PRICING_TIERS,
  USE_CASES,
  FAQS,
} from './synoraData'

const NAV_LINKS = [
  { label: 'Product', href: '#sy-dashboard' },
  { label: 'Solutions', href: '#sy-solutions' },
  { label: 'How it works', href: '#sy-workflow' },
  { label: 'Pricing', href: '#sy-pricing' },
  { label: 'Resources', href: '#sy-faq' },
]

export default function SynoraPage({ onBackToOrqivon }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeStepId, setActiveStepId] = useState(WORKFLOW_STEPS[0].id)
  const [billing, setBilling] = useState('monthly') // monthly | annual
  const [openFaq, setOpenFaq] = useState(0)
  const [demoModal, setDemoModal] = useState(null) // null | 'signin' | 'access'

  const menuBtnRef = useRef(null)
  const lastTriggerRef = useRef(null)

  const openDemoModal = (mode, e) => {
    lastTriggerRef.current = e?.currentTarget || null
    setDemoModal(mode)
  }

  const closeDemoModal = () => {
    setDemoModal(null)
    setTimeout(() => lastTriggerRef.current?.focus(), 0)
  }

  /* Dynamic SEO metadata (restored on unmount) */
  useEffect(() => {
    const prevTitle = document.title
    const metaDesc = document.querySelector('meta[name="description"]')
    const ogTitle = document.querySelector('meta[property="og:title"]')
    const ogDesc = document.querySelector('meta[property="og:description"]')

    const prev = {
      desc: metaDesc?.getAttribute('content') || '',
      ogTitle: ogTitle?.getAttribute('content') || '',
      ogDesc: ogDesc?.getAttribute('content') || '',
    }

    const title = 'SYNORA — Customer Intelligence SaaS Concept | ORQIVON'
    const desc =
      'SYNORA is a fictional AI-powered customer intelligence SaaS concept designed and engineered by ORQIVON.'

    document.title = title
    metaDesc?.setAttribute('content', desc)
    ogTitle?.setAttribute('content', title)
    ogDesc?.setAttribute('content', desc)
    window.scrollTo({ top: 0, behavior: 'auto' })

    return () => {
      document.title = prevTitle
      if (metaDesc && prev.desc) metaDesc.setAttribute('content', prev.desc)
      if (ogTitle && prev.ogTitle) ogTitle.setAttribute('content', prev.ogTitle)
      if (ogDesc && prev.ogDesc) ogDesc.setAttribute('content', prev.ogDesc)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Lock scroll when drawer or modal is open */
  useEffect(() => {
    const locked = Boolean(mobileOpen || demoModal)
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen, demoModal])

  /* Escape key handling */
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (demoModal) closeDemoModal()
        else if (mobileOpen) {
          setMobileOpen(false)
          menuBtnRef.current?.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [demoModal, mobileOpen])

  const scrollTo = (selector) => {
    setMobileOpen(false)
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  const activeStep = WORKFLOW_STEPS.find((s) => s.id === activeStepId) || WORKFLOW_STEPS[0]

  return (
    <div className={styles.page}>
      {/* ── A. Navigation ───────────────────────────────────────────────── */}
      <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
        <div className={styles.conceptBar}>
          <a
            href="#work"
            className={styles.backLink}
            onClick={(e) => {
              e.preventDefault()
              onBackToOrqivon()
            }}
          >
            <span aria-hidden="true">←</span> Back to ORQIVON
          </a>
          <span className={styles.conceptTag}>
            ORQIVON Studio Experiment · SaaS Portfolio Concept
          </span>
        </div>

        <nav className={styles.navInner} aria-label="SYNORA navigation">
          <a
            href="#sy-hero"
            className={styles.brand}
            onClick={(e) => {
              e.preventDefault()
              scrollTo('#sy-hero')
            }}
          >
            <span className={styles.brandMark} aria-hidden="true">S</span>
            SYNORA
          </a>

          <ul className={styles.navLinks} role="list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo(item.href)
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.navActions}>
            <button
              type="button"
              className={styles.btnGhostSm}
              onClick={(e) => openDemoModal('signin', e)}
            >
              Sign in (Demo)
            </button>
            <button
              type="button"
              className={styles.btnPrimarySm}
              onClick={(e) => openDemoModal('access', e)}
            >
              Get early access
            </button>
          </div>

          <button
            ref={menuBtnRef}
            type="button"
            className={styles.menuBtn}
            onClick={() => setMobileOpen(true)}
            aria-label="Open SYNORA menu"
            aria-expanded={mobileOpen}
          >
            Menu
          </button>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className={styles.mobileDrawer} role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <button
            type="button"
            className={styles.mobileClose}
            onClick={() => {
              setMobileOpen(false)
              menuBtnRef.current?.focus()
            }}
          >
            Close
          </button>
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault()
                scrollTo(item.href)
              }}
            >
              {item.label}
            </a>
          ))}
          <div className={styles.mobileDrawerActions}>
            <button
              type="button"
              className={styles.btnSecondary}
              onClick={() => {
                setMobileOpen(false)
                setDemoModal('signin')
              }}
            >
              Sign in (Demo)
            </button>
            <button
              type="button"
              className={styles.btnPrimary}
              onClick={() => {
                setMobileOpen(false)
                setDemoModal('access')
              }}
            >
              Get early access
            </button>
          </div>
        </div>
      )}

      <main>
        {/* ── B. Hero Section ───────────────────────────────────────────── */}
        <section id="sy-hero" className={styles.hero} aria-label="SYNORA Hero">
          <div className={styles.container}>
            <div className={styles.heroGrid}>
              <div>
                <span className={styles.eyebrow}>Customer Intelligence Concept</span>
                <h1 className={styles.heroTitle}>
                  Your customers are telling you{' '}
                  <span className={styles.heroAccent}>what to build next.</span>
                </h1>
                <p className={styles.heroSub}>
                  SYNORA brings customer feedback together, uncovers recurring patterns, and helps
                  product teams focus on what matters.
                </p>
                <div className={styles.heroCtas}>
                  <a
                    href="#sy-dashboard"
                    className={styles.btnPrimary}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo('#sy-dashboard')
                    }}
                  >
                    Explore the Product
                  </a>
                  <a
                    href="#sy-workflow"
                    className={styles.btnSecondary}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo('#sy-workflow')
                    }}
                  >
                    See How It Works
                  </a>
                </div>
              </div>

              {/* Compact Hero Signal Preview */}
              <div className={styles.heroPreviewCard} aria-label="Sample customer signal summary">
                <div className={styles.heroPreviewHead}>
                  <span>Signal Priority Queue</span>
                  <span className={styles.demoBadge}>Sample Preview</span>
                </div>
                <div className={styles.heroSignalList}>
                  <div className={styles.heroSignalRow}>
                    <div>
                      <span className={styles.heroSignalTitle}>Scheduled PDF &amp; CSV Digests</span>
                      <span className={styles.heroSignalSub}>184 mentions · Reporting</span>
                    </div>
                    <span className={styles.heroScoreBadge}>94</span>
                  </div>
                  <div className={styles.heroSignalRow}>
                    <div>
                      <span className={styles.heroSignalTitle}>First-Workspace Onboarding</span>
                      <span className={styles.heroSignalSub}>142 mentions · Setup Flow</span>
                    </div>
                    <span className={styles.heroScoreBadge}>89</span>
                  </div>
                  <div className={styles.heroSignalRow}>
                    <div>
                      <span className={styles.heroSignalTitle}>Mobile Push Batching</span>
                      <span className={styles.heroSignalSub}>96 mentions · Emerging Concern</span>
                    </div>
                    <span className={styles.heroScoreBadge}>82</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── C. Product Introduction ───────────────────────────────────── */}
        <section id="sy-intro" className={styles.section} aria-label="Product Introduction">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow}>The Problem &amp; Workspace</span>
              <h2 className={styles.sectionTitle}>
                Turn customer feedback into your next best decision.
              </h2>
              <p className={styles.sectionSub}>
                Most teams collect feedback across half a dozen tools—yet roadmap priorities still
                rely on whoever remembers the loudest ticket. SYNORA imagines one structured
                workspace.
              </p>
            </div>

            <div className={styles.introFlowGrid}>
              <div className={styles.introBox}>
                <h3 className={styles.introBoxTitle}>Fragmented Channels</h3>
                <div className={styles.channelPills}>
                  {['Support Inbox', 'In-App Notes', 'Community Threads', 'App Reviews', 'Sales Call Logs', 'Spreadsheets'].map((c) => (
                    <span key={c} className={styles.channelPill}>{c}</span>
                  ))}
                </div>
              </div>

              <div className={styles.flowArrow} aria-hidden="true">→</div>

              <div className={styles.introBox}>
                <h3 className={styles.introBoxTitle}>One Organized Workspace</h3>
                <ul className={styles.unifiedPoints}>
                  <li>Every customer note normalized into a single stream</li>
                  <li>Recurring themes and sentiment shifts surfaced clearly</li>
                  <li>Evidence-backed priorities ready for product review</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── D. Interactive Product Dashboard Preview ──────────────────── */}
        <section id="sy-dashboard" className={styles.sectionAlt} aria-label="Product Dashboard Preview">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow}>Interactive Workspace Preview</span>
              <h2 className={styles.sectionTitle}>Inside the SYNORA concept.</h2>
              <p className={styles.sectionSub}>
                Switch views and timeframes below to explore how SYNORA presents feedback volume,
                sentiment, recurring themes, and roadmap priorities using demonstration data.
              </p>
            </div>

            <DashboardPreview styles={styles} />
          </div>
        </section>

        {/* ── E. Features ───────────────────────────────────────────────── */}
        <section id="sy-features" className={styles.section} aria-label="Product Capabilities">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow}>Capabilities</span>
              <h2 className={styles.sectionTitle}>Six pillars of customer intelligence.</h2>
            </div>

            <div className={styles.featuresGrid}>
              {FEATURES.map((f) => (
                <article key={f.id} className={styles.featureCard}>
                  <span className={styles.featureNum}>{f.num}</span>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                  <span className={styles.featureDetail}>{f.detail}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── F. How It Works ───────────────────────────────────────────── */}
        <section id="sy-workflow" className={styles.sectionAlt} aria-label="How SYNORA Works">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow}>How It Works</span>
              <h2 className={styles.sectionTitle}>From scattered signals to clear action.</h2>
            </div>

            <div className={styles.workflowGrid}>
              <div className={styles.workflowSteps} role="tablist" aria-label="Workflow steps">
                {WORKFLOW_STEPS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={activeStepId === s.id}
                    className={`${styles.workflowBtn} ${activeStepId === s.id ? styles.workflowBtnActive : ''}`}
                    onClick={() => setActiveStepId(s.id)}
                  >
                    <span className={styles.workflowStepNum}>Step {s.step}</span>
                    <h3>{s.title}</h3>
                    <p>{s.summary}</p>
                  </button>
                ))}
              </div>

              <div className={styles.workflowPreview} role="tabpanel" aria-label={activeStep.title}>
                <span className={styles.demoBadge}>Conceptual Step {activeStep.step}</span>
                <h4>{activeStep.previewTitle}</h4>
                <ul className={styles.unifiedPoints}>
                  {activeStep.previewItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── G. Conceptual Integrations ────────────────────────────────── */}
        <section id="sy-integrations" className={styles.section} aria-label="Conceptual Integrations">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow}>Conceptual Integrations</span>
              <h2 className={styles.sectionTitle}>Designed to fit modern product stacks.</h2>
              <p className={styles.sectionSub}>
                Illustrative examples of the support, survey, and engineering tools a live version
                of SYNORA would connect with. No live integrations are active in this concept.
              </p>
            </div>

            <div className={styles.integrationsGrid}>
              {CONCEPT_INTEGRATIONS.map((item) => (
                <div key={item.name} className={styles.integrationCard}>
                  <strong>{item.name}</strong>
                  <span>{item.category} · Concept</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── H. Hypothetical Pricing ───────────────────────────────────── */}
        <section id="sy-pricing" className={styles.sectionAlt} aria-label="Conceptual Pricing">
          <div className={styles.container}>
            <div className={styles.pricingHeaderRow}>
              <div>
                <span className={styles.eyebrow}>Conceptual Pricing</span>
                <h2 className={styles.sectionTitle}>Simple, hypothetical tiers.</h2>
              </div>

              <div className={styles.segmented} role="group" aria-label="Billing interval">
                <button
                  type="button"
                  className={`${styles.segBtn} ${billing === 'monthly' ? styles.segBtnActive : ''}`}
                  onClick={() => setBilling('monthly')}
                  aria-pressed={billing === 'monthly'}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  className={`${styles.segBtn} ${billing === 'annual' ? styles.segBtnActive : ''}`}
                  onClick={() => setBilling('annual')}
                  aria-pressed={billing === 'annual'}
                >
                  Annual (-20%)
                </button>
              </div>
            </div>

            <div className={styles.pricingGrid}>
              {PRICING_TIERS.map((tier) => {
                const price = billing === 'annual' ? tier.annual : tier.monthly
                return (
                  <article
                    key={tier.name}
                    className={`${styles.pricingCard} ${tier.featured ? styles.pricingFeatured : ''}`}
                  >
                    <span className={styles.eyebrow}>{tier.name}</span>
                    <div className={styles.pricingPrice}>
                      ${price} <span>USD / mo</span>
                    </div>
                    <p className={styles.sectionSub} style={{ fontSize: '14px' }}>
                      {tier.tagline}
                    </p>
                    <ul className={styles.unifiedPoints}>
                      {tier.features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className={tier.featured ? styles.btnPrimary : styles.btnSecondary}
                      style={{ marginTop: 'auto' }}
                      onClick={(e) => openDemoModal('access', e)}
                    >
                      Explore {tier.name} Concept
                    </button>
                  </article>
                )
              })}
            </div>

            <p className={styles.pricingNote}>
              Pricing shown is conceptual and subject to change. No payment processing or billing
              backend is connected.
            </p>
          </div>
        </section>

        {/* ── I. Designed for Product Teams ─────────────────────────────── */}
        <section id="sy-solutions" className={styles.section} aria-label="Designed for Product Teams">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow}>Designed for Product Teams</span>
              <h2 className={styles.sectionTitle}>Built around real team workflows.</h2>
            </div>

            <div className={styles.useCasesGrid}>
              {USE_CASES.map((u) => (
                <article key={u.role} className={styles.useCaseCard}>
                  <h3>{u.role}</h3>
                  <p className={styles.useCaseScenario}>{u.scenario}</p>
                  <p className={styles.useCaseOutcome}>{u.outcome}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── J. FAQ ────────────────────────────────────────────────────── */}
        <section id="sy-faq" className={styles.sectionAlt} aria-label="Frequently Asked Questions">
          <div className={styles.container}>
            <div className={styles.sectionHead}>
              <span className={styles.eyebrow}>Resources &amp; FAQ</span>
              <h2 className={styles.sectionTitle}>Questions about the SYNORA concept.</h2>
            </div>

            <div className={styles.faqList}>
              {FAQS.map((item, i) => {
                const isOpen = openFaq === i
                return (
                  <div key={item.q} className={styles.faqItem}>
                    <button
                      type="button"
                      className={styles.faqBtn}
                      aria-expanded={isOpen}
                      aria-controls={`sy-faq-panel-${i}`}
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                    >
                      <span>{item.q}</span>
                      <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div id={`sy-faq-panel-${i}`} className={styles.faqAnswer}>
                        {item.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── K. Final CTA ──────────────────────────────────────────────── */}
        <section className={styles.finalCta} aria-label="Explore the Concept">
          <div className={styles.container}>
            <span className={styles.eyebrow}>ORQIVON Portfolio Concept</span>
            <h2>Make your next product decision with clarity.</h2>
            <a
              href="#sy-dashboard"
              className={styles.btnPrimary}
              onClick={(e) => {
                e.preventDefault()
                scrollTo('#sy-dashboard')
              }}
            >
              Explore the Concept
            </a>
          </div>
        </section>
      </main>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerTop}>
            <div>
              <a
                href="#sy-hero"
                className={styles.brand}
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#sy-hero')
                }}
              >
                <span className={styles.brandMark} aria-hidden="true">S</span>
                SYNORA
              </a>
            </div>

            <nav className={styles.footerLinks} aria-label="SYNORA footer navigation">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo(item.href)
                  }}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault()
                  onBackToOrqivon()
                }}
              >
                Return to ORQIVON
              </a>
            </nav>
          </div>

          <div className={styles.footerBottom}>
            <span>SYNORA · Self-Initiated SaaS Studio Experiment by ORQIVON</span>
            <span>Concept demonstration only. Not an operating company or live AI service.</span>
          </div>
        </div>
      </footer>

      {/* ── Demo-Only Notice Modal (for Sign in / Get early access) ─────── */}
      {demoModal && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Concept Demonstration Notice"
          onClick={closeDemoModal}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <span className={styles.demoBadge}>Portfolio Concept Only</span>
            <h3>
              {demoModal === 'signin'
                ? 'Demo Sign-In Unavailable'
                : 'SYNORA Early Access Notice'}
            </h3>
            <p>
              SYNORA is a fictional SaaS product concept created by ORQIVON to showcase product
              design, interactive data visualization, and frontend engineering. No live user
              accounts, authentication, or waitlist backend are connected.
            </p>
            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.btnPrimary}
                onClick={() => {
                  closeDemoModal()
                  scrollTo('#sy-dashboard')
                }}
              >
                Explore Dashboard Preview
              </button>
              <button
                type="button"
                className={styles.btnSecondary}
                onClick={closeDemoModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

