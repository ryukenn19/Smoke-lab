export type Side = 'attack' | 'defence'
export type Difficulty = 1 | 2 | 3

export interface Zone {
  name: string
  x: number
  y: number
  w: number
  h: number
  kind: 'site' | 'area' | 'spawn'
}

export interface GameMap {
  id: string
  name: string
  blurb: string
  sites: string[]
  zones: Zone[]
}

export interface Agent {
  id: string
  name: string
  color: string
  smokeAbility: string
  summary: string
  howItWorks: string[]
  strengths: string[]
  weaknesses: string[]
  tips: string[]
}

export interface Smoke {
  id: string
  mapId: string
  side: Side
  agentId: string
  title: string
  site: string
  x: number
  y: number
  r: number
  fromX: number
  fromY: number
  fromLabel: string
  purpose: string
  steps: string[]
  difficulty: Difficulty
  tags: string[]
}

export interface Lesson {
  id: string
  title: string
  body: string[]
}

export interface QuizQuestion {
  q: string
  options: string[]
  answer: number
  why: string
}
