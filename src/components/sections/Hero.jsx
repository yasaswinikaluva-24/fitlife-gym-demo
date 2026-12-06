import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react'
import { HERO_DATA } from '../../data/gymData'
import { Button } from '../common/Button'
import './Hero.css'

/**
 * Full-bleed dark athletic hero section with neon-lime accents,
 * clear concept-demo framing, and quick-action navigation.
 */
export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__media" aria-hidden="true">
        <img
          src={HERO_DATA.image}
          alt={HERO_DATA.imageAlt}
          className="hero__image"
        />
        <div className="hero__overlay" />
        <div className="hero__grid-fx" />
      </div>

      <div className="container hero__content">
        <div className="hero__main">
          <span className="hero__badge">
            <Sparkles size={14} aria-hidden="true" />
            {HERO_DATA.badge}
          </span>

          <h1 className="hero__title">
            {HERO_DATA.headlineLead}{' '}
            <span className="hero__title-accent">{HERO_DATA.headlineAccent}</span>
          </h1>

          <p className="hero__subtitle">{HERO_DATA.subtitle}</p>

          <div className="hero__cta-row">
            <Button href="#membership" variant="primary" size="lg">
              Explore Memberships
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
            <Button href="#programs" variant="outline" size="lg">
              Explore Programs
            </Button>
          </div>
        </div>

        <div className="hero__highlights" aria-label="Facility concept overview">
          {HERO_DATA.highlights.map((item) => (
            <div key={item.label} className="hero__highlight-card">
              <span className="hero__highlight-label">{item.label}</span>
              <span className="hero__highlight-value">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      <a
        href="#about"
        className="hero__scroll-cue"
        aria-label="Scroll to About section"
      >
        <span>Scroll</span>
        <ChevronDown size={16} aria-hidden="true" />
      </a>
    </section>
  )
}
