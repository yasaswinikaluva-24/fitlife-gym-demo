import { Info } from 'lucide-react'
import { BRAND_CONFIG } from '../../data/gymData'
import './DemoBanner.css'

/**
 * Disclosure bar indicating this site is a configurable gym website template
 * using sample placeholder content until customized with verified club details.
 */
export function DemoBanner() {
  return (
    <div className="demo-banner" role="note" aria-label="Template demo notice">
      <div className="container demo-banner__inner">
        <span className="demo-banner__badge">
          <Info size={14} aria-hidden="true" />
          {BRAND_CONFIG.demoBadge}
        </span>
        <p className="demo-banner__text">
          <strong>{BRAND_CONFIG.fullName}</strong> — {BRAND_CONFIG.demoNotice}
        </p>
      </div>
    </div>
  )
}
