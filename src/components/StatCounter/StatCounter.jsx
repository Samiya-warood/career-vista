import { useCountUp } from '../../hooks/useCountUp'
import './StatCounter.css'

export default function StatCounter({ value, suffix = '', label, duration = 1900, decimals = 0 }) {
  const [current, ref] = useCountUp(value, { duration, decimals })

  const display = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toLocaleString('en-US')

  return (
    <div className="stat-card stat-counter" ref={ref}>
      <span className="stat-value">
        <span className="stat-number">{display}</span>
        <span className="stat-suffix">{suffix}</span>
      </span>
      <span className="stat-label">{label}</span>
    </div>
  )
}
