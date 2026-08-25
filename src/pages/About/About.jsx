import { Link } from 'react-router-dom'
import {
  Compass,
  Search,
  ClipboardCheck,
  TrendingUp,
  Target,
  Eye,
  ArrowRight,
  Sparkles,
  BookOpen,
  Users,
  MessagesSquare,
  ShieldCheck,
} from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import Avatar from '../../components/Avatar/Avatar'
import imageCredits from '../../data/imageCredits.json'
import './About.css'

const WHAT_WE_DO = [
  { icon: Compass, title: 'Discover', text: 'Interest quizzes and stream comparisons that turn a vague idea into a shortlist.' },
  { icon: Search, title: 'Explore', text: 'Twenty-seven detailed career profiles with salary, education and progression.' },
  { icon: ClipboardCheck, title: 'Prepare', text: 'CV structure, interview questions and practice material that reflect real hiring.' },
  { icon: TrendingUp, title: 'Grow', text: 'Skill resources and industry trends so your plan stays valid after you start.' },
]

const STEPS = [
  { title: 'Discover Yourself', text: 'Answer twelve questions about how you think, work and what holds your attention.' },
  { title: 'Explore Careers', text: 'Compare matched careers on salary, entry requirements and daily reality.' },
  { title: 'Build Skills', text: 'Work through guides, videos and checklists tied to the path you picked.' },
  { title: 'Prepare', text: 'Write a CV that survives screening and practise the questions you will be asked.' },
  { title: 'Move Forward', text: 'Apply, review after twelve months, and adjust with evidence rather than guesswork.' },
]

const TEAM = [
  { name: 'Project Lead', role: 'Product & Direction', accent: '#5B38E8', text: 'Sets the roadmap and keeps every feature tied to a real student need.' },
  { name: 'Career Research', role: 'Data & Accuracy', accent: '#4C8DFF', text: 'Verifies salary bands, entry requirements and progression paths.' },
  { name: 'Content', role: 'Guides & Editorial', accent: '#0EA472', text: 'Writes the guidance, checklists and success stories in plain language.' },
  { name: 'UI / UX', role: 'Design & Accessibility', accent: '#7047FF', text: 'Designs the interface so the information stays findable and readable.' },
]

const WHY = [
  { icon: Compass, title: 'Personalized guidance', text: 'Recommendations built from your answers, not a generic list.' },
  { icon: BookOpen, title: 'Career information', text: 'Salary, education, demand and progression for every profile.' },
  { icon: Sparkles, title: 'Learning resources', text: 'Eighteen guides, eBooks and checklists you can download.' },
  { icon: Users, title: 'Expert insights', text: 'Twenty videos and ten podcast sessions from working professionals.' },
  { icon: ClipboardCheck, title: 'Interactive quiz', text: 'Scored in your browser, with transparent trait weighting.' },
  { icon: MessagesSquare, title: 'Interview preparation', text: 'Ten HR questions answered, plus body language and practice tips.' },
]

function AboutIllustration() {
  return (
    <svg className="about-art" viewBox="0 0 520 400" role="img" aria-label="A guided path from school to career">
      <defs>
        <linearGradient id="about-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EEF4FF" />
          <stop offset="1" stopColor="#F1EEFF" />
        </linearGradient>
        <linearGradient id="about-purple" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7047FF" />
          <stop offset="1" stopColor="#5B38E8" />
        </linearGradient>
        <linearGradient id="about-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F7F9FE" />
        </linearGradient>
      </defs>

      <rect width="520" height="400" rx="30" fill="url(#about-bg)" />
      <circle cx="86" cy="72" r="48" fill="#DCE7FF" opacity="0.75" />
      <circle cx="446" cy="330" r="58" fill="#E7DFFF" opacity="0.8" />

      <path
        d="M62 320c66 4 78-52 142-58s84 42 140 24 62-84 116-92"
        fill="none"
        stroke="#C9D5EE"
        strokeWidth="3"
        strokeDasharray="10 10"
        strokeLinecap="round"
      />

      <g transform="translate(48 96)">
        <rect width="176" height="118" rx="18" fill="url(#about-card)" stroke="#E4E8F0" />
        <rect x="18" y="20" width="54" height="9" rx="4.5" fill="#D8DEEC" />
        <rect x="18" y="40" width="112" height="12" rx="6" fill="#0B1736" opacity="0.8" />
        <rect x="18" y="64" width="140" height="7" rx="3.5" fill="#E4E8F0" />
        <rect x="18" y="78" width="106" height="7" rx="3.5" fill="#E4E8F0" />
        <rect x="18" y="96" width="70" height="18" rx="9" fill="url(#about-purple)" />
      </g>

      <g transform="translate(280 58)">
        <rect width="190" height="140" rx="20" fill="url(#about-card)" stroke="#E4E8F0" />
        <circle cx="52" cy="52" r="26" fill="url(#about-purple)" />
        <path d="M52 86c-20 0-35 13-38 30h76c-3-17-18-30-38-30z" fill="url(#about-purple)" opacity="0.82" />
        <rect x="98" y="38" width="72" height="9" rx="4.5" fill="#D8DEEC" />
        <rect x="98" y="56" width="56" height="9" rx="4.5" fill="#EDF1F8" />
        <rect x="98" y="82" width="72" height="9" rx="4.5" fill="#EDF1F8" />
        <rect x="98" y="100" width="46" height="9" rx="4.5" fill="#EDF1F8" />
      </g>

      <g transform="translate(178 232)">
        <rect width="164" height="104" rx="18" fill="url(#about-card)" stroke="#E4E8F0" />
        <rect x="20" y="60" width="24" height="26" rx="6" fill="#DCE7FF" />
        <rect x="52" y="46" width="24" height="40" rx="6" fill="#C3D6FF" />
        <rect x="84" y="32" width="24" height="54" rx="6" fill="url(#about-purple)" />
        <rect x="116" y="20" width="24" height="66" rx="6" fill="#0EA472" />
      </g>

      <circle cx="140" cy="298" r="9" fill="#4C8DFF" />
      <circle cx="360" cy="282" r="9" fill="#7047FF" />
      <circle cx="452" cy="204" r="11" fill="#0EA472" />
    </svg>
  )
}

export default function About() {
  return (
    <div className="about-page page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'About' }]} />

        <section className="about-hero">
          <div className="about-hero-copy">
            <span className="eyebrow">
              <Compass size={14} />
              About Career Vista
            </span>
            <h1>Your Future Deserves a Better Starting Point.</h1>
            <p>
              Career Vista brings career exploration, guidance, resources and practical preparation into one modern
              platform, so a decision this important is made with evidence rather than whoever spoke loudest.
            </p>
            <div className="about-hero-actions">
              <Link to="/career-quiz" className="btn btn-primary btn-lg">
                Take the Quiz
                <ArrowRight size={17} />
              </Link>
              <Link to="/career-bank" className="btn btn-secondary btn-lg">
                Explore Careers
              </Link>
            </div>
          </div>
          <div className="about-hero-visual">
            <AboutIllustration />
          </div>
        </section>

        <section className="about-pillars">
          <article className="about-pillar card">
            <span className="about-pillar-icon">
              <Target size={21} strokeWidth={1.9} />
            </span>
            <h2>Our Mission</h2>
            <p>
              Help students, graduates and professionals make more informed career decisions through accessible,
              structured and interactive guidance.
            </p>
          </article>

          <article className="about-pillar card">
            <span className="about-pillar-icon is-blue">
              <Eye size={21} strokeWidth={1.9} />
            </span>
            <h2>Our Vision</h2>
            <p>
              Create a world where people can discover meaningful career paths with clarity and confidence, whatever
              their background or starting point.
            </p>
          </article>
        </section>

        <section className="about-section">
          <header className="about-section-head">
            <h2>What We Do</h2>
            <p>Four things, done properly, instead of twenty done halfway.</p>
          </header>
          <div className="grid grid-4">
            {WHAT_WE_DO.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.title} className="about-do card card-hover">
                  <span className="about-do-icon">
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="about-section">
          <header className="about-section-head">
            <h2>How Career Vista Works</h2>
            <p>Five steps from unsure to a plan you can actually act on.</p>
          </header>
          <ol className="about-steps">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <span className="about-step-number">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-section">
          <header className="about-section-head">
            <h2>The Team</h2>
            <p>A small group covering product, research, content and design.</p>
          </header>
          <div className="grid grid-4">
            {TEAM.map((member) => (
              <article key={member.name} className="about-member card card-hover">
                <Avatar name={member.name} size={56} accent={member.accent} rounded={false} />
                <h3>{member.name}</h3>
                <span className="about-member-role">{member.role}</span>
                <p>{member.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section about-why">
          <header className="about-section-head">
            <h2>Why Career Vista?</h2>
            <p>Everything below is already built and working in this version.</p>
          </header>
          <div className="grid grid-3">
            {WHY.map((item) => {
              const Icon = item.icon
              return (
                <article key={item.title} className="about-why-item">
                  <span>
                    <Icon size={18} strokeWidth={1.9} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="about-privacy info-panel">
          <ShieldCheck size={18} />
          <p>
            <strong>Privacy and data.</strong> Career Vista is a frontend-only build. Bookmarks, notes, quiz results
            and your profile are stored in this browser using localStorage and are never transmitted to a server. No
            passwords are stored. Clearing your browser data will remove everything saved here.
          </p>
        </section>

        <section className="about-credits">
          <h3>Image credits</h3>
          <p>
            Career photographs come from <a href="https://openverse.org" target="_blank" rel="noreferrer noopener">Openverse</a>.
            Most are CC0 or Public Domain. The following are used under a Creative Commons Attribution licence:
          </p>
          <ul>
            {imageCredits.images
              .filter((item) => item.license === 'BY')
              .map((item) => (
                <li key={item.id}>
                  <a href={item.source} target="_blank" rel="noreferrer noopener">
                    {item.title || item.id}
                  </a>{' '}
                  by {item.creator} &middot; CC BY {item.version}
                </li>
              ))}
          </ul>
        </section>

        <div className="cta-band about-cta">
          <h2>Ready to discover your next step?</h2>
          <p>Start with the careers, or start with yourself. Both routes lead to the same place.</p>
          <div className="cta-band-actions">
            <Link to="/career-bank" className="btn btn-primary btn-lg">
              Explore Careers
              <ArrowRight size={17} />
            </Link>
            <Link to="/career-quiz" className="btn btn-secondary btn-lg">
              Take the Quiz
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
