import { useState, useEffect, useRef } from 'react'
import styles from './AurellePage.module.css'
import {
  AURELLE_MEDIA,
  ACCOMMODATIONS,
  EXPERIENCES,
  GALLERY_ITEMS,
} from './data/aurelleData'

const NAV_ITEMS = [
  { label: 'Retreat', href: '#au-intro' },
  { label: 'Sanctuaries', href: '#au-accommodations' },
  { label: 'Experiences', href: '#au-experiences' },
  { label: 'Gallery', href: '#au-gallery' },
  { label: 'Location', href: '#au-location' },
]

/* ── Responsive <picture> with WebP + JPG fallback & explicit dimensions ── */
function ResponsivePicture({
  media,
  alt,
  className,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
}) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${media.webpSm} ${media.smWidth}w, ${media.webp} ${media.width}w`}
        sizes={sizes}
      />
      <img
        src={media.jpg}
        alt={alt}
        width={media.width}
        height={media.height}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  )
}

export default function AurellePage({ onBackToOrqivon }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeExpId, setActiveExpId] = useState(EXPERIENCES[0].id)
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [lightboxIdx, setLightboxIdx] = useState(null)

  /* Concept reservation inquiry state */
  const [inquiry, setInquiry] = useState({
    name: '',
    email: '',
    sanctuary: ACCOMMODATIONS[0].name,
    season: '',
    guests: '2 Guests',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [submittedConcept, setSubmittedConcept] = useState(false)

  const menuBtnRef = useRef(null)
  const lastTriggerRef = useRef(null)

  /* SEO & metadata for AURELLE concept (restored on unmount) */
  useEffect(() => {
    const prevTitle = document.title
    const metaDesc = document.querySelector('meta[name="description"]')
    const ogTitle = document.querySelector('meta[property="og:title"]')
    const ogDesc = document.querySelector('meta[property="og:description"]')
    const twTitle = document.querySelector('meta[name="twitter:title"]')
    const twDesc = document.querySelector('meta[name="twitter:description"]')

    const prev = {
      desc: metaDesc?.getAttribute('content') || '',
      ogTitle: ogTitle?.getAttribute('content') || '',
      ogDesc: ogDesc?.getAttribute('content') || '',
      twTitle: twTitle?.getAttribute('content') || '',
      twDesc: twDesc?.getAttribute('content') || '',
    }

    const conceptTitle = 'AURELLE — Fictional Hospitality Concept | ORQIVON'
    const conceptDesc =
      'AURELLE is a fictional luxury boutique hospitality website concept designed and engineered by ORQIVON.'

    document.title = conceptTitle
    metaDesc?.setAttribute('content', conceptDesc)
    ogTitle?.setAttribute('content', conceptTitle)
    ogDesc?.setAttribute('content', conceptDesc)
    twTitle?.setAttribute('content', conceptTitle)
    twDesc?.setAttribute('content', conceptDesc)

    window.scrollTo({ top: 0, behavior: 'auto' })

    return () => {
      document.title = prevTitle
      if (metaDesc && prev.desc) metaDesc.setAttribute('content', prev.desc)
      if (ogTitle && prev.ogTitle) ogTitle.setAttribute('content', prev.ogTitle)
      if (ogDesc && prev.ogDesc) ogDesc.setAttribute('content', prev.ogDesc)
      if (twTitle && prev.twTitle) twTitle.setAttribute('content', prev.twTitle)
      if (twDesc && prev.twDesc) twDesc.setAttribute('content', prev.twDesc)
    }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Lock background scroll when modal or mobile drawer is open */
  useEffect(() => {
    const isOverlayOpen = Boolean(mobileOpen || selectedRoom || lightboxIdx !== null)
    document.body.style.overflow = isOverlayOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen, selectedRoom, lightboxIdx])

  const closeModal = () => {
    setSelectedRoom(null)
    setLightboxIdx(null)
    setTimeout(() => lastTriggerRef.current?.focus(), 0)
  }

  /* Escape key & arrow navigation for modals / mobile drawer */
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIdx !== null || selectedRoom) {
          closeModal()
        } else if (mobileOpen) {
          setMobileOpen(false)
          menuBtnRef.current?.focus()
        }
      } else if (lightboxIdx !== null) {
        if (e.key === 'ArrowRight') {
          setLightboxIdx((i) => (i + 1) % GALLERY_ITEMS.length)
        } else if (e.key === 'ArrowLeft') {
          setLightboxIdx((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIdx, selectedRoom, mobileOpen])

  const scrollToSection = (selector) => {
    setMobileOpen(false)
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
  }

  const activeExp = EXPERIENCES.find((e) => e.id === activeExpId) || EXPERIENCES[0]

  const handleRequestRoom = (roomName) => {
    setInquiry((prev) => ({ ...prev, sanctuary: roomName }))
    setSelectedRoom(null)
    setSubmittedConcept(false)
    setTimeout(() => scrollToSection('#au-inquiry'), 60)
  }

  const handleInquiryChange = (e) => {
    const { name, value } = e.target
    setInquiry((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    if (submittedConcept) setSubmittedConcept(false)
  }

  const handleInquirySubmit = (e) => {
    e.preventDefault()
    const nextErrors = {}
    if (!inquiry.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!inquiry.email.trim()) nextErrors.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!inquiry.season.trim()) nextErrors.season = 'Please indicate preferred dates or season.'

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }
    setSubmittedConcept(true)
  }

  return (
    <div className={styles.page}>
      {/* ── Top Concept Bar + Navigation ──────────────────────────────── */}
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
            ORQIVON Studio Experiment · Fictional Hospitality Concept
          </span>
        </div>

        <nav className={styles.navInner} aria-label="AURELLE navigation">
          <a
            href="#au-hero"
            className={styles.brand}
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('#au-hero')
            }}
          >
            AURELLE
          </a>

          <ul className={styles.navLinks} role="list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.href)
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#au-inquiry"
            className={styles.navCta}
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('#au-inquiry')
            }}
          >
            Inquire
          </a>

          <button
            ref={menuBtnRef}
            type="button"
            className={styles.menuBtn}
            onClick={() => setMobileOpen(true)}
            aria-label="Open AURELLE menu"
            aria-expanded={mobileOpen}
          >
            Menu
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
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
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault()
                scrollToSection(item.href)
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#au-inquiry"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('#au-inquiry')
            }}
          >
            Stay Inquiry
          </a>
        </div>
      )}

      <main>
        {/* ── 1. Hero ───────────────────────────────────────────────────── */}
        <section id="au-hero" className={styles.hero} aria-label="AURELLE Hero">
          <ResponsivePicture
            media={AURELLE_MEDIA.hero}
            alt="AURELLE minimalist timber and travertine pavilion glowing warmly beside a reflecting pool in misty forest"
            className={styles.heroImg}
            sizes="100vw"
            priority
          />
          <div className={styles.heroScrim} aria-hidden="true" />

          <div className={styles.container}>
            <div className={styles.heroContent}>
              <span className={styles.eyebrow}>Architectural Forest Sanctuary · Concept</span>
              <h1 className={styles.heroTitle}>
                Silence, shaped by <em>stone and light.</em>
              </h1>
              <p className={styles.heroSub}>
                AURELLE is a conceptual design-led retreat nestled in quiet woodland—crafted around
                elemental materials, unhurried hospitality, and stillness.
              </p>
              <div className={styles.heroActions}>
                <a
                  href="#au-accommodations"
                  className={styles.btnGold}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('#au-accommodations')
                  }}
                >
                  Explore the Retreat
                </a>
                <a
                  href="#au-inquiry"
                  className={styles.btnGhost}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection('#au-inquiry')
                  }}
                >
                  Stay Inquiry
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. Introduction ───────────────────────────────────────────── */}
        <section id="au-intro" className={styles.introSection} aria-label="Retreat Introduction">
          <div className={styles.container}>
            <div className={styles.introGrid}>
              <div>
                <span className={styles.eyebrow}>The Retreat</span>
                <h2 className={styles.introTitle}>
                  Designed to disappear into the landscape around it.
                </h2>
              </div>

              <div className={styles.introBody}>
                <p>
                  Conceived as an antidote to hurried travel, AURELLE pairs restrained architecture
                  with deep sensory calm. Twelve private pavilions sit lightly among old-growth pine,
                  moss-covered granite, and still water.
                </p>
                <p>
                  Every surface—from hand-troweled limewash and brushed white oak to honed
                  travertine—is chosen to age gracefully with the seasons rather than compete with
                  the forest outside.
                </p>

                <div className={styles.introMeta}>
                  <div className={styles.introMetaItem}>
                    <span>Scale</span>
                    <strong>12 Pavilions</strong>
                  </div>
                  <div className={styles.introMetaItem}>
                    <span>Setting</span>
                    <strong>40-Acre Woodland</strong>
                  </div>
                  <div className={styles.introMetaItem}>
                    <span>Status</span>
                    <strong>ORQIVON Concept</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. Accommodations ─────────────────────────────────────────── */}
        <section id="au-accommodations" className={styles.roomsSection} aria-label="Accommodations">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.eyebrow}>Sanctuaries</span>
              <h2 className={styles.sectionTitleLight}>Spaces composed for quiet living.</h2>
              <p className={styles.sectionLeadLight}>
                Three distinct pavilion typologies, each oriented toward morning light, forest
                canopy, and acoustic stillness.
              </p>
            </div>

            <div className={styles.roomsGrid}>
              {ACCOMMODATIONS.map((room) => (
                <article key={room.id} className={styles.roomCard}>
                  <div className={styles.roomImgWrap}>
                    <ResponsivePicture
                      media={room.media}
                      alt={room.alt}
                      className={styles.roomImg}
                      sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw"
                    />
                  </div>
                  <div className={styles.roomBody}>
                    <div className={styles.roomMeta}>
                      <span>{room.num} · {room.area}</span>
                      <span>{room.guests}</span>
                    </div>
                    <h3 className={styles.roomName}>{room.name}</h3>
                    <p className={styles.roomSubtitle}>{room.subtitle}</p>
                    <p className={styles.roomSummary}>{room.summary}</p>
                    <button
                      type="button"
                      className={styles.roomBtn}
                      onClick={(e) => {
                        lastTriggerRef.current = e.currentTarget
                        setSelectedRoom(room)
                      }}
                    >
                      View Sanctuary Details
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. Experiences (Dining, Wellness, Nature) ─────────────────── */}
        <section id="au-experiences" className={styles.expSection} aria-label="Retreat Experiences">
          <div className={styles.container}>
            <div className={styles.expLayout}>
              <div>
                <span className={styles.eyebrow}>Experiences</span>
                <h2 className={styles.introTitle}>
                  Rhythms shaped by fire, water, and woodland.
                </h2>

                <div className={styles.expTabs} role="tablist" aria-label="Experience pillars">
                  {EXPERIENCES.map((exp) => (
                    <button
                      key={exp.id}
                      type="button"
                      role="tab"
                      aria-selected={activeExpId === exp.id}
                      className={`${styles.expTab} ${activeExpId === exp.id ? styles.expTabActive : ''}`}
                      onClick={() => setActiveExpId(exp.id)}
                    >
                      <span className={styles.expTabLabel}>{exp.label}</span>
                      <span className={styles.expTabTitle}>{exp.title}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.expPanel} role="tabpanel" aria-label={activeExp.title}>
                <div className={styles.expImgWrap}>
                  <ResponsivePicture
                    media={activeExp.media}
                    alt={activeExp.alt}
                    className={styles.expImg}
                    sizes="(max-width: 980px) 100vw, 50vw"
                  />
                </div>
                <div className={styles.expPanelBody}>
                  <h3 className={styles.expSubtitle}>{activeExp.subtitle}</h3>
                  <p className={styles.expDesc}>{activeExp.description}</p>
                  <ul className={styles.expList}>
                    {activeExp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 5. Gallery ────────────────────────────────────────────────── */}
        <section id="au-gallery" className={styles.gallerySection} aria-label="Editorial Gallery">
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.eyebrow}>Gallery</span>
              <h2 className={styles.sectionTitleLight}>Atmosphere in stillness.</h2>
              <p className={styles.sectionLeadLight}>
                Select any frame to inspect it in full detail.
              </p>
            </div>

            <div className={styles.galleryGrid}>
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`${styles.galleryItem} ${item.span === 'wide' ? styles.galleryWide : ''}`}
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget
                    setLightboxIdx(idx)
                  }}
                  aria-label={`Open gallery image: ${item.title}`}
                >
                  <ResponsivePicture
                    media={item.media}
                    alt={item.alt}
                    className={styles.galleryImg}
                    sizes={item.span === 'wide' ? '(max-width: 820px) 100vw, 66vw' : '(max-width: 820px) 100vw, 33vw'}
                  />
                  <div className={styles.galleryCaption}>
                    <div>
                      <span className={styles.galleryCat}>{item.category}</span>
                      <span className={styles.galleryTitle}>{item.title}</span>
                    </div>
                    <span className={styles.eyebrow} aria-hidden="true">Expand +</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── 6. Location & Destination Storytelling ────────────────────── */}
        <section id="au-location" className={styles.locationSection} aria-label="Location & Destination">
          <div className={styles.container}>
            <div className={styles.locationGrid}>
              <div>
                <span className={styles.eyebrow}>The Valley · Fictional Setting</span>
                <h2 className={styles.sectionTitleLight}>
                  Far enough to hear the wind change.
                </h2>
                <p className={styles.sectionLeadLight}>
                  Set within a conceptual high-altitude conifer valley, AURELLE is imagined two
                  hours beyond the nearest city—reached by a winding cedar road that leaves traffic
                  and noise behind.
                </p>

                <div className={styles.locationStats}>
                  <div className={styles.locationStat}>
                    <span>Elevation</span>
                    <p>1,180 m Valley Ridge</p>
                  </div>
                  <div className={styles.locationStat}>
                    <span>Seasons</span>
                    <p>Four Distinct Rhythms</p>
                  </div>
                </div>
              </div>

              <div className={styles.locationVisual}>
                <ResponsivePicture
                  media={AURELLE_MEDIA.wellness}
                  alt="Misty forest boulders and warm cedar architecture representing the conceptual valley setting"
                  sizes="(max-width: 980px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── 7. Reservation Inquiry (Concept Interface) ────────────────── */}
        <section id="au-inquiry" className={styles.inquirySection} aria-label="Reservation Inquiry Concept">
          <div className={styles.container}>
            <div className={styles.inquiryGrid}>
              <div>
                <span className={styles.eyebrow}>Stay Inquiry · Concept Demo</span>
                <h2 className={styles.inquiryTitle}>Plan a quiet stay.</h2>
                <p className={styles.inquiryLead}>
                  Select your preferred sanctuary and season to preview how a bespoke hospitality
                  inquiry flow feels from first impression to conversion.
                </p>
                <div className={styles.conceptNotice}>
                  <strong>Concept Interface Notice:</strong> AURELLE is a fictional studio
                  experiment by ORQIVON. No live booking engine is connected and submitting this
                  form does not create a real hotel reservation.
                </div>
              </div>

              <form className={styles.form} onSubmit={handleInquirySubmit} noValidate>
                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label htmlFor="au-name">Full Name *</label>
                    <input
                      id="au-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={inquiry.name}
                      onChange={handleInquiryChange}
                    />
                    {errors.name && <span className={styles.fieldError} role="alert">{errors.name}</span>}
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="au-email">Email Address *</label>
                    <input
                      id="au-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={inquiry.email}
                      onChange={handleInquiryChange}
                    />
                    {errors.email && <span className={styles.fieldError} role="alert">{errors.email}</span>}
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label htmlFor="au-sanctuary">Sanctuary</label>
                    <select
                      id="au-sanctuary"
                      name="sanctuary"
                      value={inquiry.sanctuary}
                      onChange={handleInquiryChange}
                    >
                      {ACCOMMODATIONS.map((room) => (
                        <option key={room.id} value={room.name}>
                          {room.name} ({room.area})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="au-guests">Party Size</label>
                    <select
                      id="au-guests"
                      name="guests"
                      value={inquiry.guests}
                      onChange={handleInquiryChange}
                    >
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="au-season">Preferred Dates or Season *</label>
                  <input
                    id="au-season"
                    name="season"
                    type="text"
                    placeholder="e.g. Autumn · 3 nights in October"
                    value={inquiry.season}
                    onChange={handleInquiryChange}
                  />
                  {errors.season && <span className={styles.fieldError} role="alert">{errors.season}</span>}
                </div>

                <div className={styles.field}>
                  <label htmlFor="au-notes">Special Requests (Optional)</label>
                  <textarea
                    id="au-notes"
                    name="notes"
                    rows={4}
                    placeholder="Dietary preferences, wellness rituals, or arrival notes..."
                    value={inquiry.notes}
                    onChange={handleInquiryChange}
                  />
                </div>

                <button type="submit" className={styles.btnGold}>
                  Preview Inquiry Summary
                </button>

                {submittedConcept && (
                  <div className={styles.inquiryResult} role="status">
                    <strong>Concept Inquiry Validated (Demo Only)</strong>
                    <p>
                      Thank you, {inquiry.name}. Your inquiry for the{' '}
                      <em>{inquiry.sanctuary}</em> ({inquiry.guests}, {inquiry.season}) passed
                      client-side validation. Because AURELLE is a fictional ORQIVON concept, no
                      reservation has been transmitted or booked.
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ── 8. Footer ───────────────────────────────────────────────────── */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerTop}>
            <div className={styles.footerBrand}>
              <a
                href="#au-hero"
                className={styles.brand}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('#au-hero')
                }}
              >
                AURELLE
              </a>
              <p className={styles.footerDesc}>
                A fictional luxury boutique hospitality concept designed and engineered by ORQIVON
                to demonstrate editorial storytelling and digital craft.
              </p>
            </div>

            <nav className={styles.footerNav} aria-label="AURELLE footer navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.href)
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
            <span>AURELLE · Self-Initiated Studio Concept by ORQIVON</span>
            <span>No real hotel or operating property is represented.</span>
          </div>
        </div>
      </footer>

      {/* ── Accommodation Detail Modal ──────────────────────────────────── */}
      {selectedRoom && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={selectedRoom.name}
          onClick={closeModal}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.modalClose}
              onClick={closeModal}
            >
              Close
            </button>
            <ResponsivePicture
              media={selectedRoom.media}
              alt={selectedRoom.alt}
              className={styles.modalImg}
              sizes="(max-width: 820px) 100vw, 780px"
            />
            <div className={styles.modalBody}>
              <span className={styles.eyebrow}>
                {selectedRoom.area} · {selectedRoom.guests}
              </span>
              <h3>{selectedRoom.name}</h3>
              <p>{selectedRoom.details}</p>
              <ul className={styles.modalList}>
                {selectedRoom.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
              <button
                type="button"
                className={styles.btnGold}
                onClick={() => handleRequestRoom(selectedRoom.name)}
              >
                Inquire About This Sanctuary
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Gallery Lightbox Modal ──────────────────────────────────────── */}
      {lightboxIdx !== null && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={GALLERY_ITEMS[lightboxIdx].title}
          onClick={closeModal}
        >
          <div className={styles.lightboxCard} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className={styles.modalClose}
              onClick={closeModal}
            >
              Close
            </button>
            <ResponsivePicture
              media={GALLERY_ITEMS[lightboxIdx].media}
              alt={GALLERY_ITEMS[lightboxIdx].alt}
              className={styles.lightboxImg}
              sizes="(max-width: 960px) 100vw, 960px"
            />
            <div className={styles.lightboxBar}>
              <div>
                <span className={styles.galleryCat}>{GALLERY_ITEMS[lightboxIdx].category}</span>
                <span className={styles.galleryTitle}>{GALLERY_ITEMS[lightboxIdx].title}</span>
              </div>
              <div className={styles.lightboxControls}>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                  }
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((i) => (i + 1) % GALLERY_ITEMS.length)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
