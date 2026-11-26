import { useState, useEffect, useRef } from 'react'
import styles from './Navbar.module.css'

const links = [
  { label: 'Home',     href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Work',     href: '#work' },
  { label: 'Studio',   href: '#studio' },
  { label: 'Contact',  href: '#contact' },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)
  const [active,    setActive]    = useState('hero')
  const hamburgerRef = useRef(null)
  const drawerRef    = useRef(null)

  const closeDrawer = () => {
    if (drawerRef.current?.contains(document.activeElement)) {
      if (hamburgerRef.current && hamburgerRef.current.offsetParent !== null) {
        hamburgerRef.current.focus({ preventScroll: true })
      } else if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur()
      }
    }
    setMenuOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Track active section */
  useEffect(() => {
    const sections = links.map(l => document.querySelector(l.href))
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }),
      { threshold: 0.3 }
    )
    sections.forEach(s => s && obs.observe(s))
    return () => obs.disconnect()
  }, [])

  /* Sync inert property, lock body scroll when mobile menu open, & close on Escape */
  useEffect(() => {
    if (drawerRef.current) {
      drawerRef.current.inert = !menuOpen
    }
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    if (!menuOpen) return () => { document.body.style.overflow = '' }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeDrawer()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  const handleLink = (href) => {
    closeDrawer()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav
        className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className={styles.inner}>
          {/* Wordmark */}
          <a
            className={styles.logo}
            href="#hero"
            onClick={e => { e.preventDefault(); handleLink('#hero') }}
            aria-label="ORQIVON — Home"
          >
            <span className={styles.logoMark}>O</span>
            <span className={styles.logoText}>RQIVON</span>
          </a>

          {/* Desktop links */}
          <ul className={styles.links} role="list">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a
                  className={`${styles.link} ${active === href.slice(1) ? styles.linkActive : ''}`}
                  href={href}
                  onClick={e => { e.preventDefault(); handleLink(href) }}
                  aria-current={active === href.slice(1) ? 'page' : undefined}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <a
            className={styles.cta}
            href="#contact"
            onClick={e => { e.preventDefault(); handleLink('#contact') }}
          >
            Start a Project
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          {/* Hamburger */}
          <button
            ref={hamburgerRef}
            className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
            onClick={() => (menuOpen ? closeDrawer() : setMenuOpen(true))}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        ref={drawerRef}
        id="mobile-navigation-drawer"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <ul className={styles.mobileLinks} role="list">
          {links.map(({ label, href }, i) => (
            <li key={label} style={{ transitionDelay: `${i * 55}ms` }}>
              <a
                href={href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={e => { e.preventDefault(); handleLink(href) }}
              >
                <span className={styles.mobileNum}>0{i + 1}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className={styles.mobileCta}>
          <a
            href="#contact"
            className="btn-primary"
            tabIndex={menuOpen ? 0 : -1}
            onClick={e => { e.preventDefault(); handleLink('#contact') }}
          >
            Start a Project
          </a>
        </div>
      </div>
    </>
  )
}
