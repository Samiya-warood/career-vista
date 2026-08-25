export const SORT_OPTIONS = [
  { id: 'popular', label: 'Most popular' },
  { id: 'az', label: 'Title: A - Z' },
  { id: 'za', label: 'Title: Z - A' },
  { id: 'salary-high', label: 'Salary: high to low' },
  { id: 'salary-low', label: 'Salary: low to high' },
]

const DEMAND_WEIGHT = { 'Very High': 3, High: 2, Medium: 1, Low: 0 }

export function sortCareers(careers, sortId = 'popular') {
  const list = [...careers]
  switch (sortId) {
    case 'az':
      return list.sort((a, b) => a.title.localeCompare(b.title))
    case 'za':
      return list.sort((a, b) => b.title.localeCompare(a.title))
    case 'salary-high':
      return list.sort((a, b) => (b.salary?.max ?? 0) - (a.salary?.max ?? 0))
    case 'salary-low':
      return list.sort((a, b) => (a.salary?.min ?? 0) - (b.salary?.min ?? 0))
    case 'demand':
      return list.sort((a, b) => (DEMAND_WEIGHT[b.demand] ?? 0) - (DEMAND_WEIGHT[a.demand] ?? 0))
    case 'popular':
    default:
      return list.sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
  }
}

export default sortCareers
