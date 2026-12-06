import { ArrowRight, Check, Info } from 'lucide-react'
import { MEMBERSHIP_DATA } from '../../data/gymData'
import { Button } from '../common/Button'
import { SectionHeader } from '../common/SectionHeader'
import './MembershipPlans.css'

/**
 * Membership Plans section presenting sample tier structures without
 * unverified prices. Selecting a tier pre-fills the Contact inquiry form.
 */
export function MembershipPlans({ onSelectPlan }) {
  const handleSelect = (planName) => {
    if (onSelectPlan) {
      onSelectPlan(planName)
    }
    const contactEl = document.getElementById('contact-form-panel') || document.getElementById('contact')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="membership" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="04 / Membership • Illustrative Only"
          title="Illustrative Sample"
          accentWord="Access Tiers"
          description="Illustrative plan outlines for concept demonstration only—no prices, discounts, or verified benefits are invented. Confirm official plans directly at the club."
        />

        <div className="plans__grid">
          {MEMBERSHIP_DATA.map((plan) => (
            <article
              key={plan.id}
              className={`plan-card ${plan.featured ? 'plan-card--featured' : ''}`}
            >
              <div className="plan-card__top">
                <span className="plan-card__tier">{plan.tier}</span>
                {plan.featured && (
                  <span className="plan-card__popular">Illustrative Tier</span>
                )}
              </div>

              <h3 className="plan-card__name">{plan.name}</h3>

              <div className="plan-card__price-box">
                <span className="plan-card__price-status">{plan.priceStatus}</span>
                <span className="plan-card__price-note">
                  Illustrative sample — no prices or discounts listed
                </span>
              </div>

              <p className="plan-card__summary">{plan.summary}</p>

              <ul className="plan-card__features">
                {plan.features.map((feature) => (
                  <li key={feature} className="plan-card__feature">
                    <Check size={16} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="plan-card__footer">
                <Button
                  variant={plan.featured ? 'primary' : 'outline'}
                  size="md"
                  onClick={() => handleSelect(plan.name)}
                >
                  {plan.ctaLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </div>
            </article>
          ))}
        </div>

        <p className="plans__disclaimer">
          <Info size={16} aria-hidden="true" />
          <span>
            Disclaimer: Tier names and inclusions above are temporary sample
            content for UI preview only. Contact the gym directly for verified
            pricing and policies.
          </span>
        </p>
      </div>
    </section>
  )
}
