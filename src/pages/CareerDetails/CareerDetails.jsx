import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Wallet,
  TrendingUp,
  GraduationCap,
  Clock3,
  Building2,
  Share2,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import BookmarkButton from '../../components/BookmarkButton/BookmarkButton'
import CareerCard from '../../components/CareerCard/CareerCard'
import NotFound from '../NotFound/NotFound'
import { useTrackView } from '../../hooks/useRecentlyViewed'
import { useToast } from '../../components/Toast/Toast'
import { shareContent } from '../../utils/shareContent'
import { formatSalaryFull } from '../../utils/formatCurrency'
import careers from '../../data/careers.json'
import './CareerDetails.css'

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'roles', label: 'Job Roles' },
  { id: 'path', label: 'Career Path' },
  { id: 'related', label: 'Related Careers' },
]

const DEMAND_TONE = {
  'Very High': 'badge-green',
  High: 'badge-blue',
  Medium: 'badge-amber',
}

export default function CareerDetails() {
  const { id } = useParams()
  const [tab, setTab] = useState('overview')
  const { notify } = useToast()

  const career = useMemo(() => careers.find((entry) => entry.id === id), [id])

  useTrackView(
    career
      ? {
          id: career.id,
          type: 'career',
          title: career.title,
          subtitle: career.industry,
          image: career.image,
          path: `/career/${career.id}`,
        }
      : null
  )

  const related = useMemo(() => {
    if (!career) return []
    return (career.relatedCareers || []).map((relatedId) => careers.find((entry) => entry.id === relatedId)).filter(Boolean)
  }, [career])

  if (!career) return <NotFound />

  async function onShare() {
    const result = await shareContent({
      title: `${career.title} | Career Vista`,
      text: career.description,
    })
    if (result.ok && result.method === 'clipboard') {
      notify('Link copied', { tone: 'success', description: 'Paste it anywhere to share this career.' })
    } else if (!result.ok && result.method === 'failed') {
      notify('Could not copy the link', { tone: 'error', description: 'Copy the address bar instead.' })
    }
  }

  const facts = [
    { icon: Wallet, label: 'Salary range', value: formatSalaryFull(career.salary) },
    { icon: TrendingUp, label: 'Market demand', value: career.demand },
    { icon: GraduationCap, label: 'Minimum education', value: career.education },
    { icon: Clock3, label: 'Experience', value: career.experience },
    { icon: Building2, label: 'Work environment', value: career.workEnvironment },
  ]

  return (
    <div className="career-details page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'Career Bank', to: '/career-bank' }, { label: career.title }]} />

        <header className="career-details-hero card">
          <div className="career-details-media">
            <img src={career.image} alt={career.title} width="480" height="300" />
          </div>

          <div className="career-details-intro">
            <div className="career-details-badges">
              <span className="badge badge-purple">{career.industry}</span>
              <span className={`badge ${DEMAND_TONE[career.demand] || 'badge-grey'}`}>
                <TrendingUp size={12} />
                {career.demand} demand
              </span>
            </div>

            <h1>{career.title}</h1>
            <p>{career.description}</p>

            <div className="career-details-actions">
              <BookmarkButton type="careers" id={career.id} title={career.title} variant="button" />
              <button type="button" className="btn btn-secondary" onClick={onShare}>
                <Share2 size={16} />
                Share
              </button>
              <Link to="/career-quiz" className="btn btn-primary">
                <Sparkles size={16} />
                Is this right for me?
              </Link>
            </div>
          </div>
        </header>

        <div className="career-details-facts">
          {facts.map((fact) => {
            const Icon = fact.icon
            return (
              <div key={fact.label} className="career-fact">
                <span className="career-fact-icon">
                  <Icon size={17} />
                </span>
                <div>
                  <small>{fact.label}</small>
                  <strong>{fact.value}</strong>
                </div>
              </div>
            )
          })}
        </div>

        <div className="tab-bar career-details-tabs" role="tablist" aria-label="Career information">
          {TABS.map((entry) => (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={tab === entry.id}
              className={tab === entry.id ? 'is-active' : ''}
              onClick={() => setTab(entry.id)}
            >
              {entry.label}
            </button>
          ))}
        </div>

        <div className="career-details-panel card" role="tabpanel">
          {tab === 'overview' && (
            <div className="prose career-details-overview">
              <h3>What the job involves</h3>
              <p>{career.overview}</p>
              <h3>Job outlook</h3>
              <p>{career.jobOutlook}</p>
            </div>
          )}

          {tab === 'skills' && (
            <div className="career-details-skills">
              <h3>Skills you will need</h3>
              <p className="career-details-lead">
                These are the skills employers list most often for {career.title.toLowerCase()} positions. You do not
                need all of them on day one, but each is worth building deliberately.
              </p>
              <ul>
                {career.skills.map((skill) => (
                  <li key={skill}>
                    <CheckCircle2 size={16} />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === 'education' && (
            <div className="career-details-education">
              <h3>Education path</h3>
              <p className="career-details-lead">{career.educationDetail}</p>
              <ol className="career-timeline">
                {career.educationPath.map((step, index) => (
                  <li key={step}>
                    <span className="career-timeline-marker">{index + 1}</span>
                    <span className="career-timeline-text">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {tab === 'roles' && (
            <div className="career-details-roles">
              <h3>Job roles under this career</h3>
              <p className="career-details-lead">
                The same qualification opens several different day-to-day roles. These are the most common ones.
              </p>
              <div className="career-role-grid">
                {career.jobRoles.map((role) => (
                  <div key={role} className="career-role">
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'path' && (
            <div className="career-details-path">
              <h3>Typical career progression</h3>
              <p className="career-details-lead">
                Progression is rarely this tidy in practice, but this is the shape most people follow over ten to
                fifteen years.
              </p>
              <ol className="career-timeline">
                {career.careerPath.map((step, index) => (
                  <li key={step}>
                    <span className="career-timeline-marker">{index + 1}</span>
                    <span className="career-timeline-text">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {tab === 'related' && (
            <div className="career-details-related">
              <h3>Related careers worth comparing</h3>
              {related.length === 0 ? (
                <p className="career-details-lead">No closely related careers are listed for this profile yet.</p>
              ) : (
                <div className="grid grid-3">
                  {related.map((entry) => (
                    <CareerCard key={entry.id} career={entry} compact />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="career-details-next">
          <div>
            <h2>Not sure this is the one?</h2>
            <p>Take the interest quiz to see which of the {careers.length} careers actually match how you think and work.</p>
          </div>
          <div className="career-details-next-actions">
            <Link to="/career-quiz" className="btn btn-primary">
              Take Career Quiz
              <ArrowRight size={16} />
            </Link>
            <Link to="/career-bank" className="btn btn-secondary">
              Back to Career Bank
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
