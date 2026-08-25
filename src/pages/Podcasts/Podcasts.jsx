import { useMemo, useState } from 'react'
import { AudioLines, Headphones, ExternalLink } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import PodcastCard from '../../components/PodcastCard/PodcastCard'
import Modal from '../../components/Modal/Modal'
import EmptyState from '../../components/EmptyState/EmptyState'
import podcasts from '../../data/podcasts.json'
import './Podcasts.css'

const CATEGORIES = ['All', 'Career Advice', 'Motivation', 'Skills', 'Industry Trends', 'Career Journeys']

export default function Podcasts() {
  const [category, setCategory] = useState('All')
  const [playing, setPlaying] = useState(null)

  const filtered = useMemo(
    () => (category === 'All' ? podcasts : podcasts.filter((podcast) => podcast.category === category)),
    [category]
  )

  return (
    <div className="podcasts-page page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'Resources' }, { label: 'Podcasts' }]} />

        <header className="page-head">
          <span className="eyebrow">
            <Headphones size={14} />
            {podcasts.length} episodes
          </span>
          <h1>Career Podcasts</h1>
          <p>
            Longer-form career conversations you can listen to while commuting: advice, motivation, skills, industry
            trends and honest career journeys.
          </p>
        </header>

        <div className="chip-row podcasts-filters" role="group" aria-label="Podcast categories">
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
            icon={AudioLines}
            title="No episodes in this category yet"
            message="Choose a different category to see the rest of the series."
            actionLabel="Show all episodes"
            onAction={() => setCategory('All')}
          />
        ) : (
          <div className="grid grid-3">
            {filtered.map((podcast) => (
              <PodcastCard
                key={podcast.id}
                podcast={podcast}
                onPlay={setPlaying}
                isPlaying={playing?.id === podcast.id}
              />
            ))}
          </div>
        )}
      </div>

      <Modal
        open={Boolean(playing)}
        onClose={() => setPlaying(null)}
        size="lg"
        title={playing?.title}
        subtitle={playing ? `Episode ${playing.episode} - ${playing.duration} - ${playing.category}` : ''}
      >
        {playing && (
          <div className="podcast-player">
            <div className="podcast-player-frame">
              <iframe src={`${playing.audioUrl}?rel=0`} title={playing.title} allowFullScreen />
            </div>
            <p>{playing.description}</p>
            <a href={playing.sourceUrl} target="_blank" rel="noreferrer noopener" className="btn btn-secondary btn-sm">
              <ExternalLink size={14} />
              Open original session
            </a>
          </div>
        )}
      </Modal>
    </div>
  )
}
