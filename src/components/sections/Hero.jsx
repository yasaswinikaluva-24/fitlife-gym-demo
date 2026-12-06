import { lazy, Suspense } from 'react'
import { ArrowRight, ChevronDown, Loader2, Sparkles } from 'lucide-react'
import { HERO_3D_CONFIG, HERO_DATA } from '../../data/gymData'
import { Button } from '../common/Button'
import './Hero.css'

const Hero3DStage = lazy(() => import('../3d/Hero3DStage'))

function Hero3DFallback() {
  return (
    <div className="hero__stage-loading" role="status" aria-live="polite">
      <img
        src={HERO_3D_CONFIG.placeholderImage}
        alt={HERO_3D_CONFIG.placeholderAlt}
        className="hero__stage-loading-img"
        decoding="async"
      />
      <div className="hero__stage-loading-overlay">
        <Loader2 size={22} className="hero__spinner" aria-hidden="true" />
        <span>Loading 3D studio stage...</span>
      </div>
    </div>
  )
}

/**
 * Split two-column dark athletic hero section featuring the headline/CTAs on
 * the left and the lazy-loaded interactive 3D studio stage on the right.
 */
export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__grid-fx" />
        <div className="hero__glow-orb" />
      </div>

      <div className="container hero__content">
        <div className="hero__split">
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
              <Button href={HERO_DATA.primaryCta.href} variant="primary" size="lg">
                {HERO_DATA.primaryCta.label}
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
              <Button href={HERO_DATA.secondaryCta.href} variant="outline" size="lg">
                {HERO_DATA.secondaryCta.label}
              </Button>
            </div>
          </div>

          <div className="hero__stage-col">
            <Suspense fallback={<Hero3DFallback />}>
              <Hero3DStage />
            </Suspense>
          </div>
        </div>

        <div className="hero__highlights" aria-label="Studio overview highlights">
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
