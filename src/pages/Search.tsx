import { Link, useSearchParams } from 'react-router-dom'
import FilterBar, { FilterValues } from '../components/FilterBar'
import SmokeCard from '../components/SmokeCard'
import { agentNames, mapNames } from '../data/lookup'
import { maps } from '../data/maps'
import { filterSmokes, smokes } from '../data/smokes'
import { useLearned } from '../hooks'

export default function Search() {
  const [params, setParams] = useSearchParams()
  const { learned } = useLearned()
  const values: FilterValues = {
    q: params.get('q') ?? '',
    agent: params.get('agent') ?? 'all',
    site: params.get('site') ?? 'all',
    difficulty: params.get('difficulty') ?? 'all',
    map: params.get('map') ?? 'all',
    side: params.get('side') ?? 'all',
  }
  const results = filterSmokes(smokes, { ...values, side: values.side as 'all' }, mapNames, agentNames)

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (!value || value === 'all') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  return (
    <div className="wrap">
      <h1>Search smokes</h1>
      <FilterBar
        values={values}
        sites={['A', 'B', 'C', 'Mid']}
        maps={maps.map((m) => ({ id: m.id, name: m.name }))}
        showSide
        count={results.length}
        onChange={update}
        onReset={() => setParams(new URLSearchParams(), { replace: true })}
      />
      <div className="list">
        {results.map((s) => (
          <Link key={s.id} to={`/maps/${s.mapId}?side=${s.side}&smoke=${s.id}`} className="scard-link">
            <SmokeCard smoke={s} showMap learned={learned.includes(s.id)} />
          </Link>
        ))}
      </div>
      {results.length === 0 && <p className="empty-msg">Nothing matches. Check the spelling or clear a filter.</p>}
    </div>
  )
}
