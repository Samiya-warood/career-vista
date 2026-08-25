import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Compass, Check, Info, ArrowRight } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import CareerCard from '../../components/CareerCard/CareerCard'
import { getIcon } from '../../utils/iconMap'
import guidance from '../../data/guidance.json'
import careers from '../../data/careers.json'
import './StreamSelector.css'

const DIFFICULTY_TONE = {
  High: 'badge-amber',
  Moderate: 'badge-blue',
  Low: 'badge-green',
}

export default function StreamSelector() {
  const [activeId, setActiveId] = useState(guidance.streams[0].id)

  const stream = useMemo(
    () => guidance.streams.find((entry) => entry.id === activeId) || guidance.streams[0],
    [activeId]
  )

  const streamCareers = useMemo(
    () => stream.careers.map((id) => careers.find((career) => career.id === id)).filter(Boolean),
    [stream]
  )

  return (
    <div className="stream-selector page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'Guidance' }, { label: 'Stream Selector' }]} />

        <header className="page-head">
          <span className="eyebrow">
            <Compass size={14} />
            Education guidance
          </span>
          <h1>Stream Selector</h1>
          <p>
            The stream you choose after matriculation decides which degrees are easy to reach later. Compare all six
            side by side before you commit two years to one of them.
          </p>
        </header>

        <div className="stream-tabs" role="tablist" aria-label="Study streams">
          {guidance.streams.map((entry) => {
            const Icon = getIcon(entry.icon)
            const isActive = entry.id === activeId
            return (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`stream-tab ${isActive ? 'is-active' : ''}`}
                style={{ '--accent': entry.accent }}
                onClick={() => setActiveId(entry.id)}
              >
                <span className="stream-tab-icon">
                  <Icon size={19} strokeWidth={1.9} />
                </span>
                <span className="stream-tab-name">{entry.name}</span>
              </button>
            )
          })}
        </div>

        <section className="stream-panel card" style={{ '--accent': stream.accent }}>
          <header className="stream-panel-head">
            <div>
              <h2>{stream.name}</h2>
              <p>{stream.tagline}</p>
            </div>
            <span className={`badge ${DIFFICULTY_TONE[stream.difficulty] || 'badge-grey'}`}>
              {stream.difficulty} difficulty
            </span>
          </header>

          <div className="stream-grid">
            <div className="stream-block">
              <h3>Suitable if you enjoy</h3>
              <ul className="stream-check-list">
                {stream.interests.map((item) => (
                  <li key={item}>
                    <Check size={15} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="stream-block">
              <h3>Core subjects</h3>
              <ul className="stream-chip-list">
                {stream.subjects.map((subject) => (
                  <li key={subject}>{subject}</li>
                ))}
              </ul>

              <h3 className="stream-block-second">Degree options</h3>
              <ul className="stream-chip-list">
                {stream.degrees.map((degree) => (
                  <li key={degree} className="is-degree">
                    {degree}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="stream-notes">
            <div className="info-panel">
              <Info size={17} />
              <p>
                <strong>After matriculation:</strong> {stream.afterMatric}
              </p>
            </div>
            <p className="stream-note-text">{stream.note}</p>
          </div>
        </section>

        <section className="stream-careers">
          <div className="stream-careers-head">
            <h2>Careers this stream leads to</h2>
            <Link to="/career-bank" className="section-header-action">
              Browse all careers
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-auto">
            {streamCareers.map((career) => (
              <CareerCard key={career.id} career={career} />
            ))}
          </div>
        </section>

        <div className="cta-band stream-cta">
          <h2>Still deciding between two streams?</h2>
          <p>
            The interest quiz compares how you actually think and work against every career in the bank, and points
            you at the stream that fits.
          </p>
          <div className="cta-band-actions">
            <Link to="/career-quiz" className="btn btn-primary btn-lg">
              Take the Quiz
              <ArrowRight size={17} />
            </Link>
            <Link to="/admission-coaching" className="btn btn-secondary btn-lg">
              Admission & Coaching
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
