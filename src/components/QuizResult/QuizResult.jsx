import { Link } from 'react-router-dom'
import { Compass, ArrowRight } from 'lucide-react'
import './QuizResult.css'

export default function QuizResult({ result, compact = false, showActions = true }) {
  if (!result) return null

  const topMatches = result.matches || []

  return (
    <div className={`quiz-result ${compact ? 'is-compact' : ''}`}>
      <div className="quiz-result-direction card">
        <span className="quiz-result-icon">
          <Compass size={22} strokeWidth={1.9} />
        </span>
        <div>
          <span className="quiz-result-label">Recommended Direction</span>
          <h3>{result.direction}</h3>
          {result.summary && <p>{result.summary}</p>}
        </div>
      </div>

      {!compact && result.traits && (
        <div className="quiz-result-traits card">
          <h4>Your interest profile</h4>
          <ul>
            {result.traits.slice(0, 5).map((trait) => (
              <li key={trait.id}>
                <span className="trait-label">{trait.label}</span>
                <span className="trait-track">
                  <span className="trait-bar" style={{ width: `${Math.max(6, trait.percent)}%` }} />
                </span>
                <span className="trait-percent">{trait.percent}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="quiz-result-matches card">
        <h4>Top career matches</h4>
        <ol>
          {topMatches.map((match, index) => (
            <li key={match.id}>
              <span className="match-rank">{index + 1}</span>
              <img src={match.image} alt="" loading="lazy" width="64" height="40" />
              <span className="match-text">
                <Link to={`/career/${match.id}`}>{match.title}</Link>
                <span>{match.industry}</span>
              </span>
              <span className="match-score">
                <span className="match-score-track">
                  <span className="match-score-bar" style={{ width: `${match.percent}%` }} />
                </span>
                <strong>{match.percent}%</strong>
              </span>
            </li>
          ))}
        </ol>
      </div>

      {showActions && (
        <div className="quiz-result-actions">
          <Link to="/career-quiz?restart=1" className="btn btn-secondary">
            Retake Quiz
          </Link>
          <Link to="/career-bank" className="btn btn-primary">
            Explore Careers
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  )
}
