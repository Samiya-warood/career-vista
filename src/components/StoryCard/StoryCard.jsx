import { Link } from 'react-router-dom'
import { Quote, ArrowRight } from 'lucide-react'
import BookmarkButton from '../BookmarkButton/BookmarkButton'
import './StoryCard.css'

export default function StoryCard({ story, onRead }) {
  return (
    <article className="story-card card card-hover">
      <div className="story-card-head">
        <img src={story.image} alt={story.name} loading="lazy" width="72" height="72" />
        <div className="story-card-identity">
          <h3>{story.name}</h3>
          <span className="story-card-role">{story.role}</span>
          <span className="story-card-company">{story.company}</span>
        </div>
        <BookmarkButton type="stories" id={story.id} title={story.name} size="sm" />
      </div>

      <blockquote className="story-card-quote">
        <Quote size={15} aria-hidden="true" />
        {story.quote}
      </blockquote>

      <p className="story-card-excerpt">{story.story}</p>

      <div className="story-card-tags">
        {story.tags.map((tag) => (
          <span key={tag} className="badge badge-grey">
            {tag}
          </span>
        ))}
        <Link to={`/career/${story.careerId}`} className="badge badge-purple">
          {story.career}
        </Link>
      </div>

      <button type="button" className="story-card-cta" onClick={() => onRead(story)}>
        Read More
        <ArrowRight size={15} />
      </button>
    </article>
  )
}
