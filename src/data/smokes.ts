import type { Difficulty, Side, Smoke } from '../types'

// Smoke positions are schematic (callout level) on SMOKE LAB's own map drawings.
// Always confirm exact crosshair lineups in the Practice Range before relying on them.
type Input = {
  map: string
  side: Side
  agent: string
  title: string
  site: string
  at: [number, number]
  from: [number, number]
  fromLabel: string
  purpose: string
  steps: string[]
  d: Difficulty
  tags: string[]
  r?: number
}

let n = 0
const s = (i: Input): Smoke => ({
  id: `${i.map}-${i.side}-${i.agent}-${++n}`,
  mapId: i.map,
  side: i.side,
  agentId: i.agent,
  title: i.title,
  site: i.site,
  x: i.at[0],
  y: i.at[1],
  r: i.r ?? 5,
  fromX: i.from[0],
  fromY: i.from[1],
  fromLabel: i.fromLabel,
  purpose: i.purpose,
  steps: i.steps,
  difficulty: i.d,
  tags: i.tags,
})

export const smokes: Smoke[] = [
  // ASCENT
  s({ map: 'ascent', side: 'attack', agent: 'brimstone', title: 'Heaven cut', site: 'A', at: [44, 19], from: [16, 56], fromLabel: 'A Main', purpose: 'Blocks Heaven so your team can enter A Site without being shot from above.', steps: ['Open the tactical map before you reach A Main.', 'Place the smoke over Heaven, on the platform edge nearest the site.', 'Place a second smoke on the site back, then push once both land.'], d: 1, tags: ['execute', 'sightline'] }),
  s({ map: 'ascent', side: 'attack', agent: 'omen', title: 'A Site back cover', site: 'A', at: [22, 18], from: [17, 46], fromLabel: 'A Main exit', purpose: 'Covers defenders holding the back of A Site while you plant.', steps: ['Aim the dark cover orb at the far corner of the site.', 'Confirm placement as your team pushes out of A Main.', 'Keep your second orb for a re-smoke after the plant.'], d: 2, tags: ['execute', 'plant'] }),
  s({ map: 'ascent', side: 'attack', agent: 'viper', title: 'B Main wall', site: 'B', at: [78, 40], from: [82, 70], fromLabel: 'B Main', purpose: 'A wall that cuts the site in half so defenders cannot hold both sides.', steps: ['Throw the first emitter near the entrance of B Site.', 'Place the second emitter further back to stretch the wall.', 'Activate the wall as your team pushes, then toggle clouds as needed.'], d: 3, tags: ['execute', 'wall'], r: 7 }),
  s({ map: 'ascent', side: 'attack', agent: 'astra', title: 'B entrance Nebula', site: 'B', at: [72, 30], from: [76, 52], fromLabel: 'Market', purpose: 'Closes the entrance to B Site so a team can enter together.', steps: ['Place the star in the buy phase from the astral form.', 'Activate the Nebula as your team commits to B Main.', 'Dissipate and reuse the star after the plant.'], d: 2, tags: ['execute', 'timing'] }),
  s({ map: 'ascent', side: 'defence', agent: 'omen', title: 'A Main cover', site: 'A', at: [16, 50], from: [24, 22], fromLabel: 'A Site', purpose: 'Delays an A Main push and buys time for rotations.', steps: ['Open the map as you hear footsteps on A Main.', 'Place the orb at the choke where the lane opens onto the site.', 'Fall back to your retake position while they wait.'], d: 1, tags: ['stall', 'rotation'] }),
  s({ map: 'ascent', side: 'defence', agent: 'brimstone', title: 'Mid top smoke', site: 'Mid', at: [50, 40], from: [46, 12], fromLabel: 'Defender spawn', purpose: 'Slows mid control and splits attackers from Market.', steps: ['Place the smoke at the top of mid when the round starts.', 'Hold angles from behind the smoke instead of pushing out.', 'Call it so your team can rotate through safely.'], d: 1, tags: ['stall', 'mid'] }),
  s({ map: 'ascent', side: 'defence', agent: 'clove', title: 'B Main stall', site: 'B', at: [82, 52], from: [78, 24], fromLabel: 'B Site', purpose: 'Buys time at B Main, even if you are traded out of the round.', steps: ['Place the smoke at the corner where B Main opens to the site.', 'Place a second smoke on the lane to stall the follow-up.', 'Use any leftover smokes after death to hold the retake.'], d: 2, tags: ['stall', 'retake'] }),

  // BIND
  s({ map: 'bind', side: 'attack', agent: 'brimstone', title: 'A Site triple', site: 'A', at: [24, 22], from: [18, 52], fromLabel: 'A Lamps', purpose: 'Smokes the common defender spots on A Site for a clean execute.', steps: ['Place the first smoke at the far corner of the site.', 'Place a second over the site entrance, near Hookah side.', 'Plant from the middle once defenders are cleared.'], d: 1, tags: ['execute', 'plant'] }),
  s({ map: 'bind', side: 'attack', agent: 'omen', title: 'Hookah block', site: 'A', at: [44, 22], from: [36, 52], fromLabel: 'A Short', purpose: 'Stops crossfire from Hookah while you commit to A.', steps: ['Place the orb onto Hookah before you push out of A Short.', 'Confirm your teammates are ready before you commit.', 'Use the second orb on the site if they fake a rotate.'], d: 2, tags: ['execute', 'crossfire'] }),
  s({ map: 'bind', side: 'attack', agent: 'viper', title: 'B Long wall', site: 'B', at: [80, 34], from: [84, 66], fromLabel: 'B Long', purpose: 'A wall across the long lane that blocks defender holds and the plant spot.', steps: ['Throw the first emitter where B Long opens up.', 'Throw the second to the far side of the site.', 'Activate as your team enters, then plant behind the wall.'], d: 3, tags: ['execute', 'wall'], r: 7 }),
  s({ map: 'bind', side: 'attack', agent: 'clove', title: 'Showers smoke', site: 'B', at: [58, 30], from: [60, 52], fromLabel: 'B Elbow', purpose: 'Cuts off Showers so your team can take B Site in one swing.', steps: ['Open the map as you approach the elbow.', 'Place the smoke on Showers to block its sightline.', 'Place a second smoke on the site and move in together.'], d: 2, tags: ['execute', 'sightline'] }),
  s({ map: 'bind', side: 'defence', agent: 'astra', title: 'A Short star', site: 'A', at: [36, 46], from: [24, 24], fromLabel: 'A Site', purpose: 'A star ready to block the A Short push at a moment of your choosing.', steps: ['Place the star on the short lane during the buy phase.', 'Activate it once you hear the push.', 'Dissipate and reuse it for the retake.'], d: 2, tags: ['stall', 'timing'] }),
  s({ map: 'bind', side: 'defence', agent: 'omen', title: 'B Long stall', site: 'B', at: [82, 46], from: [74, 24], fromLabel: 'B Site', purpose: 'Slows a B Long push and gives your team time to set up crossfires.', steps: ['Place the orb at the long lane entrance.', 'Fall back to a safe angle.', 'Hold the second orb for the post-plant retake.'], d: 1, tags: ['stall', 'retake'] }),

  // HAVEN
  s({ map: 'haven', side: 'attack', agent: 'brimstone', title: 'C Site triple', site: 'C', at: [84, 20], from: [86, 56], fromLabel: 'C Long', purpose: 'A full execute smoke set for C Site.', steps: ['Place the first smoke on the far corner of the site.', 'Place the second at the entrance.', 'Place the third over the garage-facing angle and push together.'], d: 1, tags: ['execute', 'plant'] }),
  s({ map: 'haven', side: 'attack', agent: 'viper', title: 'A Long wall', site: 'A', at: [18, 30], from: [10, 60], fromLabel: 'A Long', purpose: 'A wall to block defenders playing from the A Site entrance.', steps: ['Throw the first emitter at the lane exit.', 'Throw the second to the site corner.', 'Activate and follow your team onto the site.'], d: 3, tags: ['execute', 'wall'], r: 7 }),
  s({ map: 'haven', side: 'attack', agent: 'omen', title: 'Window block', site: 'B', at: [50, 40], from: [48, 64], fromLabel: 'Courtyard', purpose: 'Closes Window to take mid control and a B Site entry.', steps: ['Place the orb on Window before you push.', 'Move into B Site with your team.', 'Use the second orb to cover the plant.'], d: 2, tags: ['execute', 'mid'] }),
  s({ map: 'haven', side: 'attack', agent: 'clove', title: 'Garage cut', site: 'C', at: [68, 38], from: [70, 62], fromLabel: 'Courtyard', purpose: 'Blocks Garage so C Site does not get crossfired.', steps: ['Open the map and place the smoke on the garage lane.', 'Place a second at the C Site front.', 'Push together while the smokes last.'], d: 2, tags: ['execute', 'crossfire'] }),
  s({ map: 'haven', side: 'defence', agent: 'astra', title: 'C Long star', site: 'C', at: [86, 46], from: [82, 24], fromLabel: 'C Site', purpose: 'A prepared smoke to slow a C Long push so you can rotate.', steps: ['Place the star early in the round.', 'Activate it as soon as you hear the push.', 'Collect the star back if the round goes elsewhere.'], d: 2, tags: ['stall', 'rotation'] }),
  s({ map: 'haven', side: 'defence', agent: 'brimstone', title: 'Courtyard hold', site: 'B', at: [48, 56], from: [50, 14], fromLabel: 'B Site', purpose: 'Splits the courtyard so attackers cannot take mid for free.', steps: ['Place the smoke at the center of the courtyard.', 'Hold from behind with a stacked crossfire.', 'Rotate once the attack commits.'], d: 1, tags: ['stall', 'mid'] }),

  // SPLIT
  s({ map: 'split', side: 'attack', agent: 'brimstone', title: 'A Heaven smoke', site: 'A', at: [42, 19], from: [14, 56], fromLabel: 'Ramps', purpose: 'Blocks the high ground above A Site for a safer execute.', steps: ['Place the smoke on the heaven platform.', 'Place a second on the site back.', 'Push up the ramps together.'], d: 1, tags: ['execute', 'sightline'] }),
  s({ map: 'split', side: 'attack', agent: 'omen', title: 'Mid vent cover', site: 'Mid', at: [55, 30], from: [48, 62], fromLabel: 'Mid', purpose: 'Cuts off Vent so your team can take mid safely.', steps: ['Place the orb at the vent opening.', 'Advance up mid behind it.', 'Re-smoke if they push you out.'], d: 2, tags: ['mid', 'sightline'] }),
  s({ map: 'split', side: 'attack', agent: 'viper', title: 'B Main wall', site: 'B', at: [80, 34], from: [84, 66], fromLabel: 'B Main', purpose: 'A wall that blocks the defender angle on B Site.', steps: ['Throw the first emitter at the front of the site.', 'Throw the second to the far side.', 'Activate and push together.'], d: 3, tags: ['execute', 'wall'], r: 7 }),
  s({ map: 'split', side: 'defence', agent: 'astra', title: 'Ramps star', site: 'A', at: [14, 48], from: [24, 24], fromLabel: 'A Site', purpose: 'A prepared smoke for the ramps push.', steps: ['Place the star on the ramps in the buy phase.', 'Activate it as the push starts.', 'Dissipate and reuse for the retake.'], d: 2, tags: ['stall', 'timing'] }),
  s({ map: 'split', side: 'defence', agent: 'clove', title: 'Mid hold', site: 'Mid', at: [50, 46], from: [48, 14], fromLabel: 'Defender spawn', purpose: 'Stalls mid and gives your team time to rotate.', steps: ['Place the smoke at the top of mid.', 'Place another to split the lane.', 'Fall back to your usual angles.'], d: 1, tags: ['stall', 'mid'] }),
]

export const getSmoke = (id: string | null | undefined) => smokes.find((x) => x.id === id)

export interface Filters {
  q?: string
  side?: Side | 'all'
  agent?: string
  site?: string
  difficulty?: string
  map?: string
}

export function filterSmokes(list: Smoke[], f: Filters, mapNames: Record<string, string>, agentNames: Record<string, string>): Smoke[] {
  const q = (f.q ?? '').trim().toLowerCase()
  return list.filter((x) => {
    if (f.side && f.side !== 'all' && x.side !== f.side) return false
    if (f.agent && f.agent !== 'all' && x.agentId !== f.agent) return false
    if (f.site && f.site !== 'all' && x.site !== f.site) return false
    if (f.map && f.map !== 'all' && x.mapId !== f.map) return false
    if (f.difficulty && f.difficulty !== 'all' && String(x.difficulty) !== f.difficulty) return false
    if (q) {
      const hay = [x.title, x.purpose, x.fromLabel, x.site, x.side, ...x.tags, mapNames[x.mapId], agentNames[x.agentId]].join(' ').toLowerCase()
      if (!q.split(/\s+/).every((t) => hay.includes(t))) return false
    }
    return true
  })
}
