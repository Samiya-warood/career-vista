import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Search, Bookmark, Menu, X, ChevronDown, LogOut, MessageSquareHeart, LayoutDashboard, Sun, Moon } from 'lucide-react'
import Logo from '../Logo/Logo'
import SearchBar from '../SearchBar/SearchBar'
import Avatar from '../Avatar/Avatar'
import { useUser } from '../../context/UserContext'
import { useTheme } from '../../context/ThemeContext'
import { useBookmarkContext } from '../../context/BookmarkContext'
import { useToast } from '../Toast/Toast'
import './Navbar.css'

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Career Bank', to: '/career-bank' },
  { label: 'Career Quiz', to: '/career-quiz' },
]

const GUIDANCE_LINKS = [
  { label: 'Stream Selector', to: '/stream-selector', description: 'Compare study streams' },
  { label: 'CV Guidance', to: '/cv-guidance', description: 'Build a strong resume' },
  { label: 'Interview Preparation', to: '/interview-preparation', description: 'Questions and practice' },
  { label: 'Admission & Coaching', to: '/admission-coaching', description: 'Entry tests and abroad' },
]

const RESOURCE_LINKS = [
  { label: 'Resource Library', to: '/resources', description: 'Guides, eBooks, checklists' },
  { label: 'Videos', to: '/videos', description: '20 career guidance videos' },
  { label: 'Podcasts', to: '/podcasts', description: 'Audio career sessions' },
]

const TAIL_LINKS = [
  { label: 'Success Stories', to: '/success-stories' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const MOBILE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Career Bank', to: '/career-bank' },
  { label: 'Career Quiz', to: '/career-quiz' },
  { label: 'Stream Selector', to: '/stream-selector' },
  { label: 'CV Guidance', to: '/cv-guidance' },
  { label: 'Interview Preparation', to: '/interview-preparation' },
  { label: 'Admission & Coaching', to: '/admission-coaching' },
  { label: 'Resources', to: '/resources' },
  { label: 'Videos', to: '/videos' },
  { label: 'Podcasts', to: '/podcasts' },
  { label: 'Success Stories', to: '/success-stories' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Feedback', to: '/feedback' },
  { label: 'Bookmarks', to: '/bookmarks' },
]

function Dropdown({ label, links, isOpen, onToggle, onClose }) {
  const ref = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    if (!isOpen) return undefined
    function onClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) onClose()
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [isOpen, onClose])

  const active = links.some((link) => pathname === link.to)

  return (
    <div className="nav-dropdown" ref={ref}>
      <button
        type="button"
        className={`nav-link nav-dropdown-trigger ${isOpen ? 'is-open' : ''} ${active ? 'is-active' : ''}`}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {label}
        <ChevronDown size={14} />
      </button>
      {isOpen && (
        <div className="nav-dropdown-menu">
          {links.map((link) => (
            <Link key={link.to} to={link.to} onClick={onClose}>
              <span className="nav-dropdown-label">{link.label}</span>
              <span className="nav-dropdown-desc">{link.description}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const [profileOpen, setProfileOpen] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()
  const { username, session, logout, userType } = useUser()
  const { total } = useBookmarkContext()
  const { isDark, toggle: toggleTheme } = useTheme()
  const { notify } = useToast()
  const profileRef = useRef(null)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setDrawerOpen(false)
    setOpenMenu(null)
    setProfileOpen(false)
    setSearchOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawerOpen])

  useEffect(() => {
    if (!profileOpen) return undefined
    function onClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [profileOpen])

  function handleLogout() {
    logout()
    setProfileOpen(false)
    setDrawerOpen(false)
    notify('Signed out', { tone: 'info', description: 'Your bookmarks stay saved on this device.' })
    navigate('/login', { replace: true })
  }

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="navbar-inner container">
          <Logo variant="light" size="lg" />

          <nav className="navbar-links" aria-label="Primary">
            {PRIMARY_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}

            <Dropdown
              label="Guidance"
              links={GUIDANCE_LINKS}
              isOpen={openMenu === 'guidance'}
              onToggle={() => setOpenMenu(openMenu === 'guidance' ? null : 'guidance')}
              onClose={() => setOpenMenu(null)}
            />
            <Dropdown
              label="Resources"
              links={RESOURCE_LINKS}
              isOpen={openMenu === 'resources'}
              onToggle={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
              onClose={() => setOpenMenu(null)}
            />

            {TAIL_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="navbar-actions">
            <button
              type="button"
              className={`nav-icon-btn ${searchOpen ? 'is-active' : ''}`}
              onClick={() => setSearchOpen((open) => !open)}
              aria-label="Search Career Vista"
              aria-expanded={searchOpen}
            >
              <Search size={18} />
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Link to="/bookmarks" className="nav-icon-btn nav-bookmark" aria-label={`Bookmarks, ${total} saved`}>
              <Bookmark size={18} />
              {total > 0 && <span className="nav-badge">{total > 99 ? '99+' : total}</span>}
            </Link>

            <Link to="/career-quiz" className="btn btn-primary btn-sm nav-cta">
              Take the Quiz
            </Link>

            <div className="nav-profile" ref={profileRef}>
              <button
                type="button"
                className="nav-profile-trigger"
                onClick={() => setProfileOpen((open) => !open)}
                aria-label="Account menu"
                aria-expanded={profileOpen}
              >
                <Avatar name={username || 'Guest'} size={34} accent="#7047FF" />
              </button>

              {profileOpen && (
                <div className="nav-profile-menu">
                  <div className="nav-profile-head">
                    <Avatar name={username} size={38} accent="#7047FF" />
                    <div>
                      <strong>{username}</strong>
                      <span>{session?.email || 'Local profile'}</span>
                    </div>
                  </div>
                  {userType && <span className="badge badge-purple nav-profile-type">{userType}</span>}
                  <Link to="/profile">
                    <LayoutDashboard size={15} /> My Career Vista
                  </Link>
                  <Link to="/bookmarks">
                    <Bookmark size={15} /> My Bookmarks
                  </Link>
                  <Link to="/feedback">
                    <MessageSquareHeart size={15} /> Send Feedback
                  </Link>
                  <button type="button" onClick={handleLogout}>
                    <LogOut size={15} /> Sign out
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              className="nav-icon-btn nav-burger"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="navbar-search">
            <div className="container">
              <SearchBar variant="nav" autoFocus onNavigate={() => setSearchOpen(false)} />
            </div>
          </div>
        )}
      </header>

      <div className={`nav-drawer-overlay ${drawerOpen ? 'is-open' : ''}`} onClick={() => setDrawerOpen(false)} />

      <aside className={`nav-drawer ${drawerOpen ? 'is-open' : ''}`} aria-hidden={!drawerOpen}>
        <div className="nav-drawer-head">
          <Logo variant="light" size="sm" />
          <button type="button" className="nav-icon-btn" onClick={() => setDrawerOpen(false)} aria-label="Close navigation menu">
            <X size={20} />
          </button>
        </div>

        <div className="nav-drawer-search">
          <SearchBar variant="nav" onNavigate={() => setDrawerOpen(false)} placeholder="Search careers..." />
        </div>

        <nav className="nav-drawer-links" aria-label="Mobile">
          {MOBILE_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => (isActive ? 'is-active' : '')}
              onClick={() => setDrawerOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-drawer-foot">
          <Link to="/profile" className="btn btn-secondary btn-block" onClick={() => setDrawerOpen(false)}>
            My Career Vista
          </Link>
          <button type="button" className="btn btn-primary btn-block" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </aside>
    </>
  )
}
