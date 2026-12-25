import { Link } from 'react-router-dom'
import type { Smoke } from '../types'
import { getAgent } from '../data/agents'
import { getMap } from '../data/maps'

export const levels = ['', 'Easy', 'Medium', 'Hard']

interface Props {
  smoke: Smoke | undefined
  learned: boolean
  onToggleLearned: (id: string) => void
  onClose: () => void
}

export default function SmokePanel({ smoke, learned, onToggleLearned, onClose }: Props) {
  if (!smoke) {
    return (
      <aside className="panel empty" aria-live="polite">
        <h2>Pick a smoke</h2>
        <p>Select a coloured marker on the map or a card in the list to see where to stand and what it blocks.</p>
      </aside>
    )
  }
  const agent = getAgent(smoke.agentId)
  const map = getMap(smoke.mapId)
  return (
    <aside className="panel" aria-live="polite">
      <div className="panel-head">
        <span className="badge" style={{ background: agent?.color }}>{agent?.name}</span>
        <button className="ghost" onClick={onClose} aria-label="Close smoke details">Close</button>
      </div>
      <h2>{smoke.title}</h2>
      <p className="meta">
        {map?.name}, {smoke.side === 'attack' ? 'Attack' : 'Defence'}, {smoke.site === 'Mid' ? 'Mid' : `${smoke.site} Site`}. {agent?.smokeAbility}. {levels[smoke.difficulty]}.
      </p>
      <p>{smoke.purpose}</p>
      <h3>Throw from</h3>
      <p>{smoke.fromLabel}</p>
      <h3>Steps</h3>
      <ol>
        {smoke.steps.map((st) => (
          <li key={st}>{st}</li>
        ))}
      </ol>
      <ul className="tags">
        {smoke.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p className="note">The map is schematic. Confirm the exact crosshair line in the Practice Range.</p>
      <label className="check">
        <input type="checkbox" checked={learned} onChange={() => onToggleLearned(smoke.id)} /> I have learned this smoke
      </label>
      <Link className="link" to={`/agents/${smoke.agentId}`}>Read the {agent?.name} guide</Link>
    </aside>
  )
}
