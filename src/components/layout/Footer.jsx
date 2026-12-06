import { ArrowUp } from 'lucide-react'
import { BRAND_CONFIG, NAV_LINKS } from '../../data/gymData'
import './Footer.css'

/**
 * Footer with quick section navigation, centralized brand identity,
 * and explicit template/placeholder disclosure.
 */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="footer__wordmark">
            {BRAND_CONFIG.nameLead}{' '}
            <span className="footer__accent">{BRAND_CONFIG.nameAccent}</span>
          </div>
          <p className="footer__desc">{BRAND_CONFIG.footerSummary}</p>
          <span className="footer__badge">{BRAND_CONFIG.demoBadge}</span>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Sections</h3>
          <ul className="footer__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a className="footer__link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">Template Notes</h3>
          <ul className="footer__notes">
            <li>Configure brand, plans, and trainers in src/data/gymData.js.</li>
            <li>Sample content only — replace with verified club details.</li>
            <li>Frontend-only enquiry form until a backend is connected.</li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__copyright">
          {BRAND_CONFIG.fullName} • {BRAND_CONFIG.copyrightNote}
        </p>
        <a className="footer__top-btn" href="#home" aria-label="Back to top">
          Back to top
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
