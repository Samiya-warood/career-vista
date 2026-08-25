import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import './SectionHeader.css'

export default function SectionHeader({ eyebrow, title, subtitle, actionLabel, actionTo, align = 'left' }) {
  return (
    <div className={`section-header section-header-${align}`}>
      <div className="section-header-text">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="section-header-action">
          {actionLabel}
          <ArrowRight size={16} />
        </Link>
      )}
    </div>
  )
}
