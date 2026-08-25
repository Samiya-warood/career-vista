import { useMemo, useState } from 'react'
import { FileText, ThumbsUp, ThumbsDown, Download, Play, PenLine, BookOpen } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import ResumeBuilder from '../../components/ResumeBuilder/ResumeBuilder'
import ResourceCard from '../../components/ResourceCard/ResourceCard'
import Modal from '../../components/Modal/Modal'
import { useToast } from '../../components/Toast/Toast'
import { getIcon } from '../../utils/iconMap'
import { downloadTextFile, resourceToText } from '../../utils/shareContent'
import guidance from '../../data/guidance.json'
import resources from '../../data/resources.json'
import videos from '../../data/videos.json'
import './CVGuidance.css'

const CV_RESOURCE_CATEGORY = 'CV & Resume'

export default function CVGuidance() {
  const [tab, setTab] = useState('builder')
  const [reader, setReader] = useState(null)
  const [player, setPlayer] = useState(null)
  const { notify } = useToast()
  const cv = guidance.cv

  const cvResources = useMemo(() => resources.filter((item) => item.category === CV_RESOURCE_CATEGORY), [])
  const cvVideo = useMemo(() => videos.find((video) => video.id === 'v18'), [])

  function download(resource) {
    downloadTextFile(resource.file, resourceToText(resource))
    notify('Download started', { tone: 'success', description: resource.file })
  }

  return (
    <div className="cv-guidance page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'Guidance' }, { label: 'CV Guidance' }]} />

        <header className="page-head">
          <span className="eyebrow">
            <FileText size={14} />
            Resume and CV
          </span>
          <h1>CV & Resume Guidance</h1>
          <p>{cv.intro}</p>
        </header>

        <div className="tab-bar cv-tabs" role="tablist" aria-label="CV tools">
          <button type="button" role="tab" aria-selected={tab === 'builder'} className={tab === 'builder' ? 'is-active' : ''} onClick={() => setTab('builder')}>
            <PenLine size={15} />
            Resume Builder
          </button>
          <button type="button" role="tab" aria-selected={tab === 'guide'} className={tab === 'guide' ? 'is-active' : ''} onClick={() => setTab('guide')}>
            <BookOpen size={15} />
            Writing Guide
          </button>
        </div>

        {tab === 'builder' && <ResumeBuilder />}

        {tab === 'guide' && (
        <>
        <section className="cv-sections">
          {cv.sections.map((section) => {
            const Icon = getIcon(section.icon, FileText)
            return (
              <article key={section.id} className="cv-section card card-hover">
                <span className="cv-section-icon">
                  <Icon size={20} strokeWidth={1.9} />
                </span>
                <h2>{section.title}</h2>
                <p className="cv-section-intro">{section.intro}</p>
                <ul>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            )
          })}
        </section>

        <section className="cv-formats">
          <h2>Sample CV formats</h2>
          <p className="cv-lead">Four structures cover almost every situation. Pick the one that matches where you are.</p>
          <div className="grid grid-4">
            {cv.formats.map((format) => (
              <article key={format.name} className="cv-format card card-hover">
                <h3>{format.name}</h3>
                <span className="badge badge-purple">{format.best}</span>
                <p>{format.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cv-rules">
          <article className="cv-rule-card card cv-dos">
            <h2>
              <ThumbsUp size={18} />
              Do
            </h2>
            <ul>
              {cv.dos.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="cv-rule-card card cv-donts">
            <h2>
              <ThumbsDown size={18} />
              Do not
            </h2>
            <ul>
              {cv.donts.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>

        {cvVideo && (
          <section className="cv-video card">
            <button type="button" className="cv-video-thumb" onClick={() => setPlayer(cvVideo)} aria-label={`Play ${cvVideo.title}`}>
              <img src={cvVideo.thumbnail} alt="" loading="lazy" width="480" height="270" />
              <span>
                <Play size={20} fill="currentColor" />
              </span>
            </button>
            <div className="cv-video-body">
              <span className="badge badge-purple">{cvVideo.category}</span>
              <h2>{cvVideo.title}</h2>
              <p>{cvVideo.description}</p>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setPlayer(cvVideo)}>
                <Play size={14} />
                Watch video
              </button>
            </div>
          </section>
        )}

        <section className="cv-resources">
          <h2>
            <Download size={19} />
            Downloadable CV resources
          </h2>
          <div className="grid grid-3">
            {cvResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} onView={setReader} onDownload={download} />
            ))}
          </div>
        </section>
        </>
        )}
      </div>

      <Modal open={Boolean(reader)} onClose={() => setReader(null)} size="lg" title={reader?.title} subtitle={reader?.description}>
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

      <Modal open={Boolean(player)} onClose={() => setPlayer(null)} size="xl" bare>
        {player && (
          <>
            <div className="video-player">
              <iframe src={`${player.videoUrl}?rel=0`} title={player.title} allowFullScreen />
            </div>
            <div className="video-player-meta">
              <h3>{player.title}</h3>
              <p>{player.description}</p>
            </div>
          </>
        )}
      </Modal>
    </div>
  )
}
