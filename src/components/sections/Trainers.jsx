import { Award, ShieldCheck, UserCheck } from 'lucide-react'
import { TRAINERS_DATA } from '../../data/gymData'
import { SectionHeader } from '../common/SectionHeader'
import './Trainers.css'

/**
 * Trainers section displaying clearly marked sample coaching role profiles
 * rather than invented staff names or unverified personal credentials.
 */
export function Trainers() {
  return (
    <section id="trainers" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow="03 / Trainers • Demo Content"
          title="Sample Coaching"
          accentWord="Profiles"
          description="Demo content only: illustrative role profiles showing potential coaching specialties. No real staff names, qualifications, or achievements are listed."
        />

        <div className="trainers__grid">
          {TRAINERS_DATA.map((trainer, index) => (
            <article key={trainer.id} className="trainer-card">
              <div className="trainer-card__header">
                <div className="trainer-card__avatar" aria-hidden="true">
                  <span className="trainer-card__index">
                    0{index + 1}
                  </span>
                  <UserCheck size={24} className="trainer-card__avatar-icon" />
                </div>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
