import './QuizProgress.css'

export default function QuizProgress({ current, total, answeredCount = 0 }) {
  const percent = Math.round((current / total) * 100)

  return (
    <div className="quiz-progress">
      <div className="quiz-progress-head">
        <span className="quiz-progress-step">
          Question <strong>{current}</strong> of {total}
        </span>
        <span className="quiz-progress-count">{answeredCount} answered</span>
      </div>
      <div
        className="quiz-progress-track"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Quiz progress"
      >
        <span className="quiz-progress-bar" style={{ width: `${percent}%` }} />
      </div>
      <div className="quiz-progress-dots" aria-hidden="true">
        {Array.from({ length: total }, (unused, index) => (
          <span
            key={index}
            className={`quiz-dot ${index < current ? 'is-done' : ''} ${index === current - 1 ? 'is-current' : ''}`}
          />
        ))}
      </div>
    </div>
  )
}
