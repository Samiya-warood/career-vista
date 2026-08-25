import { Check } from 'lucide-react'
import './QuizQuestion.css'

export default function QuizQuestion({ question, selected, onSelect }) {
  return (
    <div className="quiz-question" key={question.id}>
      <span className="badge badge-purple">{question.category}</span>
      <h2 id={`question-${question.id}`}>{question.question}</h2>

      <div className="quiz-options" role="radiogroup" aria-labelledby={`question-${question.id}`}>
        {question.options.map((option, index) => {
          const isSelected = selected === option.id
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`quiz-option ${isSelected ? 'is-selected' : ''}`}
              onClick={() => onSelect(question.id, option.id)}
            >
              <span className="quiz-option-key" aria-hidden="true">
                {isSelected ? <Check size={14} strokeWidth={3} /> : String.fromCharCode(65 + index)}
              </span>
              <span className="quiz-option-text">{option.text}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
