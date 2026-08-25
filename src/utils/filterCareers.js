export const SALARY_RANGES = [
  { id: 'all', label: 'Any salary', min: 0, max: Infinity },
  { id: 'under-80', label: 'Under 80,000', min: 0, max: 80000 },
  { id: '80-150', label: '80,000 - 150,000', min: 80000, max: 150000 },
  { id: '150-250', label: '150,000 - 250,000', min: 150000, max: 250000 },
  { id: 'above-250', label: 'Above 250,000', min: 250000, max: Infinity },
]

export const EDUCATION_LEVELS = [
  "Bachelor's Degree",
  "Master's or PhD",
  'Professional Degree',
  'Professional Certification',
]

export const DEMAND_LEVELS = ['Very High', 'High', 'Medium']

export const DEFAULT_FILTERS = {
  search: '',
  industry: 'all',
  education: 'all',
  salary: 'all',
  demand: 'all',
  sort: 'popular',
}

function matchesSearch(career, term) {
  if (!term) return true
  const needle = term.trim().toLowerCase()
  if (!needle) return true
  const haystack = [
    career.title,
    career.industry,
    career.description,
    career.education,
    ...(career.skills || []),
    ...(career.jobRoles || []),
  ]
    .join(' ')
    .toLowerCase()
  return haystack.includes(needle)
}

function matchesSalary(career, rangeId) {
  if (!rangeId || rangeId === 'all') return true
  const range = SALARY_RANGES.find((r) => r.id === rangeId)
  if (!range) return true
  const min = career.salary?.min ?? 0
  const max = career.salary?.max ?? 0
  return max >= range.min && min <= range.max
}

export function filterCareers(careers, filters = {}) {
  const active = { ...DEFAULT_FILTERS, ...filters }
  return careers.filter((career) => {
    if (!matchesSearch(career, active.search)) return false
    if (active.industry !== 'all' && career.industry !== active.industry) return false
    if (active.education !== 'all' && career.education !== active.education) return false
    if (active.demand !== 'all' && career.demand !== active.demand) return false
    if (!matchesSalary(career, active.salary)) return false
    return true
  })
}

export function countActiveFilters(filters = {}) {
  const active = { ...DEFAULT_FILTERS, ...filters }
  let count = 0
  if (active.search.trim()) count += 1
  if (active.industry !== 'all') count += 1
  if (active.education !== 'all') count += 1
  if (active.salary !== 'all') count += 1
  if (active.demand !== 'all') count += 1
  return count
}

export default filterCareers
