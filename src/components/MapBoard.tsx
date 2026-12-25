import type { KeyboardEvent } from 'react'
import type { GameMap, Side, Smoke } from '../types'
import { getAgent } from '../data/agents'

interface Props {
  map: GameMap
  smokes: Smoke[]
  side: Side
  selectedId: string | null
  onSelect: (id: string | null) => void
}

export default function MapBoard({ map, smokes, side, selectedId, onSelect }: Props) {
  const selected = smokes.find((s) => s.id === selectedId)
  const key = (id: string) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect(id === selectedId ? null : id)
    }
  }

  return (
    <svg className={`board ${side}`} viewBox="0 0 100 100" role="group" aria-label={`${map.name} schematic map, ${side} side`}>
      <defs>
        <radialGradient id="puff">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.85" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.2" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="100" height="100" className="board-bg" onClick={() => onSelect(null)} />
      {map.zones.map((z) => (
        <g key={z.name} className={`zone ${z.kind}`}>
          <rect x={z.x} y={z.y} width={z.w} height={z.h} rx="1.5" />
          <text x={z.x + z.w / 2} y={z.y + z.h / 2} textAnchor="middle" dominantBaseline="middle">
            {z.name}
          </text>
        </g>
      ))}
      {selected && (
        <g className="route" pointerEvents="none">
          <line x1={selected.fromX} y1={selected.fromY} x2={selected.x} y2={selected.y} />
          <circle cx={selected.fromX} cy={selected.fromY} r="1.8" />
          <text x={selected.fromX} y={selected.fromY + 4.6} textAnchor="middle">
            Throw from: {selected.fromLabel}
          </text>
        </g>
      )}
      {smokes.map((s) => {
        const agent = getAgent(s.agentId)
        const isSel = s.id === selectedId
        return (
          <g
            key={s.id}
            className={isSel ? 'marker sel' : 'marker'}
            style={{ color: agent?.color }}
            tabIndex={0}
            role="button"
            aria-pressed={isSel}
            aria-label={`${agent?.name} smoke: ${s.title}`}
            onClick={() => onSelect(isSel ? null : s.id)}
            onKeyDown={key(s.id)}
          >
            <circle cx={s.x} cy={s.y} r={s.r} fill="url(#puff)" />
            <circle cx={s.x} cy={s.y} r={s.r} className="ring" />
            <circle cx={s.x} cy={s.y} r="1.7" className="dot" />
            <text x={s.x} y={s.y} textAnchor="middle" dominantBaseline="central" className="initial">
              {agent?.name[0]}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
