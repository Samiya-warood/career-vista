import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Instagram, Linkedin, Youtube, Send, Mail, Phone, MapPin, ArrowRight } from 'lucide-react'
import Logo from '../Logo/Logo'
import { useToast } from '../Toast/Toast'
import './Footer.css'

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Career Bank', to: '/career-bank' },
      { label: 'Career Quiz', to: '/career-quiz' },
      { label: 'Resources', to: '/resources' },
      { label: 'Success Stories', to: '/success-stories' },
    ],
  },
  {
    title: 'Guidance',
    links: [
      { label: 'For Students', to: '/stream-selector' },
      { label: 'For Graduates', to: '/cv-guidance' },
      { label: 'For Professionals', to: '/interview-preparation' },
      { label: 'Admission & Coaching', to: '/admission-coaching' },
      { label: 'Videos & Podcasts', to: '/videos' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Feedback', to: '/feedback' },
      { label: 'My Bookmarks', to: '/bookmarks' },
      { label: 'My Profile', to: '/profile' },
    ],
  },
]

const SOCIALS = [
  { label: 'Facebook', icon: Facebook, href: 'https://www.facebook.com' },
  { label: 'Instagram', icon: Instagram, href: 'https://www.instagram.com' },
  { label: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com' },
  { label: 'YouTube', icon: Youtube, href: 'https://www.youtube.com' },
]

const CONTACT = [
  { icon: Mail, label: 'hello@careervista.pk', href: 'mailto:hello@careervista.pk' },
  { icon: Phone, label: '+92 42 1122 3344', href: 'tel:+924211223344' },
  { icon: MapPin, label: 'Shahrah-e-Faisal, Karachi, Pakistan' },
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function Footer() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const { notify } = useToast()

  function onSubscribe(event) {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Enter a valid email address')
      return
    }
    setError('')
    setEmail('')
    notify('You are on the list', {
      tone: 'success',
      description: 'Career updates will appear here in this browser only.',
    })
  }

  return (
    <footer className="footer">
      <div className="container">
        <section className="footer-cta">
          <div className="footer-cta-text">
            <span className="footer-cta-eyebrow">Newsletter</span>
            <h2>Stay Ahead of Your Career</h2>
            <p>New guides, career profiles and preparation material, without the noise.</p>
          </div>

          <form className="footer-cta-form" onSubmit={onSubscribe} noValidate>
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <div className="footer-field">
              <Mail size={17} aria-hidden="true" />
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (error) setError('')
                }}
                placeholder="Your email address"
                autoComplete="email"
              />
              <button type="submit">
                Subscribe
                <Send size={15} />
              </button>
            </div>
            {error && <span className="footer-error">{error}</span>}
          </form>
        </section>
      </div>

      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo variant="light" size="lg" withTagline />
          <p>
            Career Vista brings career exploration, guidance, resources and practical preparation into one place, so
            students, graduates and professionals can decide with evidence rather than guesswork.
          </p>

          <ul className="footer-contact">
            {CONTACT.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.label}>
                  <Icon size={15} />
                  {item.href ? <a href={item.href}>{item.label}</a> : <span>{item.label}</span>}
                </li>
              )
            })}
          </ul>

          <div className="footer-socials">
            {SOCIALS.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Career Vista on ${social.label}`}
                >
                  <Icon size={17} />
                </a>
              )
            })}
          </div>
        </div>

        <div className="footer-columns">
          {COLUMNS.map((column) => (
            <nav key={column.title} className="footer-column" aria-label={column.title}>
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link.to + link.label}>
                    <Link to={link.to}>
                      <ArrowRight size={13} aria-hidden="true" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>&copy; 2026 Career Vista. All rights reserved.</span>
          <div className="footer-legal">
            <Link to="/about">Privacy Policy</Link>
            <Link to="/about">Terms of Use</Link>
            <Link to="/contact">Help</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
