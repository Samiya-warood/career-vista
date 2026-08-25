import { FileText, BookOpen, ListChecks, PlayCircle, Presentation, Newspaper, Download, Eye } from 'lucide-react'
import BookmarkButton from '../BookmarkButton/BookmarkButton'
import './ResourceCard.css'

const TYPE_ICON = {
  Article: Newspaper,
  eBook: BookOpen,
  Guide: FileText,
  Checklist: ListChecks,
  Video: PlayCircle,
  Webinar: Presentation,
}

export default function ResourceCard({ resource, onView, onDownload }) {
  const Icon = TYPE_ICON[resource.type] || FileText

  return (
    <article className="resource-card card card-hover" style={{ '--accent': resource.accent || '#5B38E8' }}>
      <div className="resource-card-head">
        <span className="resource-card-icon">
          <Icon size={20} strokeWidth={1.9} />
        </span>
        <div className="resource-card-tags">
          <span className="badge badge-purple">{resource.type}</span>
          <span className="resource-card-size">{resource.size}</span>
        </div>
        <BookmarkButton type="resources" id={resource.id} title={resource.title} size="sm" />
      </div>

      <h3>{resource.title}</h3>
      <p>{resource.description}</p>

      <div className="resource-card-meta">
        <span>{resource.category}</span>
        <span aria-hidden="true">&middot;</span>
        <span>{resource.readTime}</span>
      </div>

      <div className="resource-card-actions">
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => onView(resource)}>
          <Eye size={14} />
          View
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => onDownload(resource)}>
          <Download size={14} />
          Download
        </button>
      </div>
    </article>
  )
}
