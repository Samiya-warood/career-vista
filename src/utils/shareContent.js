export async function shareContent({ title, text, url }) {
  const shareUrl = url || window.location.href
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url: shareUrl })
      return { ok: true, method: 'share' }
    } catch (error) {
      if (error && error.name === 'AbortError') return { ok: false, method: 'cancelled' }
    }
  }
  try {
    await navigator.clipboard.writeText(shareUrl)
    return { ok: true, method: 'clipboard' }
  } catch {
    return { ok: false, method: 'failed' }
  }
}

export function downloadTextFile(filename, contents) {
  const blob = new Blob([contents], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function resourceToText(resource) {
  const lines = ['Career Vista - Your Guide to the Right Career', '', resource.title.toUpperCase(), '']
  if (resource.description) lines.push(resource.description, '')
  lines.push('Type: ' + resource.type, 'Category: ' + resource.category, '', '----------------------------------------', '')
  ;(resource.body || []).forEach((section) => {
    lines.push(section.heading.toUpperCase(), '')
    if (section.text) lines.push(section.text, '')
    ;(section.points || []).forEach((point) => lines.push('  - ' + point))
    if (section.points) lines.push('')
  })
  lines.push('----------------------------------------', 'careervista.local')
  return lines.join('\n')
}

export default shareContent
