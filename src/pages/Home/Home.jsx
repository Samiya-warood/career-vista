import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ArrowLeft,
  Compass,
  Sparkles,
  BookMarked,
  Rocket,
  Quote,
  Clock,
  History,
  X,
} from 'lucide-react'
import Hero from '../../components/Hero/Hero'
import SectionHeader from '../../components/SectionHeader/SectionHeader'
import StatCounter from '../../components/StatCounter/StatCounter'
import UserTypeCard from '../../components/UserTypeCard/UserTypeCard'
import CareerCategoryCard from '../../components/CareerCategoryCard/CareerCategoryCard'
import CareerCard from '../../components/CareerCard/CareerCard'
import VideoCard from '../../components/VideoCard/VideoCard'
import ResourceCard from '../../components/ResourceCard/ResourceCard'
import Modal from '../../components/Modal/Modal'
import { useUser } from '../../context/UserContext'
import { useRecentlyViewed } from '../../hooks/useRecentlyViewed'
import { useToast } from '../../components/Toast/Toast'
import { downloadTextFile, resourceToText } from '../../utils/shareContent'
import careers from '../../data/careers.json'
import categories from '../../data/categories.json'
import videos from '../../data/videos.json'
import resources from '../../data/resources.json'
import stories from '../../data/stories.json'
import guidance from '../../data/guidance.json'
import './Home.css'

const STATS = [
  { value: 500, suffix: '+', label: 'Career Profiles' },
  { value: 1000, suffix: '+', label: 'Learning Resources' },
  { value: 50, suffix: '+', label: 'Success Stories' },
  { value: 10, suffix: 'K+', label: 'Users Guided' },
]

const FEATURES = [
  {
    icon: Compass,
    title: 'Personalized Guidance',
    description: 'Career recommendations built from your own interests, strengths and academic stage.',
  },
  {
    icon: Sparkles,
    title: 'Skill Development',
    description: 'Practical resources to build the skills employers actually ask for in your field.',
  },
  {
    icon: BookMarked,
    title: 'Expert Resources',
    description: 'Curated guides, videos and checklists from people who have done the job.',
  },
  {
    icon: Rocket,
    title: 'Future Ready',
    description: 'Understand which roles are growing so you prepare for the market you will enter.',
  },
]

const RECOMMENDED_IDS = ['software-engineer', 'data-scientist', 'cyber-security-analyst', 'ux-designer', 'product-manager', 'doctor']

const FEATURED_VIDEO_IDS = ['v1', 'v11', 'v18']
const FEATURED_RESOURCE_IDS = ['r1', 'r2', 'r3']

export default function Home() {
  const [activeVideo, setActiveVideo] = useState(null)
  const [storyIndex, setStoryIndex] = useState(0)
  const { userType, setUserType } = useUser()
  const { items: recentItems, removeItem } = useRecentlyViewed()
  const { notify } = useToast()
  const navigate = useNavigate()

  const categoryCounts = useMemo(() => {
    return categories.map((category) => ({
      ...category,
      count: careers.filter((career) => career.categoryId === category.id).length,
    }))
  }, [])

  const recommended = useMemo(
    () => RECOMMENDED_IDS.map((id) => careers.find((career) => career.id === id)).filter(Boolean),
    []
  )

  const featuredVideos = useMemo(
    () => FEATURED_VIDEO_IDS.map((id) => videos.find((video) => video.id === id)).filter(Boolean),
    []
  )

  const featuredResources = useMemo(
    () => FEATURED_RESOURCE_IDS.map((id) => resources.find((resource) => resource.id === id)).filter(Boolean),
    []
  )

  const story = stories[storyIndex]

  function selectType(id) {
    setUserType(id)
    const type = guidance.userTypes.find((entry) => entry.id === id)
    notify(`Guidance set for ${type ? type.title : id}`, {
      tone: 'success',
      description: 'Your choice is saved on this device.',
    })
  }

  function exploreType(type) {
    setUserType(type.id)
    if (type.id === 'student') navigate('/stream-selector')
    else if (type.id === 'graduate') navigate('/cv-guidance')
    else navigate('/career-bank')
  }

  function downloadResource(resource) {
    downloadTextFile(resource.file, resourceToText(resource))
    notify('Download started', { tone: 'success', description: resource.file })
  }

  return (
    <div className="home">
      <Hero />

      <section className="section-tight home-stats">
        <div className="container">
          <div className="stat-strip">
            {STATS.map((stat) => (
              <StatCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
            ))}
          </div>
        </div>
      </section>

      {recentItems.length > 0 && (
        <section className="home-recent">
          <div className="container">
            <div className="home-recent-head">
              <h2>
                <History size={17} />
                Recently viewed
              </h2>
              <span>{recentItems.length} of 10 saved</span>
            </div>
            <ul className="home-recent-list">
              {recentItems.map((item) => (
                <li key={`${item.type}-${item.id}`}>
                  <Link to={item.path || '/'}>
                    {item.image && <img src={item.image} alt="" loading="lazy" width="48" height="32" />}
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeItem(item.type, item.id)}
                    aria-label={`Remove ${item.title} from recently viewed`}
                  >
                    <X size={13} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section home-who">
        <div className="container">
          <SectionHeader
            eyebrow="Start here"
            title="Who are you?"
            subtitle="Choose your category to get personalized guidance."
            align="center"
          />
          <div className="grid grid-3">
            {guidance.userTypes.map((type) => (
              <UserTypeCard
                key={type.id}
                type={type}
                selected={userType === type.id}
                onSelect={selectType}
                onExplore={exploreType}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section home-categories">
        <div className="container">
          <SectionHeader
            eyebrow="Browse by field"
            title="Popular Career Categories"
            subtitle="Ten industries, twenty-seven detailed career profiles and the education paths that lead to them."
            actionLabel="View all careers"
            actionTo="/career-bank"
          />
          <div className="grid grid-auto-sm">
            {categoryCounts.map((category) => (
              <CareerCategoryCard key={category.id} category={category} count={category.count} />
            ))}
          </div>
        </div>
      </section>

      <section className="section home-recommended">
        <div className="container">
          <SectionHeader
            eyebrow="Handpicked"
            title="Recommended Careers"
            subtitle="High demand roles worth understanding before you commit to a stream or a degree."
            actionLabel="Open Career Bank"
            actionTo="/career-bank"
          />
          <div className="grid grid-auto">
            {recommended.map((career) => (
              <CareerCard key={career.id} career={career} />
            ))}
          </div>
        </div>
      </section>

      <section className="section home-stories">
        <div className="container">
          <SectionHeader
            eyebrow="Success stories"
            title="Real people. Real journeys."
            subtitle="Honest accounts from students, graduates and professionals who took a path worth learning from."
            actionLabel="Read all stories"
            actionTo="/success-stories"
          />

          <article className="home-story card">
            <div className="home-story-media">
              <img src={story.image} alt={story.name} loading="lazy" width="240" height="240" />
            </div>
            <div className="home-story-body">
              <Quote size={22} className="home-story-quote-icon" aria-hidden="true" />
              <blockquote>{story.quote}</blockquote>
              <p>{story.story}</p>
              <div className="home-story-person">
                <div>
                  <strong>{story.name}</strong>
                  <span>
                    {story.role} &middot; {story.company}
                  </span>
                </div>
                <Link to={`/career/${story.careerId}`} className="badge badge-purple">
                  {story.career}
                </Link>
              </div>
              <div className="home-story-controls">
                <button
                  type="button"
                  onClick={() => setStoryIndex((index) => (index - 1 + stories.length) % stories.length)}
                  aria-label="Previous story"
                >
                  <ArrowLeft size={16} />
                </button>
                <span>
                  {storyIndex + 1} / {stories.length}
                </span>
                <button
                  type="button"
                  onClick={() => setStoryIndex((index) => (index + 1) % stories.length)}
                  aria-label="Next story"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section home-videos">
        <div className="container">
          <SectionHeader
            eyebrow="Watch and learn"
            title="Featured Videos"
            subtitle="Twenty career guidance videos covering choosing a path, interviews, CVs and industry trends."
            actionLabel="All videos"
            actionTo="/videos"
          />
          <div className="grid grid-3">
            {featuredVideos.map((video) => (
              <VideoCard key={video.id} video={video} onPlay={setActiveVideo} />
            ))}
          </div>
        </div>
      </section>

      <section className="section home-resources">
        <div className="container">
          <SectionHeader
            eyebrow="Resource library"
            title="Featured Resources"
            subtitle="Guides, eBooks and checklists you can read here or download and keep."
            actionLabel="Open library"
            actionTo="/resources"
          />
          <div className="grid grid-3">
            {featuredResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                onView={() => navigate('/resources')}
                onDownload={downloadResource}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section home-features">
        <div className="container">
          <SectionHeader
            eyebrow="Why Career Vista"
            title="Everything you need in one place"
            subtitle="Exploration, preparation and decision support, without jumping between a dozen websites."
            align="center"
          />
          <div className="grid grid-4">
            {FEATURES.map((feature) => {
              const Icon = feature.icon
              return (
                <article key={feature.title} className="home-feature card card-hover">
                  <span className="home-feature-icon">
                    <Icon size={21} strokeWidth={1.9} />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="cta-band">
            <h2>Ready to discover your next step?</h2>
            <p>
              Take the twelve-question interest quiz and get a recommended direction with matched careers in under
              five minutes. No account required.
            </p>
            <div className="cta-band-actions">
              <Link to="/career-quiz" className="btn btn-primary btn-lg">
                Take the Quiz
                <ArrowRight size={17} />
              </Link>
              <Link to="/career-bank" className="btn btn-secondary btn-lg">
                Explore Careers
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Modal open={Boolean(activeVideo)} onClose={() => setActiveVideo(null)} size="xl" bare>
        {activeVideo && (
          <>
            <div className="video-player">
              <iframe
                src={`${activeVideo.videoUrl}?rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="video-player-meta">
              <h3>{activeVideo.title}</h3>
              <p>{activeVideo.description}</p>
              <div className="video-player-tags">
                <span>{activeVideo.category}</span>
                <span>
                  <Clock size={11} /> {activeVideo.duration}
                </span>
              </div>
            </div>
          </>
        )}
      </Modal>
    </div>
  )
}
