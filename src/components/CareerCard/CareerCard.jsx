import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap, Wallet, TrendingUp } from 'lucide-react'
import BookmarkButton from '../BookmarkButton/BookmarkButton'
import { formatSalaryRange } from '../../utils/formatCurrency'
import './CareerCard.css'

const DEMAND_TONE = {
  'Very High': 'badge-green',
  High: 'badge-blue',
  Medium: 'badge-amber',
  Low: 'badge-grey',
}

export default function CareerCard({ career, compact = false }) {
  const skills = (career.skills || []).slice(0, 3)
  const extraSkills = Math.max(0, (career.skills || []).length - skills.length)

  return (
    <article className={`career-card card card-hover ${compact ? 'is-compact' : ''}`}>
      <Link to={`/career/${career.id}`} className="career-card-media" tabIndex={-1} aria-hidden="true">
        <img src={career.image} alt="" loading="lazy" width="480" height="300" />
        <span className={`badge ${DEMAND_TONE[career.demand] || 'badge-grey'} career-card-demand`}>
          <TrendingUp size={12} />
          {career.demand} demand
        </span>
      </Link>

      <div className="career-card-body">
        <div className="career-card-top">
          <span className="badge badge-purple">{career.industry}</span>
          <BookmarkButton type="careers" id={career.id} title={career.title} size="sm" />
        </div>

        <h3>
          <Link to={`/career/${career.id}`}>{career.title}</Link>
        </h3>
        <p className="career-card-desc">{career.description}</p>

        {!compact && skills.length > 0 && (
          <ul className="career-card-skills" aria-label="Key skills">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
            {extraSkills > 0 && <li className="is-more">+{extraSkills} more</li>}
          </ul>
        )}

        <dl className="career-card-meta">
          <div>
            <dt>
              <GraduationCap size={14} /> Education
            </dt>
            <dd>{career.education}</dd>
          </div>
          <div>
            <dt>
              <Wallet size={14} /> Salary
            </dt>
            <dd>{formatSalaryRange(career.salary)}</dd>
          </div>
        </dl>

        <Link to={`/career/${career.id}`} className="career-card-cta">
          View Details
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  )
}
