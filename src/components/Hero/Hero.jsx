import { Link } from 'react-router-dom'
import { Sparkles, ArrowRight, ClipboardList, CheckCircle2 } from 'lucide-react'
import CareerJourney from './CareerJourney'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">
            <Sparkles size={14} />
            Your Guide to the Future
          </span>

          <h1>
            Discover Your Path.
            <span className="hero-highlight">Build Your Future.</span>
          </h1>

          <p className="hero-lead">
            Explore careers, take interest quizzes, discover educational paths, learn from experts, and find the
            resources you need to make confident career decisions.
          </p>

          <div className="hero-actions">
            <Link to="/career-bank" className="btn btn-primary btn-lg">
              Explore Careers
              <ArrowRight size={17} />
            </Link>
            <Link to="/career-quiz" className="btn btn-secondary btn-lg">
              <ClipboardList size={17} />
              Take Career Quiz
            </Link>
          </div>

          <ul className="hero-points">
            <li>
              <CheckCircle2 size={15} /> Personalised career matches
            </li>
            <li>
              <CheckCircle2 size={15} /> 27 detailed career profiles
            </li>
            <li>
              <CheckCircle2 size={15} /> 100% free for students
            </li>
          </ul>
        </div>

        <div className="hero-visual">
          <CareerJourney />
        </div>
      </div>
    </section>
  )
}
