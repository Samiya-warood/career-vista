import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ClipboardList, RotateCcw, Info } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import QuizProgress from '../../components/QuizProgress/QuizProgress'
import QuizQuestion from '../../components/QuizQuestion/QuizQuestion'
import { useUser } from '../../context/UserContext'
import { useToast } from '../../components/Toast/Toast'
import { buildResult, quizQuestions } from '../../utils/quizCalculator'
import './CareerQuiz.css'

export default function CareerQuiz() {
  const [answers, setAnswers] = useState({})
  const [index, setIndex] = useState(0)
  const [searchParams, setSearchParams] = useSearchParams()
  const { addQuizResult, latestQuizResult } = useUser()
  const { notify } = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    if (searchParams.get('restart') === '1') {
      setAnswers({})
      setIndex(0)
      setSearchParams({}, { replace: true })
    }
  }, [searchParams, setSearchParams])

  const question = quizQuestions[index]
  const total = quizQuestions.length
  const answeredCount = Object.keys(answers).length
  const selected = answers[question.id]
  const isLast = index === total - 1

  function selectAnswer(questionId, optionId) {
    setAnswers((current) => ({ ...current, [questionId]: optionId }))
  }

  function goNext() {
    if (!selected) return
    if (isLast) {
      const result = buildResult(answers)
      addQuizResult(result)
      notify('Quiz complete', { tone: 'success', description: 'Your career matches are ready.' })
      navigate('/quiz-result')
      return
    }
    setIndex((current) => current + 1)
  }

  function goBack() {
    if (index === 0) return
    setIndex((current) => current - 1)
  }

  function restart() {
    setAnswers({})
    setIndex(0)
    notify('Quiz reset', { tone: 'info', description: 'Starting again from question one.' })
  }

  return (
    <div className="career-quiz page-shell">
      <div className="container container-narrow">
        <Breadcrumb items={[{ label: 'Career Quiz' }]} />

        <header className="page-head career-quiz-head">
          <span className="eyebrow">
            <ClipboardList size={14} />
            {total} questions &middot; about 5 minutes
          </span>
          <h1>Career Interest Quiz</h1>
          <p>
            Discover careers that match your interests and strengths. There are no right answers, so choose the option
            that genuinely sounds most like you rather than the one that sounds most impressive.
          </p>
        </header>

        {latestQuizResult && answeredCount === 0 && (
          <div className="info-panel career-quiz-previous">
            <Info size={17} />
            <p>
              <strong>You have taken this quiz before.</strong> Your last result recommended{' '}
              {latestQuizResult.direction}.{' '}
              <Link to="/quiz-result">View your previous result</Link> or start again below.
            </p>
          </div>
        )}

        <div className="career-quiz-card card">
          <QuizProgress current={index + 1} total={total} answeredCount={answeredCount} />

          <div className="career-quiz-question">
            <QuizQuestion question={question} selected={selected} onSelect={selectAnswer} />
          </div>

          <div className="career-quiz-nav">
            <button type="button" className="btn btn-ghost" onClick={goBack} disabled={index === 0}>
              <ArrowLeft size={16} />
              Back
            </button>

            <button type="button" className="career-quiz-restart" onClick={restart} disabled={answeredCount === 0}>
              <RotateCcw size={14} />
              Start over
            </button>

            <button type="button" className="btn btn-primary" onClick={goNext} disabled={!selected}>
              {isLast ? 'See My Results' : 'Next'}
              <ArrowRight size={16} />
            </button>
          </div>

          {!selected && <p className="career-quiz-hint">Choose an option to continue.</p>}
        </div>

        <p className="career-quiz-note">
          Your answers are calculated in your browser and stored only on this device. Nothing is sent to a server.
        </p>
      </div>
    </div>
  )
}
