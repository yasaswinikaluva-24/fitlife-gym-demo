import { CheckCircle2, Layers } from 'lucide-react'
import { ABOUT_DATA } from '../../data/gymData'
import { SectionHeader } from '../common/SectionHeader'
import './About.css'

/**
 * About section presenting the training philosophy, spatial zone breakdown,
 * and visual showcase of the functional conditioning floor.
 */
export function About() {
  return (
    <section id="about" className="section section--alt">
      <div className="container about__layout">
        <div className="about__left">
          <SectionHeader
            eyebrow={ABOUT_DATA.eyebrow}
            title={ABOUT_DATA.title}
            accentWord={ABOUT_DATA.accentWord}
            description={ABOUT_DATA.description}
          />

          <ul className="about__pillars">
            {ABOUT_DATA.pillars.map((pillar) => (
              <li key={pillar.id} className="about__pillar">
                <span className="about__pillar-icon" aria-hidden="true">
                  <CheckCircle2 size={18} />
                </span>
                <div>
                  <h3 className="about__pillar-title">{pillar.title}</h3>
                  <p className="about__pillar-detail">{pillar.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="about__right">
          <div className="about__media-frame">
            <img
              src={ABOUT_DATA.image}
              alt={ABOUT_DATA.imageAlt}
              className="about__image"
              loading="lazy"
              decoding="async"
            />
            <div className="about__media-tag">
              <Layers size={14} aria-hidden="true" />
              {ABOUT_DATA.mediaTag}
            </div>
          </div>

          <div className="about__zones" aria-label="Sample facility zones">
            {ABOUT_DATA.zoneSpecs.map((zone) => (
              <div key={zone.code} className="about__zone-card">
                <span className="about__zone-code">{zone.code}</span>
                <h4 className="about__zone-name">{zone.name}</h4>
                <span className="about__zone-focus">{zone.focus}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
