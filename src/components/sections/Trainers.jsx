import { Award, ShieldCheck } from 'lucide-react'
import { TRAINERS_DATA } from '../../data/gymData'
import { SectionHeader } from '../common/SectionHeader'
import './Trainers.css'

/**
 * Trainers section showcasing configurable coaching profiles with editorial
 * fitness photography. All profiles are labeled as sample template content
 * until replaced with verified trainer details in gymData.js.
 */
export function Trainers() {
  return (
    <section id="trainers" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow="03 / Trainers • Sample Content"
          title="Coaching"
          accentWord="Profiles"
          description="Sample trainer cards configured in src/data/gymData.js. Replace sample names, biographies, specializations, and credentials with verified coach details before launch."
        />

        <div className="trainers__grid">
          {TRAINERS_DATA.map((trainer, index) => (
            <article key={trainer.id} className="trainer-card">
              <div className="trainer-card__media">
                <img
                  src={trainer.image}
                  alt={trainer.imageAlt}
                  className="trainer-card__img"
                  loading="lazy"
                  decoding="async"
                />
                <div className="trainer-card__media-overlay" aria-hidden="true" />
              </div>

              <div className="trainer-card__body">
                <div className="trainer-card__meta">
                  <span className="trainer-card__index">0{index + 1}</span>
                  <span className="trainer-card__badge">{trainer.badge}</span>
                </div>

                <div className="trainer-card__identity">
                  <h3 className="trainer-card__name">{trainer.name}</h3>
                  <p className="trainer-card__role">{trainer.role}</p>
                  <span className="trainer-card__specialty">
                    <Award size={14} aria-hidden="true" />
                    {trainer.specialty}
                  </span>
                </div>

                <p className="trainer-card__bio">{trainer.bio}</p>

                <ul className="trainer-card__creds">
                  {trainer.credentials.map((cred) => (
                    <li key={cred} className="trainer-card__cred">
                      <ShieldCheck size={15} aria-hidden="true" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
