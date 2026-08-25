import { useMemo, useState } from 'react'
import { MessagesSquare, ChevronDown, Code2, Mic, PersonStanding, TriangleAlert, Target, Clock } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import VideoCard from '../../components/VideoCard/VideoCard'
import Modal from '../../components/Modal/Modal'
import videos from '../../data/videos.json'
import guidance from '../../data/guidance.json'
import './InterviewPreparation.css'

const LIST_SECTIONS = [
  { id: 'technicalTips', title: 'Technical Questions', icon: Code2, intro: 'How to handle the part of the interview that tests what you can actually do.' },
  { id: 'communication', title: 'Communication', icon: Mic, intro: 'How you say things changes how the answer lands.' },
  { id: 'bodyLanguage', title: 'Body Language', icon: PersonStanding, intro: 'What the interviewer reads before you finish your first sentence.' },
  { id: 'mistakes', title: 'Interview Mistakes', icon: TriangleAlert, intro: 'The avoidable errors that cost candidates offers.' },
  { id: 'practiceTips', title: 'Practice Tips', icon: Target, intro: 'What to actually do in the week before the interview.' },
]

export default function InterviewPreparation() {
  const [openQuestion, setOpenQuestion] = useState('q0')
  const [player, setPlayer] = useState(null)
  const interview = guidance.interview

  const interviewVideos = useMemo(() => videos.filter((video) => video.category === 'Interview Preparation'), [])

  return (
    <div className="interview-prep page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'Guidance' }, { label: 'Interview Preparation' }]} />

        <header className="page-head">
          <span className="eyebrow">
            <MessagesSquare size={14} />
            Interview toolkit
          </span>
          <h1>Interview Preparation</h1>
          <p>{interview.intro}</p>
        </header>

        <section className="interview-section">
          <h2>HR Questions</h2>
          <p className="interview-lead">
            Ten questions that come up in almost every interview, with the thinking behind a strong answer. Adapt them
            to your own experience rather than memorising them word for word.
          </p>

          <div className="interview-accordion">
            {interview.hrQuestions.map((item, index) => {
              const id = `q${index}`
              const isOpen = openQuestion === id
              return (
                <div key={id} className={`interview-qa ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="interview-qa-trigger"
                    onClick={() => setOpenQuestion(isOpen ? null : id)}
                    aria-expanded={isOpen}
                  >
                    <span className="interview-qa-number">{index + 1}</span>
                    <span className="interview-qa-question">{item.q}</span>
                    <ChevronDown size={17} />
                  </button>
                  {isOpen && (
                    <div className="interview-qa-answer">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>

        <section className="interview-section">
          <div className="interview-grid">
            {LIST_SECTIONS.map((section) => {
              const Icon = section.icon
              const items = interview[section.id] || []
              return (
                <article key={section.id} className={`interview-card card card-hover ${section.id === 'mistakes' ? 'is-warning' : ''}`}>
                  <span className="interview-card-icon">
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <h3>{section.title}</h3>
                  <p>{section.intro}</p>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </section>

        <section className="interview-section">
          <h2>Mock Interview & Video Practice</h2>
          <p className="interview-lead">
            Watch a full mock interview and the four videos that cover introductions, common mistakes and body
            language.
          </p>
          <div className="grid grid-auto">
            {interviewVideos.map((video) => (
              <VideoCard key={video.id} video={video} onPlay={setPlayer} />
            ))}
          </div>
        </section>
      </div>

      <Modal open={Boolean(player)} onClose={() => setPlayer(null)} size="xl" bare>
        {player && (
          <>
            <div className="video-player">
              <iframe src={`${player.videoUrl}?rel=0`} title={player.title} allowFullScreen />
            </div>
            <div className="video-player-meta">
              <h3>{player.title}</h3>
              <p>{player.description}</p>
              <div className="video-player-tags">
                <span>{player.category}</span>
                <span>
                  <Clock size={11} /> {player.duration}
                </span>
              </div>
            </div>
          </>
        )}
      </Modal>
    </div>
  )
}
