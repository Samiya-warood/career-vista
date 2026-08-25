import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  User,
  Bookmark,
  ClipboardList,
  History,
  StickyNote,
  Settings,
  LifeBuoy,
  LogOut,
  Trash2,
  Mail,
  MessageSquareHeart,
} from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import Avatar from '../../components/Avatar/Avatar'
import QuizResultView from '../../components/QuizResult/QuizResult'
import EmptyState from '../../components/EmptyState/EmptyState'
import { useUser } from '../../context/UserContext'
import { useBookmarks } from '../../hooks/useBookmarks'
import { useRecentlyViewed } from '../../hooks/useRecentlyViewed'
import { useToast } from '../../components/Toast/Toast'
import guidance from '../../data/guidance.json'
import './Profile.css'

const SECTIONS = [
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'bookmarks', label: 'My Bookmarks', icon: Bookmark },
  { id: 'quiz', label: 'My Quiz Results', icon: ClipboardList },
  { id: 'recent', label: 'Recently Viewed', icon: History },
  { id: 'notes', label: 'Notes', icon: StickyNote },
  { id: 'preferences', label: 'Preferences', icon: Settings },
  { id: 'help', label: 'Help & Support', icon: LifeBuoy },
]

export default function Profile() {
  const [section, setSection] = useState('profile')
  const {
    username,
    session,
    userType,
    setUserType,
    quizHistory,
    latestQuizResult,
    clearQuizHistory,
    notes,
    removeNote,
    preferences,
    updatePreferences,
    logout,
  } = useUser()
  const { saved, total } = useBookmarks()
  const { items: recentItems, clearAll: clearRecent } = useRecentlyViewed()
  const { notify } = useToast()
  const navigate = useNavigate()

  const displayName = username || 'Guest'
  const typeLabel = useMemo(
    () => guidance.userTypes.find((entry) => entry.id === userType)?.title || 'Not selected',
    [userType]
  )

  const noteEntries = useMemo(() => Object.entries(notes), [notes])

  const stats = [
    { label: 'Saved careers', value: saved.careers.length },
    { label: 'Saved resources', value: saved.resources.length },
    { label: 'Saved videos', value: saved.videos.length },
    { label: 'Quiz attempts', value: quizHistory.length },
  ]

  return (
    <div className="profile-page page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'My Career Vista' }]} />

        <header className="profile-hero card">
          <Avatar name={displayName} size={72} accent="#7047FF" />
          <div className="profile-hero-text">
            <h1>My Career Vista</h1>
            <p>
              Signed in as <strong>{displayName}</strong>
              {session?.email ? ` (${session.email})` : ''}
            </p>
            <div className="profile-hero-meta">
              <span className="badge badge-purple">{typeLabel}</span>
              <span className="badge badge-grey">{total} saved items</span>
            </div>
          </div>
          <div className="profile-hero-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                logout()
                notify('Signed out', { tone: 'info', description: 'Your saved data stays on this device.' })
                navigate('/login', { replace: true })
              }}
            >
              <LogOut size={15} />
              Sign out
            </button>
          </div>
        </header>

        <div className="profile-stats">
          {stats.map((stat) => (
            <div key={stat.label} className="profile-stat">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="profile-layout">
          <nav className="profile-nav" aria-label="Profile sections">
            {SECTIONS.map((entry) => {
              const Icon = entry.icon
              return (
                <button
                  key={entry.id}
                  type="button"
                  className={section === entry.id ? 'is-active' : ''}
                  onClick={() => setSection(entry.id)}
                  aria-current={section === entry.id ? 'true' : undefined}
                >
                  <Icon size={16} />
                  {entry.label}
                </button>
              )
            })}
          </nav>

          <div className="profile-panel card">
            {section === 'profile' && (
              <div className="profile-section">
                <h2>My Profile</h2>
                <p className="profile-lead">
                  Career Vista is frontend-only, so your profile lives in this browser and nothing is transmitted
                  anywhere.
                </p>

                <dl className="profile-details">
                  <div>
                    <dt>Display name</dt>
                    <dd>{displayName}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{session?.email || 'Not provided'}</dd>
                  </div>
                  <div>
                    <dt>Session started</dt>
                    <dd>{session ? new Date(session.signedInAt).toLocaleString() : 'Guest session'}</dd>
                  </div>
                  <div>
                    <dt>Category</dt>
                    <dd>{typeLabel}</dd>
                  </div>
                </dl>

                <h3>Change your category</h3>
                <div className="profile-types">
                  {guidance.userTypes.map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      className={`profile-type ${userType === type.id ? 'is-active' : ''}`}
                      onClick={() => {
                        setUserType(type.id)
                        notify(`Guidance set for ${type.title}`, { tone: 'success' })
                      }}
                    >
                      <strong>{type.title}</strong>
                      <span>{type.subtitle}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {section === 'bookmarks' && (
              <div className="profile-section">
                <h2>My Bookmarks</h2>
                <p className="profile-lead">A summary of everything you have saved across Career Vista.</p>
                {total === 0 ? (
                  <EmptyState
                    icon={Bookmark}
                    title="Nothing saved yet"
                    message="Use the bookmark button on any career, resource or video to keep it here."
                    actionLabel="Browse careers"
                    actionTo="/career-bank"
                  />
                ) : (
                  <>
                    <ul className="profile-bookmark-groups">
                      {Object.entries(saved).map(([key, list]) => (
                        <li key={key}>
                          <span className="profile-bookmark-count">{list.length}</span>
                          <span className="profile-bookmark-label">{key}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/bookmarks" className="btn btn-primary">
                      Open full bookmarks
                    </Link>
                  </>
                )}
              </div>
            )}

            {section === 'quiz' && (
              <div className="profile-section">
                <h2>My Quiz Results</h2>
                {!latestQuizResult ? (
                  <EmptyState
                    icon={ClipboardList}
                    title="No quiz results yet"
                    message="Take the twelve-question interest quiz to get a recommended direction and matched careers."
                    actionLabel="Take the quiz"
                    actionTo="/career-quiz"
                  />
                ) : (
                  <>
                    <p className="profile-lead">
                      Last taken {new Date(latestQuizResult.completedAt).toLocaleString()}.
                    </p>
                    <QuizResultView result={latestQuizResult} compact showActions={false} />
                    <div className="profile-quiz-actions">
                      <Link to="/quiz-result" className="btn btn-primary btn-sm">
                        Open full result
                      </Link>
                      <Link to="/career-quiz?restart=1" className="btn btn-secondary btn-sm">
                        Retake quiz
                      </Link>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => {
                          clearQuizHistory()
                          notify('Quiz history cleared', { tone: 'info' })
                        }}
                      >
                        <Trash2 size={14} />
                        Clear history
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {section === 'recent' && (
              <div className="profile-section">
                <h2>Recently Viewed</h2>
                <p className="profile-lead">The last {recentItems.length} of a maximum of 10 items you opened.</p>
                {recentItems.length === 0 ? (
                  <EmptyState
                    icon={History}
                    title="Nothing viewed yet"
                    message="Open a career, resource or video and it will appear here."
                    actionLabel="Explore careers"
                    actionTo="/career-bank"
                  />
                ) : (
                  <>
                    <ul className="profile-recent">
                      {recentItems.map((item) => (
                        <li key={`${item.type}-${item.id}`}>
                          <Link to={item.path || '/'}>
                            <strong>{item.title}</strong>
                            <span>{item.subtitle}</span>
                          </Link>
                          <small>{new Date(item.viewedAt).toLocaleDateString()}</small>
                        </li>
                      ))}
                    </ul>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={clearRecent}>
                      <Trash2 size={14} />
                      Clear history
                    </button>
                  </>
                )}
              </div>
            )}

            {section === 'notes' && (
              <div className="profile-section">
                <h2>Notes</h2>
                <p className="profile-lead">Notes you attached to saved items.</p>
                {noteEntries.length === 0 ? (
                  <EmptyState
                    icon={StickyNote}
                    title="No notes yet"
                    message="Open My Bookmarks and use the note button on any saved item."
                    actionLabel="Go to bookmarks"
                    actionTo="/bookmarks"
                  />
                ) : (
                  <ul className="profile-notes">
                    {noteEntries.map(([key, value]) => (
                      <li key={key}>
                        <div>
                          <strong>{key.split(':')[1]}</strong>
                          <small>{new Date(value.updatedAt).toLocaleDateString()}</small>
                        </div>
                        <p>{value.text}</p>
                        <button
                          type="button"
                          onClick={() => {
                            removeNote(key)
                            notify('Note deleted', { tone: 'info' })
                          }}
                          aria-label="Delete note"
                        >
                          <Trash2 size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {section === 'preferences' && (
              <div className="profile-section">
                <h2>Preferences</h2>
                <p className="profile-lead">These settings are stored in this browser only.</p>
                <ul className="profile-preferences">
                  <li>
                    <div>
                      <strong>Email updates</strong>
                      <span>Show the newsletter prompt in the footer.</span>
                    </div>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={preferences.emailUpdates}
                        onChange={(event) => updatePreferences({ emailUpdates: event.target.checked })}
                      />
                      <span className="switch-track" aria-hidden="true" />
                      <span className="sr-only">Toggle email updates</span>
                    </label>
                  </li>
                  <li>
                    <div>
                      <strong>Recently viewed</strong>
                      <span>Keep a list of the last ten items you opened.</span>
                    </div>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={preferences.showRecentlyViewed}
                        onChange={(event) => updatePreferences({ showRecentlyViewed: event.target.checked })}
                      />
                      <span className="switch-track" aria-hidden="true" />
                      <span className="sr-only">Toggle recently viewed</span>
                    </label>
                  </li>
                  <li>
                    <div>
                      <strong>Compact cards</strong>
                      <span>Use a denser layout where it is available.</span>
                    </div>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={preferences.compactCards}
                        onChange={(event) => updatePreferences({ compactCards: event.target.checked })}
                      />
                      <span className="switch-track" aria-hidden="true" />
                      <span className="sr-only">Toggle compact cards</span>
                    </label>
                  </li>
                </ul>
              </div>
            )}

            {section === 'help' && (
              <div className="profile-section">
                <h2>Help & Support</h2>
                <p className="profile-lead">
                  Career Vista runs entirely in your browser. Nothing you enter is sent to a server, and clearing
                  browser data will clear your saved items.
                </p>
                <div className="profile-help">
                  <Link to="/contact" className="profile-help-card">
                    <Mail size={18} />
                    <strong>Contact us</strong>
                    <span>Questions about careers, content or the platform.</span>
                  </Link>
                  <Link to="/feedback" className="profile-help-card">
                    <MessageSquareHeart size={18} />
                    <strong>Send feedback</strong>
                    <span>Report a problem or suggest something we should add.</span>
                  </Link>
                  <Link to="/about" className="profile-help-card">
                    <LifeBuoy size={18} />
                    <strong>About Career Vista</strong>
                    <span>What the platform does and who it is built for.</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  )
}
