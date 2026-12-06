import { useEffect, useState } from 'react'
import { AlertCircle, CheckCircle2, Clock, MapPin, PhoneCall, Send } from 'lucide-react'
import { CONTACT_PLACEHOLDERS, MEMBERSHIP_DATA } from '../../data/gymData'
import { Button } from '../common/Button'
import { SectionHeader } from '../common/SectionHeader'
import './Contact.css'

const ICON_MAP = {
  MapPin,
  PhoneCall,
  Clock,
}

/**
 * Contact section featuring clearly marked placeholder business info
 * (no invented addresses/phone numbers/emails) and a validated frontend-only
 * enquiry demo form that explicitly states no backend delivery occurs.
 */
export function Contact({ selectedPlan = '' }) {
  const [formState, setFormState] = useState({
    name: '',
    goal: 'Strength & Hypertrophy',
    tier: selectedPlan || MEMBERSHIP_DATA[1].name,
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (selectedPlan) {
      setFormState((prev) => ({ ...prev, tier: selectedPlan }))
      setSubmitted(false)
      setErrors({})
    }
  }, [selectedPlan])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const nextErrors = {}
    const trimmedName = formState.name.trim()
    const trimmedMessage = formState.message.trim()

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.'
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.'
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please enter a short enquiry note.'
    } else if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please enter at least 10 characters for your enquiry.'
    }

    return nextErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateForm()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setErrors({})
    setSubmitted(true)
  }

  const handleReset = () => {
    setSubmitted(false)
    setErrors({})
    setFormState({
      name: '',
      goal: 'Strength & Hypertrophy',
      tier: MEMBERSHIP_DATA[1].name,
      message: '',
    })
  }

  return (
    <section id="contact" className="section">
      <div className="container contact__layout">
        <div className="contact__info">
          <SectionHeader
            eyebrow="06 / Contact • Placeholders"
            title="Start a"
            accentWord="Conversation"
            description="Independent concept demo only. All contact items below are placeholders—no phone numbers, email addresses, or business details are invented."
          />

          <div className="contact__cards">
            {CONTACT_PLACEHOLDERS.map((item) => {
              const Icon = ICON_MAP[item.icon] || MapPin
              return (
                <div key={item.label} className="contact__card">
                  <span className="contact__card-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <div>
                    <span className="contact__card-label">{item.label}</span>
                    <h3 className="contact__card-value">{item.value}</h3>
                    <p className="contact__card-note">{item.note}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div id="contact-form-panel" className="contact__form-wrap">
          <div className="contact__form-header">
            <span className="contact__demo-pill">Frontend Demo Only • No Backend</span>
            <h3 className="contact__form-title">Sample Enquiry Form</h3>
            <p className="contact__form-sub">
              Validates locally in your browser. There is no backend server—enquiries
              submitted here are for UI demonstration only and are not sent or
              delivered to Fitlife Gym Guntur.
            </p>
          </div>

          {submitted ? (
            <div className="contact__success" role="status" aria-live="polite">
              <CheckCircle2 size={36} className="contact__success-icon" />
              <h4>Validation Passed (Frontend Demo Only)</h4>
              <p>
                Thank you, <strong>{formState.name.trim()}</strong>. Your sample
                enquiry for <strong>{formState.tier}</strong> ({formState.goal})
                passed local form validation.
              </p>
              <p className="contact__success-note">
                <strong>Important:</strong> Because this site is a static frontend
                demo without a backend, this enquiry was <strong>not delivered</strong>{' '}
                to the gym. Please contact Fitlife Gym Guntur through their official
                channels for real enquiries.
              </p>
              <Button variant="outline" size="sm" onClick={handleReset}>
                Reset Demo Form
              </Button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__field">
                <label htmlFor="contact-name">
                  Your Name <span className="contact__required">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formState.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  required
                />
                {errors.name && (
                  <span id="contact-name-error" className="contact__error" role="alert">
                    <AlertCircle size={14} aria-hidden="true" />
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="contact__row">
                <div className="contact__field">
                  <label htmlFor="contact-goal">Training Focus</label>
                  <select
                    id="contact-goal"
                    name="goal"
                    value={formState.goal}
                    onChange={handleChange}
                  >
                    <option value="Strength & Hypertrophy">
                      Strength &amp; Hypertrophy
                    </option>
                    <option value="Metabolic Conditioning">
                      Metabolic Conditioning
                    </option>
                    <option value="Functional Movement">
                      Functional Movement
                    </option>
                    <option value="Mobility & Recovery Flow">
                      Mobility &amp; Recovery Flow
                    </option>
                  </select>
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-tier">Sample Tier Interest</label>
                  <select
                    id="contact-tier"
                    name="tier"
                    value={formState.tier}
                    onChange={handleChange}
                  >
                    {MEMBERSHIP_DATA.map((plan) => (
                      <option key={plan.id} value={plan.name}>
                        {plan.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message">
                  Enquiry Message <span className="contact__required">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Enter a sample question about timings, beginner orientation, or coaching..."
                  value={formState.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  required
                />
                {errors.message && (
                  <span
                    id="contact-message-error"
                    className="contact__error"
                    role="alert"
                  >
                    <AlertCircle size={14} aria-hidden="true" />
                    {errors.message}
                  </span>
                )}
              </div>

              <Button type="submit" variant="primary" size="lg">
                Test Form Validation (Demo)
                <Send size={16} aria-hidden="true" />
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
