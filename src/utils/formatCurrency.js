export function formatNumber(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return '-'
  return Number(value).toLocaleString('en-US')
}

export function formatCompact(value) {
  const n = Number(value)
  if (Number.isNaN(n)) return '-'
  if (n >= 1000000) return (n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1) + 'M'
  if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'K'
  return String(n)
}

export function formatCurrency(amount, currency = 'PKR') {
  return currency + ' ' + formatNumber(amount)
}

export function formatSalaryRange(salary) {
  if (!salary) return 'Not specified'
  const currency = salary.currency || 'PKR'
  return currency + ' ' + formatCompact(salary.min) + ' - ' + formatCompact(salary.max)
}

export function formatSalaryFull(salary) {
  if (!salary) return 'Not specified'
  const currency = salary.currency || 'PKR'
  const period = salary.period ? ' / ' + salary.period : ''
  return currency + ' ' + formatNumber(salary.min) + ' - ' + formatNumber(salary.max) + period
}

export default formatCurrency
