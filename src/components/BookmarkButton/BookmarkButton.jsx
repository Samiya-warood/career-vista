import { useState } from 'react'
import { Bookmark, BookmarkCheck } from 'lucide-react'
import { useBookmarkContext } from '../../context/BookmarkContext'
import { useToast } from '../Toast/Toast'
import './BookmarkButton.css'

const LABELS = {
  careers: 'career',
  resources: 'resource',
  videos: 'video',
  podcasts: 'podcast',
  stories: 'story',
}

export default function BookmarkButton({ type, id, title, variant = 'icon', size = 'md', className = '' }) {
  const { isBookmarked, toggleBookmark } = useBookmarkContext()
  const { notify } = useToast()
  const [pulse, setPulse] = useState(false)
  const active = isBookmarked(type, id)

  function handleClick(event) {
    event.preventDefault()
    event.stopPropagation()
    const added = toggleBookmark(type, id)
    setPulse(true)
    window.setTimeout(() => setPulse(false), 420)
    notify(added ? 'Saved to bookmarks' : 'Removed from bookmarks', {
      tone: added ? 'success' : 'info',
      description: title || `This ${LABELS[type] || 'item'} is ${added ? 'now in' : 'no longer in'} your bookmarks.`,
    })
  }

  const Icon = active ? BookmarkCheck : Bookmark

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`bookmark-btn bookmark-${variant} bookmark-${size} ${active ? 'is-active' : ''} ${pulse ? 'is-pulsing' : ''} ${className}`}
      aria-pressed={active}
      aria-label={active ? `Remove ${title || 'item'} from bookmarks` : `Save ${title || 'item'} to bookmarks`}
      title={active ? 'Remove from bookmarks' : 'Save to bookmarks'}
    >
      <Icon size={size === 'sm' ? 15 : 17} strokeWidth={2.1} />
      {variant === 'button' && <span>{active ? 'Saved' : 'Bookmark'}</span>}
    </button>
  )
}
