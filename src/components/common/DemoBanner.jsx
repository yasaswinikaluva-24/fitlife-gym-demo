import { Info } from 'lucide-react'
import './DemoBanner.css'

/**
 * Subtle disclosure bar making clear this site is an independent concept demo
 * with placeholder sample content rather than an official gym website.
 */
export function DemoBanner() {
  return (
    <div className="demo-banner" role="note" aria-label="Concept demo notice">
      <div className="container demo-banner__inner">
        <span className="demo-banner__badge">
          <Info size={14} aria-hidden="true" />
          Concept Demo
        </span>
        <p className="demo-banner__text">
          Independent design showcase for <strong>Fitlife Gym Guntur</strong> —
          sample layout &amp; placeholder content only, not an official business
          website.
        </p>
      </div>
    </div>
  )
}
