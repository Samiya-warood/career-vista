import { useMemo, useState } from 'react'
import { Library, Search, Download } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import ResourceCard from '../../components/ResourceCard/ResourceCard'
import Modal from '../../components/Modal/Modal'
import EmptyState from '../../components/EmptyState/EmptyState'
import { useToast } from '../../components/Toast/Toast'
import { useTrackView } from '../../hooks/useRecentlyViewed'
import { downloadTextFile, resourceToText } from '../../utils/shareContent'
import resources from '../../data/resources.json'
import './Resources.css'

const TYPES = [
  { label: 'All', value: 'all' },
  { label: 'Articles', value: 'Article' },
  { label: 'eBooks', value: 'eBook' },
  { label: 'Guides', value: 'Guide' },
  { label: 'Checklists', value: 'Checklist' },
  { label: 'Videos', value: 'Video' },
  { label: 'Webinars', value: 'Webinar' },
]

export default function Resources() {
  const [type, setType] = useState('all')
  const [category, setCategory] = useState('all')
  const [term, setTerm] = useState('')
  const [reader, setReader] = useState(null)
  const { notify } = useToast()

  useTrackView(
    reader
      ? {
          id: reader.id,
          type: 'resource',
          title: reader.title,
          subtitle: `${reader.type} - ${reader.category}`,
          path: '/resources',
        }
      : null
  )

  const categories = useMemo(() => [...new Set(resources.map((item) => item.category))].sort(), [])

  const filtered = useMemo(() => {
    const needle = term.trim().toLowerCase()
    return resources.filter((resource) => {
      if (type !== 'all' && resource.type !== type) return false
      if (category !== 'all' && resource.category !== category) return false
      if (!needle) return true
      return (resource.title + ' ' + resource.description + ' ' + resource.category).toLowerCase().includes(needle)
    })
  }, [type, category, term])

  function download(resource) {
    downloadTextFile(resource.file, resourceToText(resource))
    notify('Download started', { tone: 'success', description: resource.file })
  }

  function resetAll() {
    setType('all')
    setCategory('all')
    setTerm('')
  }

  return (
    <div className="resources-page page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'Resources' }]} />

        <header className="page-head">
          <span className="eyebrow">
            <Library size={14} />
            {resources.length} resources
          </span>
          <h1>Career Vista Resource Library</h1>
          <p>
            Articles, eBooks, guides, checklists, videos and webinars covering career planning, CVs, interviews,
            admissions and skill development. Read them here or download them to keep.
          </p>
        </header>

        <div className="resources-toolbar">
          <div className="resources-search">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Search the library"
              aria-label="Search resources"
            />
          </div>

          <div className="field resources-category">
            <label htmlFor="resource-category" className="sr-only">
              Category
            </label>
            <select
              id="resource-category"
              className="select"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="all">All categories</option>
              {categories.map((entry) => (
                <option key={entry} value={entry}>
                  {entry}
                </option>
              ))}
            </select>
          </div>

          <span className="resources-count">
            {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
          </span>
        </div>

        <div className="chip-row resources-types" role="group" aria-label="Resource types">
          {TYPES.map((entry) => (
            <button
              key={entry.value}
              type="button"
              className={`chip ${type === entry.value ? 'is-active' : ''}`}
              onClick={() => setType(entry.value)}
              aria-pressed={type === entry.value}
            >
              {entry.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Library}
            title="No resources match those filters"
            message="Try a different type, category or search term."
            actionLabel="Clear filters"
            onAction={resetAll}
          />
        ) : (
          <div className="grid grid-3">
            {filtered.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} onView={setReader} onDownload={download} />
            ))}
          </div>
        )}
      </div>

      <Modal
        open={Boolean(reader)}
        onClose={() => setReader(null)}
        size="lg"
        title={reader?.title}
        subtitle={reader ? `${reader.type} - ${reader.category} - ${reader.readTime}` : ''}
      >
        {reader && (
          <div className="resource-reader">
            {reader.videoUrl && (
              <div className="resource-reader-video">
                <iframe src={`${reader.videoUrl}?rel=0`} title={reader.title} allowFullScreen />
              </div>
            )}
            {reader.body.map((section) => (
              <section key={section.heading} className="resource-reader-section">
                <h3>{section.heading}</h3>
                {section.text && <p>{section.text}</p>}
                {section.points && (
                  <ul>
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <button type="button" className="btn btn-primary" onClick={() => download(reader)}>
              <Download size={16} />
              Download as text file
            </button>
          </div>
        )}
      </Modal>
    </div>
  )
}
