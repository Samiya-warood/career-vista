import { Link } from 'react-router-dom'
import { GraduationCap, ArrowRight } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import { getIcon } from '../../utils/iconMap'
import guidance from '../../data/guidance.json'
import './AdmissionCoaching.css'

export default function AdmissionCoaching() {
  const admission = guidance.admission

  return (
    <div className="admission-page page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'Guidance' }, { label: 'Admission & Coaching' }]} />

        <header className="page-head">
          <span className="eyebrow">
            <GraduationCap size={14} />
            Admissions support
          </span>
          <h1>Admission & Coaching</h1>
          <p>
            Entry tests, stream choices, study abroad timelines and the preparation support that is actually worth
            paying for. Start with the area you need most.
          </p>
        </header>

        <section className="admission-cards">
          {admission.cards.map((card) => {
            const Icon = getIcon(card.icon)
            return (
              <article key={card.id} className="admission-card card card-hover">
                <span className="admission-card-icon">
                  <Icon size={21} strokeWidth={1.9} />
                </span>
                <h2>{card.title}</h2>
                <p>{card.description}</p>
                <Link to={card.link} className="admission-card-cta">
                  {card.cta}
                  <ArrowRight size={15} />
                </Link>
              </article>
            )
          })}
        </section>

        <section className="admission-sections">
          {admission.sections.map((section) => {
            const Icon = getIcon(section.icon)
            return (
              <article key={section.id} className="admission-section card">
                <header>
                  <span className="admission-section-icon">
                    <Icon size={19} strokeWidth={1.9} />
                  </span>
                  <div>
                    <h2>{section.title}</h2>
                    <p>{section.intro}</p>
                  </div>
                </header>
                <ul>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            )
          })}
        </section>

        <div className="cta-band admission-cta">
          <h2>Not sure which stream leads where?</h2>
          <p>
            The Stream Selector compares all six study streams against the interests, subjects and degrees behind
            them, and shows which careers each one opens.
          </p>
          <div className="cta-band-actions">
            <Link to="/stream-selector" className="btn btn-primary btn-lg">
              Open Stream Selector
              <ArrowRight size={17} />
            </Link>
            <Link to="/resources" className="btn btn-secondary btn-lg">
              Admission Guides
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
