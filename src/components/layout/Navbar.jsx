import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { BRAND_CONFIG, NAV_LINKS } from '../../data/gymData'
import { Button } from '../common/Button'
import './Navbar.css'

/**
 * Sticky responsive navigation bar with scroll-aware glass backdrop,
 * configurable brand identity, section links, and mobile drawer toggle.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          aria-label={`${BRAND_CONFIG.fullName} Home`}
          onClick={handleLinkClick}
        >
          <span className="navbar__logo" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <rect
                x="2"
                y="2"
                width="28"
                height="28"
                rx="7"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M9 11H23M9 16H19M9 21H15"
                stroke="var(--accent-lime)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">
              {BRAND_CONFIG.nameLead}{' '}
              <span className="navbar__brand-accent">
                {BRAND_CONFIG.nameAccent}
              </span>
            </span>
            <span className="navbar__brand-sub">{BRAND_CONFIG.tagline}</span>
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a className="navbar__link" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <Button href="#contact" variant="primary" size="sm">
            {BRAND_CONFIG.navCtaLabel}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Button>
          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`navbar__drawer ${menuOpen ? 'navbar__drawer--open' : ''}`}
      >
        <nav aria-label="Mobile navigation">
          <ul className="navbar__drawer-list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  className="navbar__drawer-link"
                  href={item.href}
                  onClick={handleLinkClick}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="navbar__drawer-cta">
          <Button
            href="#contact"
            variant="primary"
            size="md"
            onClick={handleLinkClick}
          >
            {BRAND_CONFIG.navCtaLabel}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </header>
  )
}
