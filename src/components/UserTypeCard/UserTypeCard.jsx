import { ArrowRight, Check } from 'lucide-react'
import { getIcon } from '../../utils/iconMap'
import './UserTypeCard.css'

export default function UserTypeCard({ type, selected, onSelect, onExplore }) {
  const Icon = getIcon(type.icon)

  return (
    <article
      className={`usertype-card card card-hover ${selected ? 'is-selected' : ''}`}
      style={{ '--accent': type.accent }}
    >
      <button
        type="button"
        className="usertype-select"
        onClick={() => onSelect(type.id)}
        aria-pressed={selected}
        aria-label={`Choose ${type.title}`}
      >
        <span className="usertype-icon">
          <Icon size={22} strokeWidth={1.9} />
        </span>
        {selected && (
          <span className="usertype-check">
            <Check size={13} strokeWidth={3} />
          </span>
        )}
      </button>

      <div className="usertype-body">
        <h3>{type.title}</h3>
        <span className="usertype-subtitle">{type.subtitle}</span>
        <p>{type.description}</p>
      </div>

      <button type="button" className="usertype-explore" onClick={() => onExplore(type)}>
        Explore
        <ArrowRight size={15} />
      </button>
    </article>
  )
}
