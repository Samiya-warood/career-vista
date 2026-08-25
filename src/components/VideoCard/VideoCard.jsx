import { Play, Clock } from 'lucide-react'
import BookmarkButton from '../BookmarkButton/BookmarkButton'
import './VideoCard.css'

export default function VideoCard({ video, onPlay }) {
  return (
    <article className="video-card card card-hover">
      <button type="button" className="video-card-media" onClick={() => onPlay(video)} aria-label={`Play ${video.title}`}>
        <img src={video.thumbnail} alt="" loading="lazy" width="480" height="270" />
        <span className="video-card-overlay">
          <span className="video-card-play">
            <Play size={19} fill="currentColor" />
          </span>
        </span>
        <span className="video-card-duration">
          <Clock size={11} />
          {video.duration}
        </span>
      </button>

      <div className="video-card-body">
        <div className="video-card-top">
          <span className="badge badge-purple">{video.category}</span>
          <BookmarkButton type="videos" id={video.id} title={video.title} size="sm" />
        </div>

        <h3>{video.title}</h3>
        <p>{video.description}</p>

        <div className="video-card-foot">
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => onPlay(video)}>
            <Play size={14} />
            Watch
          </button>
          {video.level && <span className="video-card-level">{video.level}</span>}
        </div>
      </div>
    </article>
  )
}
