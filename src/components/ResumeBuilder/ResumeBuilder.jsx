import { useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  User,
  Briefcase,
  GraduationCap,
  Sparkles,
  FolderGit2,
  Award,
  Languages,
  Trophy,
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
  Printer,
  Download,
  Upload,
  RotateCcw,
  Palette,
  Type,
  LayoutTemplate,
  CheckCircle2,
  AlertTriangle,
  Wand2,
  FileType2,
} from 'lucide-react'
import RichText from './RichText'
import ResumePreview from './ResumePreview'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useToast } from '../Toast/Toast'
import { downloadResumeDocx } from '../../utils/resumeToDocx'
import config from '../../data/resumeConfig.json'
import './ResumeBuilder.css'

const STORAGE_KEY = 'careervista_resume'

const SECTION_LABELS = {
  experience: 'Experience',
  education: 'Education',
  projects: 'Projects',
  skills: 'Skills',
  certifications: 'Certifications',
  languages: 'Languages',
  achievements: 'Achievements',
}

const EMPTY_RESUME = {
  profile: { name: '', title: '', email: '', phone: '', location: '', website: '', linkedin: '', summary: '' },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  achievements: [],
}

const DEFAULT_DESIGN = {
  template: 'modern',
  font: 'jakarta',
  accent: '#5B38E8',
  fontSize: 10.5,
  lineHeight: 1.5,
  sectionGap: 16,
  paper: 'a4',
  sectionOrder: ['experience', 'education', 'projects', 'skills', 'certifications', 'languages', 'achievements'],
}

const uid = () => Math.random().toString(36).slice(2, 9)

const NEW_ROW = {
  experience: () => ({ id: uid(), role: '', company: '', location: '', start: '', end: '', current: false, bullets: [''] }),
  education: () => ({ id: uid(), degree: '', institution: '', location: '', start: '', end: '', grade: '', notes: '' }),
  skills: () => ({ id: uid(), category: '', items: '' }),
  projects: () => ({ id: uid(), name: '', link: '', description: '', bullets: [''] }),
  certifications: () => ({ id: uid(), name: '', issuer: '', year: '' }),
  languages: () => ({ id: uid(), name: '', level: '' }),
  achievements: () => ({ id: uid(), text: '' }),
}

const STEPS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Sparkles },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'certifications', label: 'Certificates', icon: Award },
  { id: 'languages', label: 'Languages', icon: Languages },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'design', label: 'Design', icon: Palette },
]

function plain(html) {
  return (html || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

export default function ResumeBuilder() {
  const [resume, setResume] = useLocalStorage(STORAGE_KEY, EMPTY_RESUME)
  const [design, setDesign] = useLocalStorage(STORAGE_KEY + '_design', DEFAULT_DESIGN)
  const [step, setStep] = useState('profile')
  const { notify } = useToast()
  const fileRef = useRef(null)
  const previewRef = useRef(null)

  const safe = useMemo(() => ({ ...EMPTY_RESUME, ...resume, profile: { ...EMPTY_RESUME.profile, ...resume.profile } }), [resume])
  const safeDesign = useMemo(() => ({ ...DEFAULT_DESIGN, ...design }), [design])

  function setProfile(patch) {
    setResume((r) => ({ ...r, profile: { ...EMPTY_RESUME.profile, ...r.profile, ...patch } }))
  }

  function addRow(key) {
    setResume((r) => ({ ...r, [key]: [...(r[key] || []), NEW_ROW[key]()] }))
  }

  function updateRow(key, id, patch) {
    setResume((r) => ({ ...r, [key]: (r[key] || []).map((row) => (row.id === id ? { ...row, ...patch } : row)) }))
  }

  function removeRow(key, id) {
    setResume((r) => ({ ...r, [key]: (r[key] || []).filter((row) => row.id !== id) }))
  }

  function moveRow(key, index, dir) {
    setResume((r) => {
      const list = [...(r[key] || [])]
      const to = index + dir
      if (to < 0 || to >= list.length) return r
      ;[list[index], list[to]] = [list[to], list[index]]
      return { ...r, [key]: list }
    })
  }

  function setBullet(key, id, index, value) {
    setResume((r) => ({
      ...r,
      [key]: (r[key] || []).map((row) => {
        if (row.id !== id) return row
        const bullets = [...(row.bullets || [])]
        bullets[index] = value
        return { ...row, bullets }
      }),
    }))
  }

  function addBullet(key, id) {
    setResume((r) => ({
      ...r,
      [key]: (r[key] || []).map((row) => (row.id === id ? { ...row, bullets: [...(row.bullets || []), ''] } : row)),
    }))
  }

  function removeBullet(key, id, index) {
    setResume((r) => ({
      ...r,
      [key]: (r[key] || []).map((row) =>
        row.id === id ? { ...row, bullets: (row.bullets || []).filter((unused, i) => i !== index) } : row
      ),
    }))
  }

  function moveSection(index, dir) {
    setDesign((d) => {
      const order = [...(d.sectionOrder || DEFAULT_DESIGN.sectionOrder)]
      const to = index + dir
      if (to < 0 || to >= order.length) return d
      ;[order[index], order[to]] = [order[to], order[index]]
      return { ...d, sectionOrder: order }
    })
  }

  function applyTemplate(tpl) {
    setDesign((d) => ({ ...d, template: tpl.id, font: tpl.defaultFont, accent: tpl.defaultAccent }))
    notify(`${tpl.name} template applied`, { tone: 'success', description: tpl.best })
  }

  function loadSample() {
    setResume(JSON.parse(JSON.stringify(config.sampleResume)))
    notify('Sample resume loaded', { tone: 'success', description: 'Edit any field to make it yours.' })
  }

  function clearAll() {
    if (!window.confirm('Clear the whole resume? This cannot be undone.')) return
    setResume(JSON.parse(JSON.stringify(EMPTY_RESUME)))
    notify('Resume cleared', { tone: 'info' })
  }

  function exportWord() {
    try {
      downloadResumeDocx(safe, safeDesign)
      notify('Word file downloaded', { tone: 'success', description: 'Opens in Word, Google Docs or LibreOffice.' })
    } catch {
      notify('Could not build the Word file', { tone: 'error', description: 'Try again, or use Print / Save as PDF.' })
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify({ resume: safe, design: safeDesign }, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${(safe.profile.name || 'resume').toLowerCase().replace(/\s+/g, '-')}-careervista.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    notify('Resume saved to file', { tone: 'success', description: 'Import it later to carry on editing.' })
  }

  function importJson(event) {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result))
        if (parsed.resume) setResume({ ...EMPTY_RESUME, ...parsed.resume })
        if (parsed.design) setDesign({ ...DEFAULT_DESIGN, ...parsed.design })
        notify('Resume imported', { tone: 'success' })
      } catch {
        notify('Could not read that file', { tone: 'error', description: 'Expected a Career Vista resume JSON file.' })
      }
    }
    reader.readAsText(file)
    event.target.value = ''
  }

  const checks = useMemo(() => {
    const p = safe.profile
    const bulletCount = safe.experience.reduce((n, e) => n + (e.bullets || []).filter(Boolean).length, 0)
    const numeric = safe.experience.some((e) => (e.bullets || []).some((b) => /\d/.test(b)))
    const summaryWords = plain(p.summary).split(' ').filter(Boolean).length
    return [
      { ok: Boolean(p.name && p.email && p.phone), text: 'Name, email and phone are filled in' },
      { ok: summaryWords >= 25 && summaryWords <= 70, text: `Summary is 25–70 words (currently ${summaryWords})` },
      { ok: safe.experience.length > 0, text: 'At least one experience entry' },
      { ok: bulletCount >= 3, text: `Three or more experience bullets (currently ${bulletCount})` },
      { ok: numeric, text: 'At least one bullet contains a number or result' },
      { ok: safe.education.length > 0, text: 'Education is listed' },
      { ok: safe.skills.length > 0, text: 'Skills are grouped and listed' },
    ]
  }, [safe])

  const passed = checks.filter((c) => c.ok).length

  const listSteps = ['experience', 'education', 'skills', 'projects', 'certifications', 'languages', 'achievements']

  return (
    <div className="rb">
      <div className="rb-bar">
        <div className="rb-bar-left">
          <button type="button" className="btn btn-secondary btn-sm" onClick={loadSample}>
            <Wand2 size={15} />
            Load sample
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => fileRef.current?.click()}>
            <Upload size={15} />
            Import
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={exportJson}>
            <Download size={15} />
            Save file
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={clearAll}>
            <RotateCcw size={15} />
            Clear
          </button>
          <input ref={fileRef} type="file" accept="application/json" onChange={importJson} hidden />
        </div>
        <div className="rb-bar-right">
          <button type="button" className="btn btn-secondary btn-sm" onClick={exportWord}>
            <FileType2 size={15} />
            Save as Word
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}>
            <Printer size={15} />
            Print / Save as PDF
          </button>
        </div>
      </div>

      <div className="rb-layout">
        <div className="rb-editor">
          <nav className="rb-steps" aria-label="Resume sections">
            {STEPS.map((s) => {
              const Icon = s.icon
              return (
                <button
                  key={s.id}
                  type="button"
                  className={step === s.id ? 'is-active' : ''}
                  onClick={() => setStep(s.id)}
                  aria-current={step === s.id ? 'true' : undefined}
                >
                  <Icon size={15} />
                  {s.label}
                </button>
              )
            })}
          </nav>

          <div className="rb-panel">
            {step === 'profile' && (
              <div className="rb-fields">
                <h3>Personal details</h3>
                <div className="rb-row">
                  <label className="field">
                    <span>Full name</span>
                    <input className="input" value={safe.profile.name} onChange={(e) => setProfile({ name: e.target.value })} placeholder="Ayesha Khan" />
                  </label>
                  <label className="field">
                    <span>Job title</span>
                    <input className="input" value={safe.profile.title} onChange={(e) => setProfile({ title: e.target.value })} placeholder="Frontend Engineer" />
                  </label>
                </div>
                <div className="rb-row">
                  <label className="field">
                    <span>Email</span>
                    <input className="input" value={safe.profile.email} onChange={(e) => setProfile({ email: e.target.value })} placeholder="you@example.com" />
                  </label>
                  <label className="field">
                    <span>Phone</span>
                    <input className="input" value={safe.profile.phone} onChange={(e) => setProfile({ phone: e.target.value })} placeholder="+92 300 1234567" />
                  </label>
                </div>
                <div className="rb-row">
                  <label className="field">
                    <span>Location</span>
                    <input className="input" value={safe.profile.location} onChange={(e) => setProfile({ location: e.target.value })} placeholder="Karachi, Pakistan" />
                  </label>
                  <label className="field">
                    <span>Website / portfolio</span>
                    <input className="input" value={safe.profile.website} onChange={(e) => setProfile({ website: e.target.value })} placeholder="yourname.dev" />
                  </label>
                </div>
                <label className="field">
                  <span>LinkedIn</span>
                  <input className="input" value={safe.profile.linkedin} onChange={(e) => setProfile({ linkedin: e.target.value })} placeholder="linkedin.com/in/yourname" />
                </label>

                <h3>Professional summary</h3>
                <p className="rb-hint">Two or three lines: who you are now, one proven result, and what you are looking for.</p>
                <RichText
                  id="rb-summary"
                  value={safe.profile.summary}
                  onChange={(html) => setProfile({ summary: html })}
                  placeholder="Frontend engineer with three years building accessible React interfaces..."
                  minHeight={110}
                />
              </div>
            )}

            {listSteps.includes(step) && (
              <div className="rb-fields">
                <div className="rb-panel-head">
                  <h3>{SECTION_LABELS[step]}</h3>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => addRow(step)}>
                    <Plus size={15} />
                    Add {SECTION_LABELS[step].replace(/s$/, '').toLowerCase()}
                  </button>
                </div>

                {safe[step].length === 0 && <p className="rb-empty">Nothing added yet. Use the button above to add your first entry.</p>}

                {safe[step].map((row, index) => (
                  <article key={row.id} className="rb-card">
                    <header className="rb-card-head">
                      <span className="rb-card-index">{index + 1}</span>
                      <strong>{row.role || row.degree || row.name || row.category || row.text || `Entry ${index + 1}`}</strong>
                      <div className="rb-card-actions">
                        <button type="button" onClick={() => moveRow(step, index, -1)} disabled={index === 0} aria-label="Move up">
                          <ChevronUp size={15} />
                        </button>
                        <button type="button" onClick={() => moveRow(step, index, 1)} disabled={index === safe[step].length - 1} aria-label="Move down">
                          <ChevronDown size={15} />
                        </button>
                        <button type="button" className="is-danger" onClick={() => removeRow(step, row.id)} aria-label="Remove">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </header>

                    {step === 'experience' && (
                      <>
                        <div className="rb-row">
                          <label className="field">
                            <span>Job title</span>
                            <input className="input" value={row.role} onChange={(e) => updateRow(step, row.id, { role: e.target.value })} />
                          </label>
                          <label className="field">
                            <span>Company</span>
                            <input className="input" value={row.company} onChange={(e) => updateRow(step, row.id, { company: e.target.value })} />
                          </label>
                        </div>
                        <div className="rb-row rb-row-3">
                          <label className="field">
                            <span>Location</span>
                            <input className="input" value={row.location} onChange={(e) => updateRow(step, row.id, { location: e.target.value })} />
                          </label>
                          <label className="field">
                            <span>From</span>
                            <input className="input" value={row.start} onChange={(e) => updateRow(step, row.id, { start: e.target.value })} placeholder="2023" />
                          </label>
                          <label className="field">
                            <span>To</span>
                            <input className="input" value={row.end} onChange={(e) => updateRow(step, row.id, { end: e.target.value })} placeholder="2025" disabled={row.current} />
                          </label>
                        </div>
                        <label className="rb-check">
                          <input type="checkbox" checked={row.current} onChange={(e) => updateRow(step, row.id, { current: e.target.checked })} />
                          I currently work here
                        </label>
                        <div className="rb-bullets">
                          <span className="rb-bullets-label">Achievements</span>
                          {(row.bullets || []).map((b, i) => (
                            <div key={i} className="rb-bullet">
                              <input className="input" value={b} onChange={(e) => setBullet(step, row.id, i, e.target.value)} placeholder="Start with a verb and add a number where you can" />
                              <button type="button" onClick={() => removeBullet(step, row.id, i)} aria-label="Remove bullet">
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ))}
                          <button type="button" className="rb-add-bullet" onClick={() => addBullet(step, row.id)}>
                            <Plus size={14} /> Add bullet
                          </button>
                        </div>
                      </>
                    )}

                    {step === 'education' && (
                      <>
                        <div className="rb-row">
                          <label className="field">
                            <span>Degree</span>
                            <input className="input" value={row.degree} onChange={(e) => updateRow(step, row.id, { degree: e.target.value })} />
                          </label>
                          <label className="field">
                            <span>Institution</span>
                            <input className="input" value={row.institution} onChange={(e) => updateRow(step, row.id, { institution: e.target.value })} />
                          </label>
                        </div>
                        <div className="rb-row rb-row-3">
                          <label className="field">
                            <span>Location</span>
                            <input className="input" value={row.location} onChange={(e) => updateRow(step, row.id, { location: e.target.value })} />
                          </label>
                          <label className="field">
                            <span>From</span>
                            <input className="input" value={row.start} onChange={(e) => updateRow(step, row.id, { start: e.target.value })} />
                          </label>
                          <label className="field">
                            <span>To</span>
                            <input className="input" value={row.end} onChange={(e) => updateRow(step, row.id, { end: e.target.value })} />
                          </label>
                        </div>
                        <label className="field">
                          <span>Grade</span>
                          <input className="input" value={row.grade} onChange={(e) => updateRow(step, row.id, { grade: e.target.value })} placeholder="CGPA 3.6 / 4.0" />
                        </label>
                        <label className="field">
                          <span>Notes</span>
                          <input className="input" value={row.notes} onChange={(e) => updateRow(step, row.id, { notes: e.target.value })} placeholder="Final year project, honours, relevant coursework" />
                        </label>
                      </>
                    )}

                    {step === 'skills' && (
                      <div className="rb-row">
                        <label className="field">
                          <span>Group</span>
                          <input className="input" value={row.category} onChange={(e) => updateRow(step, row.id, { category: e.target.value })} placeholder="Languages" />
                        </label>
                        <label className="field">
                          <span>Skills (comma separated)</span>
                          <input className="input" value={row.items} onChange={(e) => updateRow(step, row.id, { items: e.target.value })} placeholder="JavaScript, TypeScript, SQL" />
                        </label>
                      </div>
                    )}

                    {step === 'projects' && (
                      <>
                        <div className="rb-row">
                          <label className="field">
                            <span>Project name</span>
                            <input className="input" value={row.name} onChange={(e) => updateRow(step, row.id, { name: e.target.value })} />
                          </label>
                          <label className="field">
                            <span>Link</span>
                            <input className="input" value={row.link} onChange={(e) => updateRow(step, row.id, { link: e.target.value })} placeholder="github.com/you/project" />
                          </label>
                        </div>
                        <label className="field">
                          <span>Description</span>
                          <input className="input" value={row.description} onChange={(e) => updateRow(step, row.id, { description: e.target.value })} />
                        </label>
                        <div className="rb-bullets">
                          <span className="rb-bullets-label">Highlights</span>
                          {(row.bullets || []).map((b, i) => (
                            <div key={i} className="rb-bullet">
                              <input className="input" value={b} onChange={(e) => setBullet(step, row.id, i, e.target.value)} />
                              <button type="button" onClick={() => removeBullet(step, row.id, i)} aria-label="Remove bullet">
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ))}
                          <button type="button" className="rb-add-bullet" onClick={() => addBullet(step, row.id)}>
                            <Plus size={14} /> Add highlight
                          </button>
                        </div>
                      </>
                    )}

                    {step === 'certifications' && (
                      <div className="rb-row rb-row-3">
                        <label className="field">
                          <span>Certificate</span>
                          <input className="input" value={row.name} onChange={(e) => updateRow(step, row.id, { name: e.target.value })} />
                        </label>
                        <label className="field">
                          <span>Issuer</span>
                          <input className="input" value={row.issuer} onChange={(e) => updateRow(step, row.id, { issuer: e.target.value })} />
                        </label>
                        <label className="field">
                          <span>Year</span>
                          <input className="input" value={row.year} onChange={(e) => updateRow(step, row.id, { year: e.target.value })} />
                        </label>
                      </div>
                    )}

                    {step === 'languages' && (
                      <div className="rb-row">
                        <label className="field">
                          <span>Language</span>
                          <input className="input" value={row.name} onChange={(e) => updateRow(step, row.id, { name: e.target.value })} />
                        </label>
                        <label className="field">
                          <span>Level</span>
                          <select className="select" value={row.level} onChange={(e) => updateRow(step, row.id, { level: e.target.value })}>
                            <option value="">Choose</option>
                            <option>Native</option>
                            <option>Fluent</option>
                            <option>Professional</option>
                            <option>Intermediate</option>
                            <option>Basic</option>
                          </select>
                        </label>
                      </div>
                    )}

                    {step === 'achievements' && (
                      <label className="field">
                        <span>Achievement</span>
                        <input className="input" value={row.text} onChange={(e) => updateRow(step, row.id, { text: e.target.value })} placeholder="Runner-up, National Hackathon 2022" />
                      </label>
                    )}
                  </article>
                ))}
              </div>
            )}

            {step === 'design' && (
              <div className="rb-fields">
                <h3>
                  <LayoutTemplate size={16} /> Template
                </h3>
                <div className="rb-templates">
                  {config.templates.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      className={`rb-template ${safeDesign.template === tpl.id ? 'is-active' : ''}`}
                      onClick={() => applyTemplate(tpl)}
                    >
                      <span className={`rb-template-thumb rb-thumb-${tpl.id}`} style={{ '--tpl': tpl.defaultAccent }} aria-hidden="true">
                        <i /><i /><i /><i />
                      </span>
                      <strong>{tpl.name}</strong>
                      <small>{tpl.best}</small>
                    </button>
                  ))}
                </div>

                <h3>
                  <Type size={16} /> Font
                </h3>
                <div className="rb-fonts">
                  {config.fonts.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      className={`rb-font ${safeDesign.font === f.id ? 'is-active' : ''}`}
                      style={{ fontFamily: f.stack }}
                      onClick={() => setDesign((d) => ({ ...d, font: f.id }))}
                    >
                      <span>{f.name}</span>
                      <small>{f.type}</small>
                    </button>
                  ))}
                </div>

                <h3>
                  <Palette size={16} /> Accent colour
                </h3>
                <div className="rb-accents">
                  {config.accents.map((c) => (
                    <button
                      key={c}
                      type="button"
                      className={`rb-accent ${safeDesign.accent.toLowerCase() === c.toLowerCase() ? 'is-active' : ''}`}
                      style={{ background: c }}
                      onClick={() => setDesign((d) => ({ ...d, accent: c }))}
                      aria-label={`Accent ${c}`}
                    />
                  ))}
                  <label className="rb-accent-custom">
                    <input type="color" value={safeDesign.accent} onChange={(e) => setDesign((d) => ({ ...d, accent: e.target.value }))} />
                    Custom
                  </label>
                </div>

                <h3>Typography &amp; spacing</h3>
                <div className="rb-sliders">
                  <label>
                    <span>Text size <strong>{safeDesign.fontSize}px</strong></span>
                    <input type="range" min="9" max="13" step="0.5" value={safeDesign.fontSize} onChange={(e) => setDesign((d) => ({ ...d, fontSize: Number(e.target.value) }))} />
                  </label>
                  <label>
                    <span>Line height <strong>{safeDesign.lineHeight}</strong></span>
                    <input type="range" min="1.25" max="1.85" step="0.05" value={safeDesign.lineHeight} onChange={(e) => setDesign((d) => ({ ...d, lineHeight: Number(e.target.value) }))} />
                  </label>
                  <label>
                    <span>Section spacing <strong>{safeDesign.sectionGap}px</strong></span>
                    <input type="range" min="8" max="30" step="1" value={safeDesign.sectionGap} onChange={(e) => setDesign((d) => ({ ...d, sectionGap: Number(e.target.value) }))} />
                  </label>
                  <label>
                    <span>Paper size</span>
                    <select className="select" value={safeDesign.paper} onChange={(e) => setDesign((d) => ({ ...d, paper: e.target.value }))}>
                      <option value="a4">A4</option>
                      <option value="letter">US Letter</option>
                    </select>
                  </label>
                </div>

                <h3>Section order</h3>
                <ul className="rb-order">
                  {safeDesign.sectionOrder.map((key, index) => (
                    <li key={key}>
                      <span>{SECTION_LABELS[key]}</span>
                      <div>
                        <button type="button" onClick={() => moveSection(index, -1)} disabled={index === 0} aria-label={`Move ${SECTION_LABELS[key]} up`}>
                          <ChevronUp size={15} />
                        </button>
                        <button type="button" onClick={() => moveSection(index, 1)} disabled={index === safeDesign.sectionOrder.length - 1} aria-label={`Move ${SECTION_LABELS[key]} down`}>
                          <ChevronDown size={15} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="rb-checks">
            <div className="rb-checks-head">
              <strong>Resume health</strong>
              <span>{passed} / {checks.length}</span>
            </div>
            <div className="rb-checks-track">
              <span style={{ width: `${(passed / checks.length) * 100}%` }} />
            </div>
            <ul>
              {checks.map((c) => (
                <li key={c.text} className={c.ok ? 'is-ok' : ''}>
                  {c.ok ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
                  {c.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rb-preview">
          <div className="rb-preview-inner">
            <ResumePreview ref={previewRef} resume={safe} design={safeDesign} />
          </div>
        </div>
      </div>

      {createPortal(
        <div className="rb-print-root" aria-hidden="true">
          <style>{`@page { size: ${safeDesign.paper === 'letter' ? 'Letter' : 'A4'}; margin: 0; }`}</style>
          <ResumePreview resume={safe} design={safeDesign} />
        </div>,
        document.body
      )}
    </div>
  )
}
