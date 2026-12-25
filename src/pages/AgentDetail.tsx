import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import SmokeCard from '../components/SmokeCard'
import { getAgent } from '../data/agents'
import { maps } from '../data/maps'
import { smokes } from '../data/smokes'
import { useLearned } from '../hooks'
import NotFound from './NotFound'

export default function AgentDetail() {
  const { agentId } = useParams()
  const agent = getAgent(agentId)
  const [mapId, setMapId] = useState('all')
  const [side, setSide] = useState('all')
  const { learned } = useLearned()
  if (!agent) return <NotFound />

  const list = smokes.filter((s) => s.agentId === agent.id && (mapId === 'all' || s.mapId === mapId) && (side === 'all' || s.side === side))

  return (
    <div className="wrap">
      <p className="crumbs"><Link to="/agents">Agents</Link> / {agent.name}</p>
      <h1 style={{ borderBottom: `6px solid ${agent.color}`, display: 'inline-block' }}>{agent.name}</h1>
      <p className="lead">{agent.smokeAbility}. {agent.summary}</p>

      <div className="cols">
        <section>
          <h2>How it works</h2>
          <ul>{agent.howItWorks.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
        <section>
          <h2>Strengths</h2>
          <ul>{agent.strengths.map((t) => <li key={t}>{t}</li>)}</ul>
          <h2>Watch out for</h2>
          <ul>{agent.weaknesses.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
        <section>
          <h2>Tips</h2>
          <ul>{agent.tips.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
      </div>

      <h2>{agent.name} smoke guides</h2>
      <div className="filters">
        <label className="field">
          <span>Map</span>
          <select value={mapId} onChange={(e) => setMapId(e.target.value)}>
            <option value="all">All maps</option>
            {maps.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Side</span>
          <select value={side} onChange={(e) => setSide(e.target.value)}>
            <option value="all">Both</option>
            <option value="attack">Attack</option>
            <option value="defence">Defence</option>
          </select>
        </label>
      </div>
      <div className="list">
        {list.map((s) => (
          <Link key={s.id} to={`/maps/${s.mapId}?side=${s.side}&smoke=${s.id}`} className="scard-link">
            <SmokeCard smoke={s} showMap learned={learned.includes(s.id)} />
          </Link>
        ))}
        {list.length === 0 && <p className="empty-msg">No guides for this combination yet. Try another map or side.</p>}
      </div>
    </div>
  )
}
