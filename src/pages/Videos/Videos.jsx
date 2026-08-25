import { useMemo, useState } from 'react'
import { PlayCircle, Search, Clock } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import VideoCard from '../../components/VideoCard/VideoCard'
import Modal from '../../components/Modal/Modal'
import EmptyState from '../../components/EmptyState/EmptyState'
import { useTrackView } from '../../hooks/useRecentlyViewed'
import videos from '../../data/videos.json'
import './Videos.css'

const CATEGORIES = [
  'All',
  'Career Guidance',
  'Career Talks',
  'Career Journeys',
  'Experts',
  'Student Panels',
  'Interview Preparation',
  'Skill Development',
  'CV Guidance',
  'Industry Trends',
]

export default function Videos() {
  const [category, setCategory] = useState('All')
  const [term, setTerm] = useState('')
  const [player, setPlayer] = useState(null)

  useTrackView(
    player
      ? {
          id: player.id,
          type: 'video',
          title: player.title,
          subtitle: player.category,
          image: player.thumbnail,
          path: '/videos',
        }
      : null
  )

  const counts = useMemo(() => {
    const map = { All: videos.length }
    videos.forEach((video) => {
      map[video.category] = (map[video.category] || 0) + 1
    })
    return map
  }, [])

  const filtered = useMemo(() => {
    const needle = term.trim().toLowerCase()
    return videos.filter((video) => {
      if (category !== 'All' && video.category !== category) return false
      if (!needle) return true
      return (video.title + ' ' + video.description + ' ' + video.category).toLowerCase().includes(needle)
    })
  }, [category, term])

  return (
    <div className="videos-page page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'Resources' }, { label: 'Videos' }]} />

        <header className="page-head">
          <span className="eyebrow">
            <PlayCircle size={14} />
            {videos.length} videos
          </span>
          <h1>Career Guidance Videos</h1>
          <p>
            Expert sessions, career talks, student panels and interview practice, organised so you can find the one
            that answers your question right now.
          </p>
        </header>

        <div className="videos-toolbar">
          <div className="videos-search">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Search videos by title or topic"
              aria-label="Search videos"
            />
          </div>
          <span className="videos-count">
            {filtered.length} {filtered.length === 1 ? 'video' : 'videos'}
          </span>
        </div>

        <div className="chip-row videos-filters" role="group" aria-label="Video categories">
          {CATEGORIES.map((entry) => (
            <button
              key={entry}
              type="button"
              className={`chip ${category === entry ? 'is-active' : ''}`}
              onClick={() => setCategory(entry)}
              aria-pressed={category === entry}
            >
              {entry}
              {counts[entry] ? <span className="videos-chip-count">{counts[entry]}</span> : null}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={PlayCircle}
            title="No videos match that search"
            message="Try a different keyword, or clear the category filter to see all twenty videos."
            actionLabel="Show all videos"
            onAction={() => {
              setCategory('All')
              setTerm('')
            }}
          />
        ) : (
          <div className="grid grid-auto">
            {filtered.map((video) => (
              <VideoCard key={video.id} video={video} onPlay={setPlayer} />
            ))}
          </div>
        )}
      </div>

      <Modal open={Boolean(player)} onClose={() => setPlayer(null)} size="xl" bare>
        {player && (
          <>
            <div className="video-player">
              <iframe
                src={`${player.videoUrl}?rel=0`}
                title={player.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="video-player-meta">
              <h3>{player.title}</h3>
              <p>{player.description}</p>
              <div className="video-player-tags">
                <span>{player.category}</span>
                <span>
                  <Clock size={11} /> {player.duration}
                </span>
                <span>{player.level}</span>
              </div>
            </div>
          </>
        )}
      </Modal>
    </div>
  )
}
