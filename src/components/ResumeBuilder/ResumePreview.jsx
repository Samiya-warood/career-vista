import { forwardRef } from 'react'
import { Mail, Phone, MapPin, Globe, Linkedin } from 'lucide-react'
import config from '../../data/resumeConfig.json'
import './ResumePreview.css'

function Html({ value, className }) {
  if (!value || !value.replace(/<[^>]*>/g, '').trim()) return null
  return <div className={className} dangerouslySetInnerHTML={{ __html: value }} />
}

function dateRange(start, end, current) {
  const to = current ? 'Present' : end
  if (start && to) return `${start} – ${to}`
  return start || to || ''
}

function Section({ title, children, show = true }) {
  if (!show) return null
  return (
    <section className="rp-section">
      <h2 className="rp-section-title">{title}</h2>
      {children}
    </section>
  )
}

const ResumePreview = forwardRef(function ResumePreview({ resume, design }, ref) {
  const { profile, experience, education, skills, projects, certifications, languages, achievements } = resume
  const template = config.templates.find((t) => t.id === design.template) || config.templates[0]
  const font = config.fonts.find((f) => f.id === design.font) || config.fonts[0]

  const style = {
    '--rp-accent': design.accent,
    '--rp-font': font.stack,
    '--rp-base': `${design.fontSize}px`,
    '--rp-lh': design.lineHeight,
    '--rp-gap': `${design.sectionGap}px`,
  }

  const has = (list) => Array.isArray(list) && list.length > 0

  const contactItems = [
    { icon: Mail, value: profile.email },
    { icon: Phone, value: profile.phone },
    { icon: MapPin, value: profile.location },
    { icon: Globe, value: profile.website },
    { icon: Linkedin, value: profile.linkedin },
  ].filter((item) => item.value)

  const Contact = ({ stacked }) => (
    <ul className={`rp-contact ${stacked ? 'is-stacked' : ''}`}>
      {contactItems.map((item) => {
        const Icon = item.icon
        return (
          <li key={item.value}>
            <Icon size={design.fontSize * 0.85} aria-hidden="true" />
            <span>{item.value}</span>
          </li>
        )
      })}
    </ul>
  )

  const ExperienceBlock = () => (
    <Section title="Experience" show={has(experience)}>
      {experience.map((item) => (
        <article key={item.id} className="rp-entry">
          <div className="rp-entry-head">
            <h3>{item.role || 'Role'}</h3>
            <span className="rp-entry-dates">{dateRange(item.start, item.end, item.current)}</span>
          </div>
          <div className="rp-entry-sub">
            <span className="rp-entry-org">{item.company}</span>
            {item.location && <span className="rp-entry-loc">{item.location}</span>}
          </div>
          {has(item.bullets.filter(Boolean)) && (
            <ul className="rp-bullets">
              {item.bullets.filter(Boolean).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </Section>
  )

  const EducationBlock = () => (
    <Section title="Education" show={has(education)}>
      {education.map((item) => (
        <article key={item.id} className="rp-entry">
          <div className="rp-entry-head">
            <h3>{item.degree || 'Degree'}</h3>
            <span className="rp-entry-dates">{dateRange(item.start, item.end, false)}</span>
          </div>
          <div className="rp-entry-sub">
            <span className="rp-entry-org">{item.institution}</span>
            {item.location && <span className="rp-entry-loc">{item.location}</span>}
          </div>
          {item.grade && <p className="rp-entry-note">{item.grade}</p>}
          {item.notes && <p className="rp-entry-note">{item.notes}</p>}
        </article>
      ))}
    </Section>
  )

  const ProjectsBlock = () => (
    <Section title="Projects" show={has(projects)}>
      {projects.map((item) => (
        <article key={item.id} className="rp-entry">
          <div className="rp-entry-head">
            <h3>{item.name || 'Project'}</h3>
            {item.link && <span className="rp-entry-dates">{item.link}</span>}
          </div>
          {item.description && <p className="rp-entry-note">{item.description}</p>}
          {has(item.bullets.filter(Boolean)) && (
            <ul className="rp-bullets">
              {item.bullets.filter(Boolean).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </Section>
  )

  const SkillsBlock = () => (
    <Section title="Skills" show={has(skills)}>
      <ul className="rp-skills">
        {skills.map((group) => (
          <li key={group.id}>
            {group.category && <strong>{group.category}:</strong>} <span>{group.items}</span>
          </li>
        ))}
      </ul>
    </Section>
  )

  const CertificationsBlock = () => (
    <Section title="Certifications" show={has(certifications)}>
      <ul className="rp-list">
        {certifications.map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong>
            {item.issuer && <span> — {item.issuer}</span>}
            {item.year && <span className="rp-entry-dates"> {item.year}</span>}
          </li>
        ))}
      </ul>
    </Section>
  )

  const LanguagesBlock = () => (
    <Section title="Languages" show={has(languages)}>
      <ul className="rp-list">
        {languages.map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong>
            {item.level && <span> — {item.level}</span>}
          </li>
        ))}
      </ul>
    </Section>
  )

  const AchievementsBlock = () => (
    <Section title="Achievements" show={has(achievements)}>
      <ul className="rp-bullets">
        {achievements.map((item) => (
          <li key={item.id}>{item.text}</li>
        ))}
      </ul>
    </Section>
  )

  const BLOCKS = {
    experience: ExperienceBlock,
    education: EducationBlock,
    projects: ProjectsBlock,
    skills: SkillsBlock,
    certifications: CertificationsBlock,
    languages: LanguagesBlock,
    achievements: AchievementsBlock,
  }

  const sidebarKeys = ['skills', 'languages', 'certifications']
  const isSidebar = template.layout !== 'single'

  const mainOrder = design.sectionOrder.filter((k) => (isSidebar ? !sidebarKeys.includes(k) : true))
  const sideOrder = design.sectionOrder.filter((k) => sidebarKeys.includes(k))

  const Header = () => (
    <header className="rp-header">
      <div className="rp-header-text">
        <h1 className="rp-name">{profile.name || 'Your Name'}</h1>
        {profile.title && <p className="rp-title">{profile.title}</p>}
      </div>
      {!isSidebar && <Contact />}
    </header>
  )

  const Summary = () => (
    <Section title="Professional Summary" show={Boolean(profile.summary && profile.summary.replace(/<[^>]*>/g, '').trim())}>
      <Html value={profile.summary} className="rp-summary" />
    </Section>
  )

  return (
    <div
      ref={ref}
      className={`rp-page rp-tpl-${template.id} rp-layout-${template.layout} rp-paper-${design.paper}`}
      style={style}
      id="resume-print-area"
    >
      {isSidebar ? (
        <div className="rp-grid">
          <aside className="rp-side">
            <div className="rp-side-inner">
              <Contact stacked />
              {sideOrder.map((key) => {
                const Block = BLOCKS[key]
                return Block ? <Block key={key} /> : null
              })}
            </div>
          </aside>
          <div className="rp-main">
            <Header />
            <Summary />
            {mainOrder.map((key) => {
              const Block = BLOCKS[key]
              return Block ? <Block key={key} /> : null
            })}
          </div>
        </div>
      ) : (
        <>
          <Header />
          <Summary />
          {design.sectionOrder.map((key) => {
            const Block = BLOCKS[key]
            return Block ? <Block key={key} /> : null
          })}
        </>
      )}
    </div>
  )
})

export default ResumePreview
