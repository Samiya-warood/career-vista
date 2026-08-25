import { Link } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import './EmptyState.css'

export default function EmptyState({
  icon: Icon = SearchX,
  title = 'Nothing here yet',
  message = 'Try adjusting your filters or explore a different section.',
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="empty-state">
      <span className="empty-state-icon">
        <Icon size={26} strokeWidth={1.8} />
      </span>
      <h3>{title}</h3>
      <p>{message}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn btn-primary">
          {actionLabel}
        </Link>
      )}
      {actionLabel && !actionTo && onAction && (
        <button type="button" className="btn btn-primary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  )
}
