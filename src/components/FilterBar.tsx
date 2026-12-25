import { agents } from '../data/agents'

export interface FilterValues {
  q: string
  agent: string
  site: string
  difficulty: string
  map?: string
  side?: string
}

interface Props {
  values: FilterValues
  sites: string[]
  maps?: { id: string; name: string }[]
  showSide?: boolean
  onChange: (key: keyof FilterValues, value: string) => void
  onReset: () => void
  count: number
}

export default function FilterBar({ values, sites, maps, showSide, onChange, onReset, count }: Props) {
  return (
    <section className="filters" aria-label="Search and filter smokes">
      <label className="field grow">
        <span>Search</span>
        <input type="search" value={values.q} placeholder="Try: heaven, wall, execute" onChange={(e) => onChange('q', e.target.value)} />
      </label>
      {maps && (
        <label className="field">
          <span>Map</span>
          <select value={values.map ?? 'all'} onChange={(e) => onChange('map', e.target.value)}>
            <option value="all">All maps</option>
            {maps.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>
        </label>
      )}
      {showSide && (
        <label className="field">
          <span>Side</span>
          <select value={values.side ?? 'all'} onChange={(e) => onChange('side', e.target.value)}>
            <option value="all">Both</option>
            <option value="attack">Attack</option>
            <option value="defence">Defence</option>
          </select>
        </label>
      )}
      <label className="field">
        <span>Agent</span>
        <select value={values.agent} onChange={(e) => onChange('agent', e.target.value)}>
          <option value="all">All agents</option>
          {agents.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Site</span>
        <select value={values.site} onChange={(e) => onChange('site', e.target.value)}>
          <option value="all">All sites</option>
          {sites.map((s) => (
            <option key={s} value={s}>{s === 'Mid' ? 'Mid' : `${s} Site`}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Difficulty</span>
        <select value={values.difficulty} onChange={(e) => onChange('difficulty', e.target.value)}>
          <option value="all">Any</option>
          <option value="1">Easy</option>
          <option value="2">Medium</option>
          <option value="3">Hard</option>
        </select>
      </label>
      <div className="filter-foot">
        <span aria-live="polite">{count} {count === 1 ? 'smoke' : 'smokes'} shown</span>
        <button className="ghost" onClick={onReset}>Clear filters</button>
      </div>
    </section>
  )
}
