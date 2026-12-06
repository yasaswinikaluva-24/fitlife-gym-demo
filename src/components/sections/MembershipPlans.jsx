import { ArrowRight, Check, Info } from 'lucide-react'
import { MEMBERSHIP_DATA } from '../../data/gymData'
import { Button } from '../common/Button'
import { SectionHeader } from '../common/SectionHeader'
import './MembershipPlans.css'

/**
 * Membership Plans section presenting editable Starter, Performance, and Elite
 * placeholder tiers without invented prices or guarantees.
 */
export function MembershipPlans({ onSelectPlan }) {
  const handleSelect = (planName) => {
    if (onSelectPlan) {
      onSelectPlan(planName)
    }
    const contactEl =
      document.getElementById('contact-form-panel') ||
      document.getElementById('contact')
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="membership" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="04 / Membership • Editable Placeholders"
          title="Flexible Membership"
          accentWord="Templates"
          description="Sample Starter, Performance, and Elite tier outlines configured in src/data/gymData.js. No prices or business guarantees are invented—customize with verified rates before launch."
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
                  <span className="plan-card__popular">Featured Tier</span>
                )}
              </div>

              <h3 className="plan-card__name">{plan.name}</h3>

              <div className="plan-card__price-box">
                <span className="plan-card__price-status">
                  {plan.pricePlaceholder}
                </span>
                <span className="plan-card__price-note">{plan.priceNote}</span>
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
            Template Notice: Membership names, features, and pricing labels are
            editable placeholders in <code>src/data/gymData.js</code>. Replace with
            official club pricing and terms before publishing.
          </span>
        </p>
      </div>
    </section>
  )
}
