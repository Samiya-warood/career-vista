import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, Briefcase, FileText, PlayCircle, Quote, CornerDownLeft } from 'lucide-react'
import careers from '../../data/careers.json'
import resources from '../../data/resources.json'
import videos from '../../data/videos.json'
import stories from '../../data/stories.json'
import './SearchBar.css'

const GROUP_META = {
  career: { label: 'Careers', icon: Briefcase },
  resource: { label: 'Resources', icon: FileText },
  video: { label: 'Videos', icon: PlayCircle },
  story: { label: 'Success Stories', icon: Quote },
}

const INDEX = [
  ...careers.map((item) => ({
    kind: 'career',
    id: item.id,
    title: item.title,
    subtitle: item.industry,
    path: `/career/${item.id}`,
    text: [item.title, item.industry, item.description, ...(item.skills || [])].join(' ').toLowerCase(),
  })),
  ...resources.map((item) => ({
    kind: 'resource',
    id: item.id,
    title: item.title,
    subtitle: `${item.type} - ${item.category}`,
    path: '/resources',
    text: [item.title, item.description, item.type, item.category].join(' ').toLowerCase(),
  })),
  ...videos.map((item) => ({
    kind: 'video',
    id: item.id,
    title: item.title,
    subtitle: item.category,
    path: '/videos',
    text: [item.title, item.description, item.category].join(' ').toLowerCase(),
  })),
  ...stories.map((item) => ({
    kind: 'story',
    id: item.id,
    title: item.name,
    subtitle: `${item.role} - ${item.company}`,
    path: '/success-stories',
    text: [item.name, item.role, item.company, item.career, item.quote].join(' ').toLowerCase(),
  })),
]

export function searchAll(term, limit = 8) {
  const needle = term.trim().toLowerCase()
  if (needle.length < 2) return []
  return INDEX.filter((entry) => entry.text.includes(needle))
    .sort((a, b) => {
      const aStarts = a.title.toLowerCase().startsWith(needle) ? 0 : 1
      const bStarts = b.title.toLowerCase().startsWith(needle) ? 0 : 1
      return aStarts - bStarts
    })
    .slice(0, limit)
}

export default function SearchBar({
  variant = 'page',
  placeholder = 'Search careers, resources, videos...',
  autoFocus = false,
  onNavigate,
}) {
  const [term, setTerm] = useState('')
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef(null)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  const results = useMemo(() => searchAll(term), [term])

  useEffect(() => {
    setActiveIndex(0)
  }, [term])

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus()
  }, [autoFocus])

  useEffect(() => {
    function onClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  function go(entry) {
    if (!entry) return
    setOpen(false)
    setTerm('')
    navigate(entry.path)
    if (onNavigate) onNavigate(entry)
  }

  function onKeyDown(event) {
    if (!open || !results.length) {
      if (event.key === 'Enter' && term.trim()) {
        setOpen(false)
        navigate(`/career-bank?q=${encodeURIComponent(term.trim())}`)
        if (onNavigate) onNavigate(null)
      }
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => (index + 1) % results.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => (index - 1 + results.length) % results.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      go(results[activeIndex])
    } else if (event.key === 'Escape') {
      setOpen(false)
    }
  }

  const showDropdown = open && term.trim().length >= 2

  return (
    <div className={`searchbar searchbar-${variant}`} ref={containerRef}>
      <div className="searchbar-field">
        <Search size={17} className="searchbar-icon" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          className="searchbar-input"
          value={term}
          placeholder={placeholder}
          aria-label="Search Career Vista"
          autoComplete="off"
          onChange={(event) => {
            setTerm(event.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
        {term && (
          <button type="button" className="searchbar-clear" onClick={() => setTerm('')} aria-label="Clear search">
            <X size={15} />
          </button>
        )}
      </div>

      {showDropdown && (
        <div className="searchbar-dropdown" role="listbox">
          {results.length === 0 ? (
            <div className="searchbar-empty">
              <p>No matches for &ldquo;{term}&rdquo;</p>
              <span>Try a job title, an industry or a skill.</span>
            </div>
          ) : (
            <>
              <ul>
                {results.map((entry, index) => {
                  const meta = GROUP_META[entry.kind]
                  const Icon = meta.icon
                  return (
                    <li key={`${entry.kind}-${entry.id}`}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={index === activeIndex}
                        className={`searchbar-result ${index === activeIndex ? 'is-active' : ''}`}
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => go(entry)}
                      >
                        <span className={`searchbar-result-icon icon-${entry.kind}`}>
                          <Icon size={15} />
                        </span>
                        <span className="searchbar-result-text">
                          <span className="searchbar-result-title">{entry.title}</span>
                          <span className="searchbar-result-sub">{entry.subtitle}</span>
                        </span>
                        <span className="searchbar-result-tag">{meta.label}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
              <div className="searchbar-foot">
                <CornerDownLeft size={13} />
                <span>Press Enter to open, or search the full Career Bank</span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
