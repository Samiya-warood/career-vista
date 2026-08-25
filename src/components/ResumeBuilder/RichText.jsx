import { useEffect, useRef } from 'react'
import { Bold, Italic, Underline, List, Link2, RemoveFormatting } from 'lucide-react'
import './RichText.css'

const TOOLS = [
  { cmd: 'bold', icon: Bold, label: 'Bold' },
  { cmd: 'italic', icon: Italic, label: 'Italic' },
  { cmd: 'underline', icon: Underline, label: 'Underline' },
  { cmd: 'insertUnorderedList', icon: List, label: 'Bullet list' },
]

export default function RichText({ value, onChange, placeholder, minHeight = 96, id }) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (node && node.innerHTML !== (value || '')) {
      node.innerHTML = value || ''
    }
  }, [value])

  function run(cmd) {
    ref.current?.focus()
    document.execCommand(cmd, false, null)
    onChange(ref.current.innerHTML)
  }

  function addLink() {
    const url = window.prompt('Link address (https://...)')
    if (!url) return
    ref.current?.focus()
    document.execCommand('createLink', false, url)
    onChange(ref.current.innerHTML)
  }

  function clearFormatting() {
    ref.current?.focus()
    document.execCommand('removeFormat', false, null)
    document.execCommand('unlink', false, null)
    onChange(ref.current.innerHTML)
  }

  function onPaste(event) {
    event.preventDefault()
    const text = event.clipboardData.getData('text/plain')
    document.execCommand('insertText', false, text)
  }

  const isEmpty = !value || value === '<br>' || value.replace(/<[^>]*>/g, '').trim() === ''

  return (
    <div className="richtext">
      <div className="richtext-toolbar" role="toolbar" aria-label="Text formatting">
        {TOOLS.map((tool) => {
          const Icon = tool.icon
          return (
            <button key={tool.cmd} type="button" onClick={() => run(tool.cmd)} title={tool.label} aria-label={tool.label}>
              <Icon size={14} />
            </button>
          )
        })}
        <button type="button" onClick={addLink} title="Insert link" aria-label="Insert link">
          <Link2 size={14} />
        </button>
        <button type="button" onClick={clearFormatting} title="Clear formatting" aria-label="Clear formatting">
          <RemoveFormatting size={14} />
        </button>
      </div>

      <div className="richtext-surface" style={{ minHeight }}>
        {isEmpty && <span className="richtext-placeholder">{placeholder}</span>}
        <div
          id={id}
          ref={ref}
          className="richtext-input"
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          aria-label={placeholder}
          onInput={(event) => onChange(event.currentTarget.innerHTML)}
          onBlur={(event) => onChange(event.currentTarget.innerHTML)}
          onPaste={onPaste}
        />
      </div>
    </div>
  )
}
