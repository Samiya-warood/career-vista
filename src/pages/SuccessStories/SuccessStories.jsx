import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Quote, ArrowRight } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import StoryCard from '../../components/StoryCard/StoryCard'
import Modal from '../../components/Modal/Modal'
import EmptyState from '../../components/EmptyState/EmptyState'
import BookmarkButton from '../../components/BookmarkButton/BookmarkButton'
import stories from '../../data/stories.json'
import './SuccessStories.css'

const CATEGORIES = ['All', 'Students', 'Graduates', 'Professionals', 'Technology', 'Engineering', 'Medical', 'Business', 'Design']

export default function SuccessStories() {
  const [category, setCategory] = useState('All')
  const [reader, setReader] = useState(null)

  const filtered = useMemo(
    () => (category === 'All' ? stories : stories.filter((story) => story.tags.includes(category))),
    [category]
  )

  return (
    <div className="stories-page page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'Success Stories' }]} />

        <header className="page-head">
          <span className="eyebrow">
            <Quote size={14} />
            {stories.length} journeys
          </span>
          <h1>Real People. Real Journeys. Real Inspiration.</h1>
          <p>
            Honest accounts from students, graduates and working professionals, including the failed attempts and
            changed plans that usually get left out.
          </p>
        </header>

        <div className="chip-row stories-filters" role="group" aria-label="Story categories">
          {CATEGORIES.map((entry) => (
            <button
              key={entry}
              type="button"
              className={`chip ${category === entry ? 'is-active' : ''}`}
              onClick={() => setCategory(entry)}
              aria-pressed={category === entry}
            >
              {entry}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={Quote}
            title="No stories in this category yet"
            message="Choose a different category to read the rest of the collection."
            actionLabel="Show all stories"
            onAction={() => setCategory('All')}
          />
        ) : (
          <div className="grid grid-3">
            {filtered.map((story) => (
              <StoryCard key={story.id} story={story} onRead={setReader} />
            ))}
          </div>
        )}
      </div>

      <Modal open={Boolean(reader)} onClose={() => setReader(null)} size="lg">
        {reader && (
          <div className="story-reader">
            <div className="story-reader-head">
              <img src={reader.image} alt={reader.name} width="72" height="72" />
              <div>
                <h3>{reader.name}</h3>
                <span className="story-reader-role">{reader.role}</span>
                <span>
                  {reader.company} &middot; {reader.year}
                </span>
              </div>
              <BookmarkButton type="stories" id={reader.id} title={reader.name} />
            </div>

            <blockquote>{reader.quote}</blockquote>
            <p>{reader.story}</p>

            <div className="story-reader-journey">
              <h4>How the path actually ran</h4>
              <ol>
                {reader.journey.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            <Link to={`/career/${reader.careerId}`} className="btn btn-primary" onClick={() => setReader(null)}>
              Explore {reader.career}
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </Modal>
    </div>
  )
}
