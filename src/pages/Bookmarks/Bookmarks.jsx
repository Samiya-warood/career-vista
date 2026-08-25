import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, ExternalLink, Trash2, StickyNote, Share2, History, X } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import Modal from '../../components/Modal/Modal'
import EmptyState from '../../components/EmptyState/EmptyState'
import { useBookmarks } from '../../hooks/useBookmarks'
import { useRecentlyViewed } from '../../hooks/useRecentlyViewed'
import { useUser } from '../../context/UserContext'
import { useToast } from '../../components/Toast/Toast'
import { shareContent } from '../../utils/shareContent'
import './Bookmarks.css'

const TABS = [
  { id: 'careers', label: 'Careers' },
  { id: 'resources', label: 'Resources' },
  { id: 'videos', label: 'Videos' },
  { id: 'podcasts', label: 'Podcasts' },
  { id: 'stories', label: 'Stories' },
  { id: 'notes', label: 'Notes' },
]

function describe(type, item) {
  switch (type) {
    case 'careers':
      return { title: item.title, subtitle: item.industry, image: item.image, path: `/career/${item.id}` }
    case 'resources':
      return { title: item.title, subtitle: `${item.type} - ${item.category}`, image: null, path: '/resources' }
    case 'videos':
      return { title: item.title, subtitle: `${item.category} - ${item.duration}`, image: item.thumbnail, path: '/videos' }
    case 'podcasts':
      return { title: item.title, subtitle: `Episode ${item.episode} - ${item.duration}`, image: null, path: '/podcasts' }
    case 'stories':
      return { title: item.name, subtitle: `${item.role} - ${item.company}`, image: item.image, path: '/success-stories' }
    default:
      return { title: item.id, subtitle: '', image: null, path: '/' }
  }
}

export default function Bookmarks() {
  const [tab, setTab] = useState('careers')
  const [noteTarget, setNoteTarget] = useState(null)
  const [noteDraft, setNoteDraft] = useState('')
  const { saved, removeBookmark, total, clearAll } = useBookmarks()
  const { items: recentItems, removeItem, clearAll: clearRecent } = useRecentlyViewed()
  const { notes, saveNote, removeNote } = useUser()
  const { notify } = useToast()

  const noteEntries = useMemo(() => {
    return Object.entries(notes).map(([key, value]) => {
      const [type, id] = key.split(':')
      const item = (saved[type] || []).find((entry) => entry.id === id)
      return { key, type, id, text: value.text, updatedAt: value.updatedAt, item }
    })
  }, [notes, saved])

  function openNote(type, item) {
    const meta = describe(type, item)
    const key = `${type}:${item.id}`
    setNoteTarget({ key, title: meta.title })
    setNoteDraft(notes[key]?.text || '')
  }

  function commitNote() {
    if (!noteTarget) return
    saveNote(noteTarget.key, noteDraft)
    notify(noteDraft.trim() ? 'Note saved' : 'Note removed', {
      tone: noteDraft.trim() ? 'success' : 'info',
      description: noteTarget.title,
    })
    setNoteTarget(null)
    setNoteDraft('')
  }

  async function onShare(meta) {
    const result = await shareContent({
      title: `${meta.title} | Career Vista`,
      text: meta.subtitle,
      url: `${window.location.origin}${meta.path}`,
    })
    if (result.ok && result.method === 'clipboard') {
      notify('Link copied', { tone: 'success', description: meta.title })
    }
  }

  function remove(type, item, title) {
    removeBookmark(type, item.id)
    notify('Removed from bookmarks', { tone: 'info', description: title })
  }

  const currentList = tab === 'notes' ? [] : saved[tab] || []

  return (
    <div className="bookmarks-page page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'My Bookmarks' }]} />

        <header className="page-head bookmarks-head">
          <div>
            <span className="eyebrow">
              <Bookmark size={14} />
              {total} saved {total === 1 ? 'item' : 'items'}
            </span>
            <h1>My Bookmarks</h1>
            <p>Everything you have saved, kept in this browser. Add notes to remember why something mattered.</p>
          </div>
          {total > 0 && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                clearAll()
                notify('All bookmarks cleared', { tone: 'info' })
              }}
            >
              <Trash2 size={15} />
              Clear all
            </button>
          )}
        </header>

        <div className="tab-bar bookmarks-tabs" role="tablist" aria-label="Bookmark categories">
          {TABS.map((entry) => {
            const count = entry.id === 'notes' ? noteEntries.length : (saved[entry.id] || []).length
            return (
              <button
                key={entry.id}
                type="button"
                role="tab"
                aria-selected={tab === entry.id}
                className={tab === entry.id ? 'is-active' : ''}
                onClick={() => setTab(entry.id)}
              >
                {entry.label}
                <span className="bookmarks-tab-count">{count}</span>
              </button>
            )
          })}
        </div>

        {tab === 'notes' ? (
          noteEntries.length === 0 ? (
            <EmptyState
              icon={StickyNote}
              title="No notes yet"
              message="Open any bookmarked item and add a note to remember why you saved it."
              actionLabel="Browse careers"
              actionTo="/career-bank"
            />
          ) : (
            <ul className="bookmarks-notes">
              {noteEntries.map((entry) => (
                <li key={entry.key} className="card">
                  <div className="bookmarks-note-head">
                    <div>
                      <strong>{entry.item ? describe(entry.type, entry.item).title : entry.id}</strong>
                      <small>{new Date(entry.updatedAt).toLocaleDateString()}</small>
                    </div>
                    <div className="bookmarks-note-actions">
                      <button
                        type="button"
                        onClick={() => {
                          setNoteTarget({ key: entry.key, title: entry.item ? describe(entry.type, entry.item).title : entry.id })
                          setNoteDraft(entry.text)
                        }}
                        aria-label="Edit note"
                      >
                        <StickyNote size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          removeNote(entry.key)
                          notify('Note deleted', { tone: 'info' })
                        }}
                        aria-label="Delete note"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                  <p>{entry.text}</p>
                </li>
              ))}
            </ul>
          )
        ) : currentList.length === 0 ? (
          <EmptyState
            icon={Bookmark}
            title={`No saved ${tab} yet`}
            message="Use the bookmark button on any card to keep it here for later."
            actionLabel="Explore Career Vista"
            actionTo={tab === 'careers' ? '/career-bank' : `/${tab}`}
          />
        ) : (
          <ul className="bookmarks-list">
            {currentList.map((item) => {
              const meta = describe(tab, item)
              const noteKey = `${tab}:${item.id}`
              const hasNote = Boolean(notes[noteKey])
              return (
                <li key={item.id} className="card">
                  {meta.image ? (
                    <img src={meta.image} alt="" loading="lazy" width="88" height="58" />
                  ) : (
                    <span className="bookmarks-placeholder" aria-hidden="true">
                      <Bookmark size={17} />
                    </span>
                  )}

                  <div className="bookmarks-item-text">
                    <Link to={meta.path}>{meta.title}</Link>
                    <span>{meta.subtitle}</span>
                    {hasNote && <p className="bookmarks-item-note">{notes[noteKey].text}</p>}
                  </div>

                  <div className="bookmarks-item-actions">
                    <Link to={meta.path} className="icon-btn" aria-label={`Open ${meta.title}`}>
                      <ExternalLink size={16} />
                    </Link>
                    <button
                      type="button"
                      className={`icon-btn ${hasNote ? 'has-note' : ''}`}
                      onClick={() => openNote(tab, item)}
                      aria-label={hasNote ? `Edit note for ${meta.title}` : `Add note to ${meta.title}`}
                    >
                      <StickyNote size={16} />
                    </button>
                    <button type="button" className="icon-btn" onClick={() => onShare(meta)} aria-label={`Share ${meta.title}`}>
                      <Share2 size={16} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn is-danger"
                      onClick={() => remove(tab, item, meta.title)}
                      aria-label={`Remove ${meta.title}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}

        {recentItems.length > 0 && (
          <section className="bookmarks-recent">
            <div className="bookmarks-recent-head">
              <h2>
                <History size={17} />
                Recently viewed
              </h2>
              <button type="button" onClick={clearRecent}>
                Clear
              </button>
            </div>
            <ul>
              {recentItems.map((item) => (
                <li key={`${item.type}-${item.id}`}>
                  <Link to={item.path || '/'}>
                    <strong>{item.title}</strong>
                    <small>{item.subtitle}</small>
                  </Link>
                  <button type="button" onClick={() => removeItem(item.type, item.id)} aria-label={`Remove ${item.title}`}>
                    <X size={13} />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <Modal
        open={Boolean(noteTarget)}
        onClose={() => setNoteTarget(null)}
        size="sm"
        title="Your note"
        subtitle={noteTarget?.title}
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setNoteTarget(null)}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={commitNote}>
              Save note
            </button>
          </>
        }
      >
        <div className="field">
          <label htmlFor="bookmark-note">Note</label>
          <textarea
            id="bookmark-note"
            className="textarea"
            value={noteDraft}
            onChange={(event) => setNoteDraft(event.target.value)}
            placeholder="Why did you save this? What do you want to check next?"
          />
        </div>
      </Modal>
    </div>
  )
}
