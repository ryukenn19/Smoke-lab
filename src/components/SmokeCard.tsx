import type { Smoke } from '../types'
import { getAgent } from '../data/agents'
import { getMap } from '../data/maps'
import { levels } from './SmokePanel'

interface Props {
  smoke: Smoke
  active?: boolean
  learned?: boolean
  showMap?: boolean
  onClick?: () => void
}

export default function SmokeCard({ smoke, active, learned, showMap, onClick }: Props) {
  const agent = getAgent(smoke.agentId)
  const content = (
    <>
      <span className="dotc" style={{ background: agent?.color }} aria-hidden="true" />
      <span className="card-main">
        <strong>{smoke.title}</strong>
        <span className="sub">
          {showMap ? `${getMap(smoke.mapId)?.name}, ` : ''}
          {agent?.name}, {smoke.side === 'attack' ? 'Attack' : 'Defence'}, {smoke.site === 'Mid' ? 'Mid' : `${smoke.site} Site`}
        </span>
      </span>
      <span className="lvl">{learned ? 'Learned' : levels[smoke.difficulty]}</span>
    </>
  )
  return onClick ? (
    <button className={active ? 'scard active' : 'scard'} onClick={onClick} aria-pressed={active}>
      {content}
    </button>
  ) : (
    <div className="scard">{content}</div>
  )
}
