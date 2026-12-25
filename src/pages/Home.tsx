import { useState } from 'react'
import { Link } from 'react-router-dom'
import MapBoard from '../components/MapBoard'
import { maps, getMap } from '../data/maps'
import { agents } from '../data/agents'
import { smokes } from '../data/smokes'
import type { Side } from '../types'

export default function Home() {
  const map = getMap('ascent')!
  const [side, setSide] = useState<Side>('attack')
  const list = smokes.filter((s) => s.mapId === 'ascent' && s.side === side)
  const [sel, setSel] = useState<string | null>(null)
  const chosen = list.find((s) => s.id === sel)

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Throw smokes that block the right thing.</h1>
          <p className="lead">
            Pick a map, choose attack or defence, and see exactly where each controller smoke lands and where to throw it from.
          </p>
          <div className="actions">
            <Link className="btn primary" to="/maps">Choose a map</Link>
            <Link className="btn" to="/learn">New here? Start with the basics</Link>
          </div>
        </div>
        <div className="hero-demo">
          <div className="seg" role="group" aria-label="Demo side">
            <button className={side === 'attack' ? 'on' : ''} aria-pressed={side === 'attack'} onClick={() => { setSide('attack'); setSel(null) }}>Attack</button>
            <button className={side === 'defence' ? 'on' : ''} aria-pressed={side === 'defence'} onClick={() => { setSide('defence'); setSel(null) }}>Defence</button>
          </div>
          <MapBoard map={map} smokes={list} side={side} selectedId={sel} onSelect={setSel} />
          <p className="demo-cap" aria-live="polite">
            {chosen ? <><strong>{chosen.title}:</strong> {chosen.purpose}</> : 'Select a marker on Ascent to try it.'}
          </p>
        </div>
      </section>

      <section className="wrap">
        <h2>Maps</h2>
        <div className="grid">
          {maps.map((m) => (
            <Link key={m.id} to={`/maps/${m.id}`} className="tile">
              <strong>{m.name}</strong>
              <span>{m.blurb}</span>
              <em>{smokes.filter((s) => s.mapId === m.id).length} smokes</em>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap">
        <h2>Controllers</h2>
        <div className="grid agents-grid">
          {agents.map((a) => (
            <Link key={a.id} to={`/agents/${a.id}`} className="tile" style={{ borderTopColor: a.color }}>
              <strong>{a.name}</strong>
              <span>{a.smokeAbility}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
