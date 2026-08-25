import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageSquareHeart, Star, CheckCircle2, Send } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import { useUser } from '../../context/UserContext'
import { useToast } from '../../components/Toast/Toast'
import './Feedback.css'

const TYPES = ['Suggestion', 'Bug Report', 'Website Experience', 'Career Content', 'Other']
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const EMPTY = { name: '', email: '', type: 'Suggestion', rating: 0, message: '' }

export default function Feedback() {
  const { username, session } = useUser()
  const [form, setForm] = useState({ ...EMPTY, name: username || '', email: session?.email || '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [hoverRating, setHoverRating] = useState(0)
  const { notify } = useToast()

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Please tell us your name'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!EMAIL_PATTERN.test(form.email)) next.email = 'Enter a valid email address'
    if (!form.rating) next.rating = 'Choose a rating from 1 to 5'
    if (!form.message.trim()) next.message = 'Please write your feedback'
    else if (form.message.trim().length < 12) next.message = 'A little more detail would help us act on this'
    return next
  }

  function onSubmit(event) {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) {
      notify('Please check the form', { tone: 'error', description: 'Some required fields need attention.' })
      return
    }
    setSubmitted(true)
    notify('Feedback submitted', { tone: 'success', description: 'Thank you for helping us improve.' })
  }

  function reset() {
    setForm({ ...EMPTY, name: username || '', email: session?.email || '' })
    setErrors({})
    setSubmitted(false)
  }

  function update(patch) {
    setForm((current) => ({ ...current, ...patch }))
    setErrors((current) => {
      const next = { ...current }
      Object.keys(patch).forEach((key) => delete next[key])
      return next
    })
  }

  return (
    <div className="feedback-page page-shell">
      <div className="container container-narrow">
        <Breadcrumb items={[{ label: 'Feedback' }]} />

        <header className="page-head feedback-head">
          <span className="eyebrow">
            <MessageSquareHeart size={14} />
            We are listening
          </span>
          <h1>We Value Your Feedback</h1>
          <p>Help us make Career Vista better. Tell us what worked, what did not, and what is missing.</p>
        </header>

        <div className="card feedback-card">
          {submitted ? (
            <div className="success-panel">
              <span className="success-panel-icon">
                <CheckCircle2 size={32} strokeWidth={2} />
              </span>
              <h2>Thank you for helping us improve Career Vista.</h2>
              <p>
                Your {form.type.toLowerCase()} has been recorded with a {form.rating} star rating. Because this is a
                frontend-only build, nothing was sent to a server.
              </p>
              <div className="feedback-success-actions">
                <button type="button" className="btn btn-secondary" onClick={reset}>
                  Send more feedback
                </button>
                <Link to="/" className="btn btn-primary">
                  Back to Career Vista
                </Link>
              </div>
            </div>
          ) : (
            <form className="feedback-form" onSubmit={onSubmit} noValidate>
              <div className="feedback-row">
                <div className="field">
                  <label htmlFor="feedback-name">
                    Name <span className="req">*</span>
                  </label>
                  <input
                    id="feedback-name"
                    className={`input ${errors.name ? 'invalid' : ''}`}
                    value={form.name}
                    onChange={(event) => update({ name: event.target.value })}
                    placeholder="Your name"
                    autoComplete="name"
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="field">
                  <label htmlFor="feedback-email">
                    Email <span className="req">*</span>
                  </label>
                  <input
                    id="feedback-email"
                    type="email"
                    className={`input ${errors.email ? 'invalid' : ''}`}
                    value={form.email}
                    onChange={(event) => update({ email: event.target.value })}
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

              <div className="field">
                <span className="feedback-legend">
                  Feedback type <span className="req">*</span>
                </span>
                <div className="chip-row" role="radiogroup" aria-label="Feedback type">
                  {TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      role="radio"
                      aria-checked={form.type === type}
                      className={`chip ${form.type === type ? 'is-active' : ''}`}
                      onClick={() => update({ type })}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <span className="feedback-legend">
                  Rating <span className="req">*</span>
                </span>
                <div className="feedback-rating" role="radiogroup" aria-label="Rating out of 5">
                  {[1, 2, 3, 4, 5].map((value) => {
                    const filled = (hoverRating || form.rating) >= value
                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={form.rating === value}
                        aria-label={`${value} out of 5`}
                        className={`feedback-star ${filled ? 'is-filled' : ''}`}
                        onMouseEnter={() => setHoverRating(value)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => update({ rating: value })}
                      >
                        <Star size={26} fill={filled ? 'currentColor' : 'none'} />
                      </button>
                    )
                  })}
                  <span className="feedback-rating-label">
                    {form.rating ? `${form.rating} of 5` : 'Not rated yet'}
                  </span>
                </div>
                {errors.rating && <span className="field-error">{errors.rating}</span>}
              </div>

              <div className="field">
                <label htmlFor="feedback-message">
                  Message <span className="req">*</span>
                </label>
                <textarea
                  id="feedback-message"
                  className={`textarea ${errors.message ? 'invalid' : ''}`}
                  value={form.message}
                  onChange={(event) => update({ message: event.target.value })}
                  placeholder="Tell us what happened, what you expected, or what would make this more useful."
                />
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn-primary btn-lg">
                <Send size={16} />
                Submit Feedback
              </button>

              <p className="feedback-note">
                This form runs entirely in your browser. Nothing is transmitted or stored on a server.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
