import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Home, Briefcase, ClipboardList, Bookmark, MoreHorizontal, X } from 'lucide-react'
import { useBookmarkContext } from '../../context/BookmarkContext'
import './BottomNavigation.css'

const TABS = [
  { label: 'Home', to: '/', icon: Home, end: true },
  { label: 'Careers', to: '/career-bank', icon: Briefcase },
  { label: 'Quiz', to: '/career-quiz', icon: ClipboardList },
  { label: 'Saved', to: '/bookmarks', icon: Bookmark },
]

const MORE_LINKS = [
  { label: 'Resource Library', to: '/resources' },
  { label: 'Videos', to: '/videos' },
  { label: 'Podcasts', to: '/podcasts' },
  { label: 'Success Stories', to: '/success-stories' },
  { label: 'Stream Selector', to: '/stream-selector' },
  { label: 'CV Guidance', to: '/cv-guidance' },
  { label: 'Interview Preparation', to: '/interview-preparation' },
  { label: 'Admission & Coaching', to: '/admission-coaching' },
  { label: 'My Profile', to: '/profile' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Feedback', to: '/feedback' },
]

export default function BottomNavigation() {
  const [moreOpen, setMoreOpen] = useState(false)
  const { total } = useBookmarkContext()
  const location = useLocation()

  useEffect(() => {
    setMoreOpen(false)
  }, [location.pathname])

  return (
    <>
      {moreOpen && <div className="bottomnav-scrim" onClick={() => setMoreOpen(false)} />}

      <div className={`bottomnav-sheet ${moreOpen ? 'is-open' : ''}`} aria-hidden={!moreOpen}>
        <div className="bottomnav-sheet-head">
          <strong>More on Career Vista</strong>
          <button type="button" onClick={() => setMoreOpen(false)} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>
        <div className="bottomnav-sheet-links">
          {MORE_LINKS.map((link) => (
            <Link key={link.to} to={link.to}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <nav className="bottomnav" aria-label="Mobile quick navigation">
        {TABS.map((tab) => {
          const Icon = tab.icon
          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) => `bottomnav-item ${isActive ? 'is-active' : ''}`}
            >
              <span className="bottomnav-icon">
                <Icon size={19} />
                {tab.label === 'Saved' && total > 0 && <span className="bottomnav-badge">{total > 9 ? '9+' : total}</span>}
              </span>
              <span className="bottomnav-label">{tab.label}</span>
            </NavLink>
          )
        })}
        <button
          type="button"
          className={`bottomnav-item ${moreOpen ? 'is-active' : ''}`}
          onClick={() => setMoreOpen((open) => !open)}
          aria-expanded={moreOpen}
        >
          <span className="bottomnav-icon">
            <MoreHorizontal size={19} />
          </span>
          <span className="bottomnav-label">More</span>
        </button>
      </nav>
    </>
  )
}
