import { Link } from 'react-router-dom'
import MapBoard from '../components/MapBoard'
import { maps } from '../data/maps'
import { smokes } from '../data/smokes'

export default function Maps() {
  return (
    <div className="wrap">
      <h1>Choose a map</h1>
      <p className="lead">Each map has attack and defence smoke guides.</p>
      <div className="grid maps-grid">
        {maps.map((m) => {
          const list = smokes.filter((s) => s.mapId === m.id && s.side === 'attack')
          return (
            <Link key={m.id} to={`/maps/${m.id}`} className="map-card">
              <div className="thumb" aria-hidden="true">
                <MapBoard map={m} smokes={list} side="attack" selectedId={null} onSelect={() => undefined} />
              </div>
              <strong>{m.name}</strong>
              <span>{m.blurb}</span>
              <em>Sites: {m.sites.join(', ')}</em>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
