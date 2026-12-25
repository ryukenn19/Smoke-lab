import type { GameMap } from '../types'

// Schematic layouts drawn for SMOKE LAB. They are NOT Riot's official minimaps.
// Coordinates use a 100 x 100 grid. Attackers start at the bottom, defenders at the top.
export const maps: GameMap[] = [
  {
    id: 'ascent',
    name: 'Ascent',
    blurb: 'Two sites, an open mid and doors that can close. Mid control decides most rounds.',
    sites: ['A', 'B', 'Mid'],
    zones: [
      { name: 'A Site', x: 8, y: 12, w: 28, h: 22, kind: 'site' },
      { name: 'Heaven', x: 38, y: 14, w: 12, h: 10, kind: 'area' },
      { name: 'A Main', x: 8, y: 40, w: 20, h: 28, kind: 'area' },
      { name: 'Mid', x: 38, y: 36, w: 24, h: 28, kind: 'area' },
      { name: 'Market', x: 64, y: 40, w: 14, h: 14, kind: 'area' },
      { name: 'B Main', x: 78, y: 44, w: 16, h: 24, kind: 'area' },
      { name: 'B Site', x: 64, y: 12, w: 28, h: 22, kind: 'site' },
      { name: 'Defender spawn', x: 30, y: 2, w: 40, h: 7, kind: 'spawn' },
      { name: 'Attacker spawn', x: 28, y: 84, w: 44, h: 12, kind: 'spawn' },
    ],
  },
  {
    id: 'bind',
    name: 'Bind',
    blurb: 'Two sites linked by teleporters. No mid, so rotations are fast and loud.',
    sites: ['A', 'B'],
    zones: [
      { name: 'A Site', x: 8, y: 12, w: 28, h: 22, kind: 'site' },
      { name: 'A Short', x: 30, y: 40, w: 14, h: 22, kind: 'area' },
      { name: 'A Lamps', x: 8, y: 40, w: 18, h: 22, kind: 'area' },
      { name: 'Hookah', x: 38, y: 16, w: 12, h: 12, kind: 'area' },
      { name: 'Showers', x: 52, y: 24, w: 12, h: 14, kind: 'area' },
      { name: 'B Site', x: 64, y: 12, w: 28, h: 22, kind: 'site' },
      { name: 'B Long', x: 78, y: 40, w: 16, h: 28, kind: 'area' },
      { name: 'B Elbow', x: 56, y: 44, w: 16, h: 16, kind: 'area' },
      { name: 'Defender spawn', x: 30, y: 2, w: 40, h: 7, kind: 'spawn' },
      { name: 'Attacker spawn', x: 28, y: 84, w: 44, h: 12, kind: 'spawn' },
    ],
  },
  {
    id: 'haven',
    name: 'Haven',
    blurb: 'The only three-site map. Defenders have to stretch, so information wins.',
    sites: ['A', 'B', 'C'],
    zones: [
      { name: 'A Site', x: 4, y: 10, w: 24, h: 22, kind: 'site' },
      { name: 'A Long', x: 4, y: 40, w: 16, h: 30, kind: 'area' },
      { name: 'B Site', x: 38, y: 10, w: 24, h: 22, kind: 'site' },
      { name: 'Window', x: 40, y: 36, w: 20, h: 10, kind: 'area' },
      { name: 'Garage', x: 62, y: 38, w: 12, h: 16, kind: 'area' },
      { name: 'C Site', x: 72, y: 10, w: 24, h: 22, kind: 'site' },
      { name: 'C Long', x: 80, y: 42, w: 16, h: 28, kind: 'area' },
      { name: 'Courtyard', x: 34, y: 52, w: 28, h: 20, kind: 'area' },
      { name: 'Defender spawn', x: 30, y: 2, w: 40, h: 6, kind: 'spawn' },
      { name: 'Attacker spawn', x: 28, y: 84, w: 44, h: 12, kind: 'spawn' },
    ],
  },
  {
    id: 'split',
    name: 'Split',
    blurb: 'Vertical map with ropes, tight mid and strong defender heights.',
    sites: ['A', 'B', 'Mid'],
    zones: [
      { name: 'A Site', x: 6, y: 12, w: 28, h: 22, kind: 'site' },
      { name: 'Ramps', x: 6, y: 40, w: 18, h: 26, kind: 'area' },
      { name: 'A Heaven', x: 36, y: 14, w: 12, h: 10, kind: 'area' },
      { name: 'Mid', x: 38, y: 36, w: 24, h: 28, kind: 'area' },
      { name: 'Vent', x: 50, y: 24, w: 10, h: 10, kind: 'area' },
      { name: 'B Site', x: 64, y: 12, w: 28, h: 22, kind: 'site' },
      { name: 'B Main', x: 78, y: 40, w: 16, h: 28, kind: 'area' },
      { name: 'Defender spawn', x: 30, y: 2, w: 40, h: 7, kind: 'spawn' },
      { name: 'Attacker spawn', x: 28, y: 84, w: 44, h: 12, kind: 'spawn' },
    ],
  },
]

export const getMap = (id: string | undefined) => maps.find((m) => m.id === id)
