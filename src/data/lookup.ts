import { agents } from './agents'
import { maps } from './maps'

export const mapNames: Record<string, string> = Object.fromEntries(maps.map((m) => [m.id, m.name]))
export const agentNames: Record<string, string> = Object.fromEntries(agents.map((a) => [a.id, a.name]))
