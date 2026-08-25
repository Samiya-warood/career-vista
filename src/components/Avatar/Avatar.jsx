import './Avatar.css'

export function initialsFrom(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return 'CP'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export default function Avatar({ name = 'Guest', src, size = 44, accent = '#5B38E8', rounded = true }) {
  const style = {
    width: size,
    height: size,
    borderRadius: rounded ? '50%' : '18px',
    fontSize: Math.max(11, Math.round(size * 0.36)),
    background: `linear-gradient(135deg, ${accent}, ${accent}CC)`,
  }

  if (src) {
    return (
      <img
        className="avatar avatar-image"
        src={src}
        alt={name}
        loading="lazy"
        style={{ width: size, height: size, borderRadius: rounded ? '50%' : '18px' }}
      />
    )
  }

  return (
    <span className="avatar" style={style} aria-hidden="true">
      {initialsFrom(name)}
    </span>
  )
}
