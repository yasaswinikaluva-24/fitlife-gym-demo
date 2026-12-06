import { ArrowUp } from 'lucide-react'
import { NAV_LINKS } from '../../data/gymData'
import './Footer.css'

/**
 * Footer with quick section navigation and explicit independent-concept
 * disclosure (no fabricated phone numbers, emails, or official claims).
 */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="footer__wordmark">
            FITLIFE <span className="footer__accent">GYM</span> GUNTUR
          </div>
          <p className="footer__desc">
            Independent web design concept demo showcasing a dark athletic UI,
            modular sections, and sample fitness content. Not an official
            website or affiliated business portal.
          </p>
          <span className="footer__badge">
            Concept Demo • Sample Placeholders Only
          </span>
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
          <h3 className="footer__heading">Demo Notice</h3>
          <ul className="footer__notes">
            <li>No fabricated testimonials or member reviews.</li>
            <li>No unverified membership prices or fee claims.</li>
            <li>No invented street addresses, phones, or emails.</li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__copyright">
          Fitlife Gym Guntur Concept Demo • Built with React &amp; Vite
        </p>
        <a className="footer__top-btn" href="#home" aria-label="Back to top">
          Back to top
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
