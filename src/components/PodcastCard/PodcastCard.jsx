import { Play, Pause, Clock, AudioLines } from 'lucide-react'
import BookmarkButton from '../BookmarkButton/BookmarkButton'
import './PodcastCard.css'

export default function PodcastCard({ podcast, onPlay, isPlaying = false }) {
  return (
    <article className={`podcast-card card card-hover ${isPlaying ? 'is-playing' : ''}`}>
      <div className="podcast-card-head">
        <span className="podcast-card-icon">
          <AudioLines size={20} strokeWidth={1.9} />
        </span>
        <div className="podcast-card-titles">
          <span className="podcast-card-episode">Episode {podcast.episode}</span>
          <h3>{podcast.title}</h3>
        </div>
        <BookmarkButton type="podcasts" id={podcast.id} title={podcast.title} size="sm" />
      </div>

      <p>{podcast.description}</p>

      <div className="podcast-card-meta">
        <span className="badge badge-blue">{podcast.category}</span>
        <span className="podcast-card-duration">
          <Clock size={12} />
          {podcast.duration}
        </span>
      </div>

      <div className="podcast-card-foot">
        <span className="podcast-card-host">{podcast.host}</span>
        <button
          type="button"
          className={`podcast-card-play ${isPlaying ? 'is-playing' : ''}`}
          onClick={() => onPlay(podcast)}
          aria-label={isPlaying ? `Pause ${podcast.title}` : `Play ${podcast.title}`}
        >
          {isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
          {isPlaying ? 'Playing' : 'Play'}
        </button>
      </div>
    </article>
  )
}
