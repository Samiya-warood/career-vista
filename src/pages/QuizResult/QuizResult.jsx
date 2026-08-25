import { Link } from 'react-router-dom'
import { Trophy, ClipboardList, Share2, Compass } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import QuizResultView from '../../components/QuizResult/QuizResult'
import EmptyState from '../../components/EmptyState/EmptyState'
import { useUser } from '../../context/UserContext'
import { useToast } from '../../components/Toast/Toast'
import { shareContent } from '../../utils/shareContent'
import guidance from '../../data/guidance.json'
import './QuizResult.css'

export default function QuizResult() {
  const { latestQuizResult, quizHistory } = useUser()
  const { notify } = useToast()

  const stream = latestQuizResult
    ? guidance.streams.find((entry) => entry.careers.some((id) => latestQuizResult.matches.some((match) => match.id === id)))
    : null

  async function onShare() {
    if (!latestQuizResult) return
    const result = await shareContent({
      title: 'My Career Vista result',
      text: `My recommended direction is ${latestQuizResult.direction}.`,
    })
    if (result.ok && result.method === 'clipboard') {
      notify('Link copied', { tone: 'success', description: 'Share it with a teacher, parent or friend.' })
    }
  }

  return (
    <div className="quiz-result-page page-shell">
      <div className="container container-narrow">
        <Breadcrumb items={[{ label: 'Career Quiz', to: '/career-quiz' }, { label: 'Your Result' }]} />

        {!latestQuizResult ? (
          <EmptyState
            icon={ClipboardList}
            title="You have not taken the quiz yet"
            message="Answer twelve short questions and Career Vista will calculate a recommended direction with matched careers."
            actionLabel="Take the Career Quiz"
            actionTo="/career-quiz"
          />
        ) : (
          <>
            <header className="page-head quiz-result-head">
              <span className="eyebrow">
                <Trophy size={14} />
                Result {quizHistory.length > 1 ? `${quizHistory.length} of your attempts saved` : 'saved to this device'}
              </span>
              <h1>Your Career Matches</h1>
              <p>
                Calculated from your {latestQuizResult.answeredCount} answers. Treat these as a starting shortlist to
                research properly rather than a final verdict.
              </p>
              <button type="button" className="btn btn-secondary btn-sm quiz-result-share" onClick={onShare}>
                <Share2 size={15} />
                Share result
              </button>
            </header>

            <QuizResultView result={latestQuizResult} />

            {stream && (
              <section className="quiz-result-stream card">
                <span className="quiz-result-stream-icon">
                  <Compass size={20} />
                </span>
                <div>
                  <h2>Suggested study stream: {stream.name}</h2>
                  <p>{stream.tagline}</p>
                  <p className="quiz-result-stream-note">
                    <strong>After matriculation:</strong> {stream.afterMatric}
                  </p>
                  <Link to="/stream-selector" className="btn btn-secondary btn-sm">
                    Compare all streams
                  </Link>
                </div>
              </section>
            )}

            {quizHistory.length > 1 && (
              <section className="quiz-result-history card">
                <h2>Previous attempts</h2>
                <ul>
                  {quizHistory.slice(1).map((entry) => (
                    <li key={entry.completedAt}>
                      <span>{new Date(entry.completedAt).toLocaleDateString()}</span>
                      <strong>{entry.direction}</strong>
                      <small>{entry.matches[0]?.title}</small>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  )
}
