import { useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import FilterBar, { FilterValues } from '../components/FilterBar'
import MapBoard from '../components/MapBoard'
import SmokeCard from '../components/SmokeCard'
import SmokePanel from '../components/SmokePanel'
import { agentNames, mapNames } from '../data/lookup'
import { getMap } from '../data/maps'
import { filterSmokes, smokes } from '../data/smokes'
import { useLearned } from '../hooks'
import type { Side } from '../types'
import NotFound from './NotFound'

export default function MapDetail() {
  const { mapId } = useParams()
  const map = getMap(mapId)
  const [params, setParams] = useSearchParams()
  const { learned, toggle } = useLearned()

  const side: Side = params.get('side') === 'defence' ? 'defence' : 'attack'
  const values: FilterValues = {
    q: params.get('q') ?? '',
    agent: params.get('agent') ?? 'all',
    site: params.get('site') ?? 'all',
    difficulty: params.get('difficulty') ?? 'all',
  }
  const selectedId = params.get('smoke')

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (!value || value === 'all') next.delete(key)
    else next.set(key, value)
    if (key === 'side') next.delete('smoke')
    setParams(next, { replace: true })
  }

  const visible = useMemo(
    () => (map ? filterSmokes(smokes.filter((s) => s.mapId === map.id), { ...values, side }, mapNames, agentNames) : []),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [map, side, values.q, values.agent, values.site, values.difficulty],
  )

  if (!map) return <NotFound />
  const selected = visible.find((s) => s.id === selectedId)

  return (
    <div className="wrap">
      <p className="crumbs"><Link to="/maps">Maps</Link> / {map.name}</p>
      <div className="title-row">
        <h1>{map.name}</h1>
        <div className="seg" role="group" aria-label="Side">
          <button className={side === 'attack' ? 'on attack' : ''} aria-pressed={side === 'attack'} onClick={() => update('side', 'attack')}>Attack</button>
          <button className={side === 'defence' ? 'on defence' : ''} aria-pressed={side === 'defence'} onClick={() => update('side', 'defence')}>Defence</button>
        </div>
      </div>
      <p className="lead">{map.blurb}</p>

      <FilterBar
        values={values}
        sites={map.sites}
        count={visible.length}
        onChange={(k, v) => update(k, v)}
        onReset={() => {
          const next = new URLSearchParams()
          next.set('side', side)
          setParams(next, { replace: true })
        }}
      />

      <div className="detail">
        <div className="detail-map">
          <MapBoard map={map} smokes={visible} side={side} selectedId={selected?.id ?? null} onSelect={(id) => update('smoke', id)} />
          {visible.length === 0 && <p className="empty-msg">No smokes match these filters. Clear a filter to see more.</p>}
        </div>
        <SmokePanel
          smoke={selected}
          learned={selected ? learned.includes(selected.id) : false}
          onToggleLearned={toggle}
          onClose={() => update('smoke', null)}
        />
      </div>

      <h2>All {side === 'attack' ? 'attack' : 'defence'} smokes on {map.name}</h2>
      <div className="list">
        {visible.map((s) => (
          <SmokeCard key={s.id} smoke={s} active={s.id === selected?.id} learned={learned.includes(s.id)} onClick={() => update('smoke', s.id)} />
        ))}
      </div>
    </div>
  )
}
