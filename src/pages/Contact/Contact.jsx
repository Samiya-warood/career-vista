import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, ExternalLink, MessageSquareHeart } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import { useToast } from '../../components/Toast/Toast'
import './Contact.css'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^[0-9+\-\s()]{7,20}$/

const EMPTY = { name: '', email: '', phone: '', subject: '', message: '' }

const DETAILS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'careervista@gmail.com',
    href: 'mailto:careervista@gmail.com',
    note: 'We reply within two working days.',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+92 42 1122 3344',
    href: 'tel:+924211223344',
    note: 'Monday to Friday during working hours.',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Office 12, 2nd Floor, Shahrah-e-Faisal, Karachi, Pakistan',
    note: 'Visits by appointment only.',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    value: 'Mon - Fri, 9:00 AM - 6:00 PM (PKT)',
    note: 'Closed on public holidays.',
  },
]

const MAP_QUERY = 'Shahrah-e-Faisal, Karachi, Pakistan'
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`
const MAP_BBOX = '67.030,24.845,67.110,24.895'
const MAP_MARKER = '24.8700,67.0700'
const MAP_EMBED =
  'https://www.openstreetmap.org/export/embed.html' +
  `?bbox=${encodeURIComponent(MAP_BBOX)}&layer=mapnik&marker=${encodeURIComponent(MAP_MARKER)}`

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const { notify } = useToast()

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    else if (form.name.trim().length < 2) next.name = 'Enter your full name'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!EMAIL_PATTERN.test(form.email)) next.email = 'Enter a valid email address'
    if (form.phone.trim() && !PHONE_PATTERN.test(form.phone)) next.phone = 'Enter a valid phone number'
    if (!form.subject.trim()) next.subject = 'Subject is required'
    if (!form.message.trim()) next.message = 'Message is required'
    else if (form.message.trim().length < 15) next.message = 'Please add a little more detail'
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
    notify('Message submitted', { tone: 'success', description: 'Thank you for getting in touch.' })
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
    <div className="contact-page page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'Contact' }]} />

        <header className="page-head contact-head">
          <span className="eyebrow">
            <Mail size={14} />
            Get in touch
          </span>
          <h1>
            Contact <span className="contact-title-accent">Career Vista</span>
          </h1>
          <p>Have a question, suggestion or feedback? We would love to hear from you.</p>
        </header>

        <div className="contact-layout">
          <aside className="contact-info">
            <h2>Contact Information</h2>
            <ul className="contact-details">
              {DETAILS.map((detail) => {
                const Icon = detail.icon
                return (
                  <li key={detail.label}>
                    <span className="contact-info-icon">
                      <Icon size={18} strokeWidth={1.9} />
                    </span>
                    <div className="contact-detail-text">
                      <small>{detail.label}</small>
                      {detail.href ? (
                        <a href={detail.href}>{detail.value}</a>
                      ) : (
                        <strong>{detail.value}</strong>
                      )}
                      <span className="contact-detail-note">{detail.note}</span>
                    </div>
                  </li>
                )
              })}
            </ul>

            <div className="contact-map">
              <div className="contact-map-frame">
                <iframe
                  title="Career Vista office location on the map"
                  src={MAP_EMBED}
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="contact-map-body">
                <strong>Career Vista Head Office</strong>
                <span>Office 12, 2nd Floor, Shahrah-e-Faisal, Karachi</span>
                <a href={MAPS_URL} target="_blank" rel="noreferrer noopener" className="contact-map-link">
                  <ExternalLink size={14} />
                  Open in Google Maps
                </a>
              </div>
            </div>

            <Link to="/feedback" className="contact-feedback-link">
              <MessageSquareHeart size={16} />
              Prefer to leave structured feedback instead?
            </Link>
          </aside>

          <div className="card contact-form-card">
            {submitted ? (
              <div className="success-panel">
                <span className="success-panel-icon">
                  <CheckCircle2 size={32} strokeWidth={2} />
                </span>
                <h2>Thank you! Your message has been submitted successfully.</h2>
                <p>
                  We have recorded your message about &ldquo;{form.subject}&rdquo;. Because Career Vista is
                  frontend-only, nothing was sent to a server.
                </p>
                <div className="contact-success-actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setForm(EMPTY)
                      setSubmitted(false)
                    }}
                  >
                    Send another message
                  </button>
                  <Link to="/" className="btn btn-primary">
                    Back to Career Vista
                  </Link>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={onSubmit} noValidate>
                <h2>Send us a message</h2>

                <div className="contact-form-row">
                  <div className="field">
                    <label htmlFor="contact-name">
                      Name <span className="req">*</span>
                    </label>
                    <input
                      id="contact-name"
                      className={`input ${errors.name ? 'invalid' : ''}`}
                      value={form.name}
                      onChange={(event) => update({ name: event.target.value })}
                      placeholder="Your full name"
                      autoComplete="name"
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-email">
                      Email <span className="req">*</span>
                    </label>
                    <input
                      id="contact-email"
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

                <div className="contact-form-row">
                  <div className="field">
                    <label htmlFor="contact-phone">Phone</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      className={`input ${errors.phone ? 'invalid' : ''}`}
                      value={form.phone}
                      onChange={(event) => update({ phone: event.target.value })}
                      placeholder="+92 300 1234567"
                      autoComplete="tel"
                    />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>

                  <div className="field">
                    <label htmlFor="contact-subject">
                      Subject <span className="req">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      className={`input ${errors.subject ? 'invalid' : ''}`}
                      value={form.subject}
                      onChange={(event) => update({ subject: event.target.value })}
                      placeholder="What is this about?"
                    />
                    {errors.subject && <span className="field-error">{errors.subject}</span>}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-message">
                    Message <span className="req">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    className={`textarea ${errors.message ? 'invalid' : ''}`}
                    value={form.message}
                    onChange={(event) => update({ message: event.target.value })}
                    placeholder="Write your question or message here."
                  />
                  {errors.message && <span className="field-error">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary btn-lg">
                  <Send size={16} />
                  Send Message
                </button>

                <p className="contact-note">
                  This form validates and confirms in your browser. No data leaves this device.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
