import { createZip } from './zip'

const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'

function esc(text) {
  return String(text == null ? '' : text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function stripHtml(html) {
  return String(html || '')
    .replace(/<\s*br\s*\/?>/gi, ' ')
    .replace(/<\/(p|div|li)>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim()
}

const hex = (color) => String(color || '#000000').replace('#', '').toUpperCase()

/** run properties: size is in points, converted to half-points */
function run(text, { bold, size = 10.5, color = '000000', italic, caps } = {}) {
  if (!text) return ''
  const props = [
    bold ? '<w:b/>' : '',
    italic ? '<w:i/>' : '',
    caps ? '<w:caps/>' : '',
    `<w:color w:val="${color}"/>`,
    `<w:sz w:val="${Math.round(size * 2)}"/>`,
  ].join('')
  return `<w:r><w:rPr>${props}</w:rPr><w:t xml:space="preserve">${esc(text)}</w:t></w:r>`
}

function para(runs, { after = 60, before = 0, align, border, indent } = {}) {
  const props = [
    '<w:pPr>',
    `<w:spacing w:before="${before}" w:after="${after}"/>`,
    align ? `<w:jc w:val="${align}"/>` : '',
    indent ? `<w:ind w:left="${indent}" w:hanging="180"/>` : '',
    border ? `<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="2" w:color="${border}"/></w:pBdr>` : '',
    '</w:pPr>',
  ].join('')
  return `<w:p>${props}${runs}</w:p>`
}

export function buildResumeDocx(resume, design) {
  const accent = hex(design.accent)
  const ink = '16181D'
  const muted = '5A6270'
  const base = design.fontSize || 10.5

  const p = resume.profile || {}
  const body = []

  // ---- header ----
  body.push(para(run(p.name || 'Your Name', { bold: true, size: base * 2.2, color: accent }), { after: 40 }))
  if (p.title) body.push(para(run(p.title, { size: base * 1.15, color: muted }), { after: 60 }))

  const contact = [p.email, p.phone, p.location, p.website, p.linkedin].filter(Boolean).join('  |  ')
  if (contact) body.push(para(run(contact, { size: base * 0.95, color: muted }), { after: 160, border: accent }))

  const heading = (text) =>
    body.push(
      para(run(text, { bold: true, caps: true, size: base * 1.02, color: accent }), {
        before: 160,
        after: 80,
        border: 'D9DCE3',
      })
    )

  const entryHead = (left, right) =>
    body.push(
      para(
        run(left, { bold: true, size: base * 1.05, color: ink }) +
          (right ? run('\t' + right, { size: base * 0.9, color: muted }) : ''),
        { after: 20 }
      )
    )

  const entrySub = (text) => text && body.push(para(run(text, { size: base * 0.97, color: muted }), { after: 40 }))
  const bullet = (text) =>
    text && body.push(para(run('•  ' + text, { size: base, color: ink }), { after: 30, indent: 260 }))

  // ---- summary ----
  const summary = stripHtml(p.summary)
  if (summary) {
    heading('Professional Summary')
    body.push(para(run(summary, { size: base, color: ink }), { after: 80 }))
  }

  const dates = (start, end, current) => {
    const to = current ? 'Present' : end
    return start && to ? `${start} – ${to}` : start || to || ''
  }

  const BLOCKS = {
    experience: () => {
      if (!resume.experience?.length) return
      heading('Experience')
      resume.experience.forEach((e) => {
        entryHead(e.role || 'Role', dates(e.start, e.end, e.current))
        entrySub([e.company, e.location].filter(Boolean).join(' — '))
        ;(e.bullets || []).filter(Boolean).forEach(bullet)
      })
    },
    education: () => {
      if (!resume.education?.length) return
      heading('Education')
      resume.education.forEach((e) => {
        entryHead(e.degree || 'Degree', dates(e.start, e.end, false))
        entrySub([e.institution, e.location].filter(Boolean).join(' — '))
        if (e.grade) body.push(para(run(e.grade, { size: base * 0.95, color: muted }), { after: 20 }))
        if (e.notes) body.push(para(run(e.notes, { size: base * 0.95, color: muted }), { after: 40 }))
      })
    },
    projects: () => {
      if (!resume.projects?.length) return
      heading('Projects')
      resume.projects.forEach((e) => {
        entryHead(e.name || 'Project', e.link || '')
        entrySub(e.description)
        ;(e.bullets || []).filter(Boolean).forEach(bullet)
      })
    },
    skills: () => {
      if (!resume.skills?.length) return
      heading('Skills')
      resume.skills.forEach((g) => {
        body.push(
          para(
            (g.category ? run(g.category + ': ', { bold: true, size: base, color: ink }) : '') +
              run(g.items || '', { size: base, color: ink }),
            { after: 40 }
          )
        )
      })
    },
    certifications: () => {
      if (!resume.certifications?.length) return
      heading('Certifications')
      resume.certifications.forEach((c) => {
        body.push(
          para(
            run(c.name || '', { bold: true, size: base, color: ink }) +
              run([c.issuer, c.year].filter(Boolean).join(' · ') ? ' — ' + [c.issuer, c.year].filter(Boolean).join(' · ') : '', {
                size: base * 0.95,
                color: muted,
              }),
            { after: 40 }
          )
        )
      })
    },
    languages: () => {
      if (!resume.languages?.length) return
      heading('Languages')
      const line = resume.languages.map((l) => [l.name, l.level].filter(Boolean).join(' — ')).join('   |   ')
      body.push(para(run(line, { size: base, color: ink }), { after: 40 }))
    },
    achievements: () => {
      if (!resume.achievements?.length) return
      heading('Achievements')
      resume.achievements.forEach((a) => bullet(a.text))
    },
  }

  ;(design.sectionOrder || Object.keys(BLOCKS)).forEach((key) => BLOCKS[key] && BLOCKS[key]())

  const pageWidth = design.paper === 'letter' ? 12240 : 11906
  const pageHeight = design.paper === 'letter' ? 15840 : 16838

  const document = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="${W}"><w:body>${body.join('')}<w:sectPr><w:pgSz w:w="${pageWidth}" w:h="${pageHeight}"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr></w:body></w:document>`

  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`

  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`

  return createZip([
    { name: '[Content_Types].xml', content: contentTypes },
    { name: '_rels/.rels', content: rels },
    { name: 'word/document.xml', content: document },
  ])
}

export function downloadResumeDocx(resume, design) {
  const bytes = buildResumeDocx(resume, design)
  const blob = new Blob([bytes], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${(resume.profile?.name || 'resume').toLowerCase().replace(/\s+/g, '-')}.docx`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export default downloadResumeDocx
