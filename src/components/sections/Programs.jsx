import { Activity, Dumbbell, Flame, HeartPulse } from 'lucide-react'
import { PROGRAMS_DATA } from '../../data/gymData'
import { SectionHeader } from '../common/SectionHeader'
import './Programs.css'

const ICON_MAP = {
  Dumbbell,
  Flame,
  Activity,
  HeartPulse,
}

/**
 * Fitness Programs section showcasing sample training tracks,
 * intensity levels, and focus pillars.
 */
export function Programs() {
  return (
    <section id="programs" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="02 / Fitness Programs"
          title="Structured Tracks for"
          accentWord="Every Goal"
          description="Sample training tracks illustrating how strength, conditioning, functional movement, and recovery can be organized across the week."
        />

        <div className="programs__grid">
          {PROGRAMS_DATA.map((program) => {
            const IconComponent = ICON_MAP[program.icon] || Dumbbell
            return (
              <article key={program.id} className="program-card">
                <div className="program-card__top">
                  <span className="program-card__icon" aria-hidden="true">
                    <IconComponent size={22} />
                  </span>
                  <div className="program-card__meta">
                    <span className="program-card__code">{program.code}</span>
                    <span className="program-card__tag">{program.tag}</span>
                  </div>
                </div>

                <h3 className="program-card__title">{program.title}</h3>
                <p className="program-card__summary">{program.summary}</p>

                <div className="program-card__specs">
                  <div className="program-card__spec">
                    <span className="program-card__spec-label">Level</span>
                    <span className="program-card__spec-val">{program.level}</span>
                  </div>
                  <div className="program-card__spec">
                    <span className="program-card__spec-label">Format</span>
                    <span className="program-card__spec-val">{program.schedule}</span>
                  </div>
                </div>

                <ul className="program-card__pills" aria-label="Focus areas">
                  {program.focusPoints.map((point) => (
                    <li key={point} className="program-card__pill">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
