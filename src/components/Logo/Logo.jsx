import { Link } from 'react-router-dom'
import './Logo.css'

export function LogoMark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <svg viewBox="0 0 128 118" preserveAspectRatio="xMidYMid meet" focusable="false">
        <circle cx="64" cy="52" r="17" fill="var(--lm-navy)" />
        <path d="M34 100c0-17 13-30 30-30s30 13 30 30z" fill="var(--lm-navy)" />
        <path d="M64 70c17 0 30 13 30 30H64z" fill="var(--lm-blue)" />
        <path d="M57 70h13l-6 20-9-13z" fill="var(--lm-paper)" />

        <path d="M64 8 122 30 64 52 6 30z" fill="var(--lm-navy)" />
        <path d="M64 16 26 30l38 14 38-14z" fill="none" stroke="var(--lm-paper)" strokeWidth="3" strokeLinejoin="round" />
        <path d="M110 26l14-5M110 31l16-6M110 36l14-5" stroke="var(--lm-blue)" strokeWidth="3" strokeLinecap="round" />
        <path d="M20 32v20" stroke="var(--lm-navy)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="20" cy="56" r="5" fill="var(--lm-navy)" />

        <path d="M64 94 4 82v20l60 12z" fill="var(--lm-navy)" />
        <path d="M64 94l60-12v20l-60 12z" fill="var(--lm-navy)" />
        <path d="M64 97 12 87v13l52 10z" fill="var(--lm-paper)" />
        <path d="M64 97l52-10v13l-52 10z" fill="var(--lm-paper)" />
        <path d="M20 91l30 6M20 96l30 6" stroke="var(--lm-navy)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M108 91l-30 6M108 96l-30 6" stroke="var(--lm-navy)" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M4 102l60 12v4L4 106z" fill="var(--lm-blue)" />
        <path d="M124 102l-60 12v4l60-12z" fill="var(--lm-blue)" />
      </svg>
    </span>
  )
}

export default function Logo({
  to = '/',
  variant = 'dark',
  size = 'md',
  withText = true,
  withTagline = false,
  asLink = true,
  layout = 'inline',
}) {
  const content = (
    <>
      <LogoMark />
      {withText && (
        <span className="logo-text">
          <span className="logo-name">
            Career<span className="logo-name-accent">Vista</span>
          </span>
          {withTagline && <span className="logo-tagline">Your Guide to the Right Career</span>}
        </span>
      )}
    </>
  )

  const className = `logo logo-${variant} logo-size-${size} logo-${layout}`

  if (!asLink) {
    return (
      <span className={className} aria-label="Career Vista">
        {content}
      </span>
    )
  }

  return (
    <Link to={to} className={className} aria-label="Career Vista home">
      {content}
    </Link>
  )
}
