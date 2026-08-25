import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { getIcon } from '../../utils/iconMap'
import './CareerCategoryCard.css'

export default function CareerCategoryCard({ category, count = 0 }) {
  const Icon = getIcon(category.icon)

  return (
    <Link
      to={`/career-bank?industry=${encodeURIComponent(category.name)}`}
      className="category-card card card-hover"
      style={{ '--accent': category.accent }}
    >
      <span className="category-icon">
        <Icon size={21} strokeWidth={1.9} />
      </span>
      <div className="category-body">
        <h3>{category.name}</h3>
        <span className="category-count">
          {count} {count === 1 ? 'career' : 'careers'}
        </span>
      </div>
      <span className="category-arrow" aria-hidden="true">
        <ArrowUpRight size={16} />
      </span>
    </Link>
  )
}
