import { Search, SlidersHorizontal, RotateCcw, X, Check } from 'lucide-react'
import { SALARY_RANGES, EDUCATION_LEVELS, DEMAND_LEVELS, countActiveFilters } from '../../utils/filterCareers'
import { SORT_OPTIONS } from '../../utils/sortCareers'
import './CareerFilter.css'

export default function CareerFilter({
  filters,
  industries = [],
  onChange,
  onReset,
  onApply,
  resultCount = 0,
  open = false,
  onClose,
}) {
  const activeCount = countActiveFilters(filters)

  function update(patch) {
    onChange({ ...filters, ...patch })
  }

  return (
    <>
      <div className={`filter-scrim ${open ? 'is-open' : ''}`} onClick={onClose} />

      <aside className={`career-filter ${open ? 'is-open' : ''}`} aria-label="Career filters">
        <div className="filter-head">
          <div>
            <h2>
              <SlidersHorizontal size={17} />
              Filter Careers
            </h2>
            <span>{resultCount} matching careers</span>
          </div>
          <button type="button" className="filter-close" onClick={onClose} aria-label="Close filters">
            <X size={18} />
          </button>
        </div>

        <div className="filter-body">
          <div className="filter-group">
            <label htmlFor="filter-search">Search</label>
            <div className="filter-search">
              <Search size={16} aria-hidden="true" />
              <input
                id="filter-search"
                type="search"
                value={filters.search}
                placeholder="Title, industry or skill"
                onChange={(event) => update({ search: event.target.value })}
              />
            </div>
          </div>

          <div className="filter-group">
            <label htmlFor="filter-industry">Industry</label>
            <select
              id="filter-industry"
              className="select"
              value={filters.industry}
              onChange={(event) => update({ industry: event.target.value })}
            >
              <option value="all">All industries</option>
              {industries.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="filter-education">Education Level</label>
            <select
              id="filter-education"
              className="select"
              value={filters.education}
              onChange={(event) => update({ education: event.target.value })}
            >
              <option value="all">Any level</option>
              {EDUCATION_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <span className="filter-legend">Salary Range (PKR / month)</span>
            <div className="filter-options" role="radiogroup" aria-label="Salary range">
              {SALARY_RANGES.map((range) => (
                <button
                  key={range.id}
                  type="button"
                  role="radio"
                  aria-checked={filters.salary === range.id}
                  className={`filter-chip ${filters.salary === range.id ? 'is-active' : ''}`}
                  onClick={() => update({ salary: range.id })}
                >
                  {filters.salary === range.id && <Check size={13} />}
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-legend">Demand</span>
            <div className="filter-options" role="radiogroup" aria-label="Demand level">
              <button
                type="button"
                role="radio"
                aria-checked={filters.demand === 'all'}
                className={`filter-chip ${filters.demand === 'all' ? 'is-active' : ''}`}
                onClick={() => update({ demand: 'all' })}
              >
                {filters.demand === 'all' && <Check size={13} />}
                Any
              </button>
              {DEMAND_LEVELS.map((level) => (
                <button
                  key={level}
                  type="button"
                  role="radio"
                  aria-checked={filters.demand === level}
                  className={`filter-chip ${filters.demand === level ? 'is-active' : ''}`}
                  onClick={() => update({ demand: level })}
                >
                  {filters.demand === level && <Check size={13} />}
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label htmlFor="filter-sort">Sort By</label>
            <select
              id="filter-sort"
              className="select"
              value={filters.sort}
              onChange={(event) => update({ sort: event.target.value })}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="filter-foot">
          <button type="button" className="btn btn-primary btn-block" onClick={onApply}>
            Apply Filters{activeCount > 0 ? ` (${activeCount})` : ''}
          </button>
          <button type="button" className="btn btn-ghost btn-block" onClick={onReset} disabled={activeCount === 0}>
            <RotateCcw size={15} />
            Reset Filters
          </button>
        </div>
      </aside>
    </>
  )
}
