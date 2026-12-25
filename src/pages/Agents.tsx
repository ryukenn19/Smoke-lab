import { Link } from 'react-router-dom'
import { agents } from '../data/agents'
import { smokes } from '../data/smokes'

export default function Agents() {
  return (
    <div className="wrap">
      <h1>Choose an agent</h1>
      <p className="lead">Controllers are the agents whose job is to place smokes.</p>
      <div className="grid">
        {agents.map((a) => (
          <Link key={a.id} to={`/agents/${a.id}`} className="tile" style={{ borderTopColor: a.color }}>
            <strong>{a.name}</strong>
            <span className="sub">{a.smokeAbility}</span>
            <span>{a.summary}</span>
            <em>{smokes.filter((s) => s.agentId === a.id).length} smoke guides</em>
          </Link>
        ))}
      </div>
    </div>
  )
}
