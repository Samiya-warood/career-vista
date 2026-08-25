import { Link } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import './Breadcrumb.css'

export default function Breadcrumb({ items = [] }) {
  const trail = [{ label: 'Home', to: '/' }, ...items]

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol>
        {trail.map((item, index) => {
          const isLast = index === trail.length - 1
          return (
            <li key={`${item.label}-${index}`}>
              {index === 0 && <Home size={14} className="breadcrumb-home" aria-hidden="true" />}
              {isLast || !item.to ? (
                <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
              ) : (
                <Link to={item.to}>{item.label}</Link>
              )}
              {!isLast && <ChevronRight size={14} className="breadcrumb-sep" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
