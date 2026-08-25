import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, Briefcase, Building2, GraduationCap, RefreshCcw } from 'lucide-react'
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb'
import CareerFilter from '../../components/CareerFilter/CareerFilter'
import CareerCard from '../../components/CareerCard/CareerCard'
import EmptyState from '../../components/EmptyState/EmptyState'
import { useToast } from '../../components/Toast/Toast'
import { filterCareers, DEFAULT_FILTERS, countActiveFilters } from '../../utils/filterCareers'
import { sortCareers } from '../../utils/sortCareers'
import careers from '../../data/careers.json'
import './CareerBank.css'

const STATS = [
  { icon: Briefcase, value: `${careers.length}`, label: 'Career Profiles' },
  { icon: Building2, value: '10', label: 'Industries' },
  { icon: GraduationCap, value: '4', label: 'Education Paths' },
  { icon: RefreshCcw, value: '2026', label: 'Updated Content' },
]

export default function CareerBank() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    search: searchParams.get('q') || '',
    industry: searchParams.get('industry') || 'all',
  }))
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { notify } = useToast()

  const industries = useMemo(() => [...new Set(careers.map((career) => career.industry))].sort(), [])

  useEffect(() => {
    const queryTerm = searchParams.get('q') || ''
    const queryIndustry = searchParams.get('industry') || 'all'
    setFilters((current) => {
      if (current.search === queryTerm && current.industry === queryIndustry) return current
      return { ...current, search: queryTerm, industry: queryIndustry }
    })
  }, [searchParams])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawerOpen])

  const results = useMemo(() => sortCareers(filterCareers(careers, filters), filters.sort), [filters])
  const activeCount = countActiveFilters(filters)

  function updateFilters(next) {
    setFilters(next)
    const params = {}
    if (next.search.trim()) params.q = next.search.trim()
    if (next.industry !== 'all') params.industry = next.industry
    setSearchParams(params, { replace: true })
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTERS)
    setSearchParams({}, { replace: true })
    notify('Filters cleared', { tone: 'info', description: `Showing all ${careers.length} careers.` })
  }

  function applyFilters() {
    setDrawerOpen(false)
    notify(`${results.length} ${results.length === 1 ? 'career matches' : 'careers match'} your filters`, {
      tone: 'success',
    })
  }

  return (
    <div className="career-bank page-shell">
      <div className="container">
        <Breadcrumb items={[{ label: 'Career Bank' }]} />

        <header className="page-head">
          <span className="eyebrow">
            <Briefcase size={14} />
            {careers.length} detailed profiles
          </span>
          <h1>Career Bank</h1>
          <p>
            Explore careers and discover your next step. Filter by industry, education level, salary and demand to
            narrow the list to what actually fits you.
          </p>
        </header>

        <div className="career-bank-stats">
          {STATS.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="career-bank-stat">
                <span>
                  <Icon size={16} />
                </span>
                <div>
                  <strong>{stat.value}</strong>
                  <small>{stat.label}</small>
                </div>
              </div>
            )
          })}
        </div>

        <div className="career-bank-layout">
          <CareerFilter
            filters={filters}
            industries={industries}
            onChange={updateFilters}
            onReset={resetFilters}
            onApply={applyFilters}
            resultCount={results.length}
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
          />

          <div className="career-bank-results">
            <div className="career-bank-toolbar">
              <button type="button" className="btn btn-secondary btn-sm career-bank-filter-toggle" onClick={() => setDrawerOpen(true)}>
                <SlidersHorizontal size={15} />
                Filters{activeCount > 0 ? ` (${activeCount})` : ''}
              </button>
              <p>
                Showing <strong>{results.length}</strong> of {careers.length} careers
              </p>
            </div>

            {results.length === 0 ? (
              <EmptyState
                title="No careers match those filters"
                message="Try widening the salary range, clearing the industry filter, or searching for a different skill."
                actionLabel="Reset Filters"
                onAction={resetFilters}
              />
            ) : (
              <div className="grid grid-auto">
                {results.map((career) => (
                  <CareerCard key={career.id} career={career} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
