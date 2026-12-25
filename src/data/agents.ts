import type { Agent } from '../types'

export const agents: Agent[] = [
  {
    id: 'brimstone',
    name: 'Brimstone',
    color: '#C7692F',
    smokeAbility: 'Sky Smoke',
    summary: 'Place up to three long-lasting smokes anywhere on the map from the tactical map screen.',
    howItWorks: [
      'Hold the ability to open the tactical map, then click to place each smoke.',
      'Smokes land from the sky, so you do not need line of sight to the target.',
      'You can drop all three in one go, which makes executes fast.',
    ],
    strengths: ['Range: smoke far-off sightlines safely', 'Three smokes for a full site execute', 'Long duration'],
    weaknesses: ['Smokes need a moment to land', 'Fixed circle size, no wall shapes'],
    tips: ['Place the farthest smoke first, closest last', 'Leave one smoke for the post-plant'],
  },
  {
    id: 'omen',
    name: 'Omen',
    color: '#6B5BA8',
    smokeAbility: 'Dark Cover',
    summary: 'Two recharging smokes placed from the map, with a teleport to reposition.',
    howItWorks: [
      'Aim to preview the shadow orb on the map, then confirm placement.',
      'Orbs recharge over time, so use them early and often.',
      'Pair with Paranoia to blind defenders before you enter.',
    ],
    strengths: ['Recharging smokes', 'Flexible placement across the map', 'Fits both attack and defence'],
    weaknesses: ['Shorter duration than Brimstone', 'Only two charges at once'],
    tips: ['Use the second charge to re-smoke after a fake', 'Practice max-range placements'],
  },
  {
    id: 'astra',
    name: 'Astra',
    color: '#3A8FA3',
    smokeAbility: 'Nebula',
    summary: 'Place stars around the map, then turn them into smokes whenever the round needs them.',
    howItWorks: [
      'Place stars in the Astral Form during buy phase or mid-round.',
      'Activate a star as a Nebula (smoke) in a later moment.',
      'Dissipate lets you re-collect and reuse a star.',
    ],
    strengths: ['Smoke timing is up to you', 'Stars can be reused', 'Strong for retakes'],
    weaknesses: ['Setup takes time', 'Astral Form leaves your body exposed'],
    tips: ['Pre-place stars before the round starts', 'Keep one star in reserve for the post-plant'],
  },
  {
    id: 'viper',
    name: 'Viper',
    color: '#4F9A3D',
    smokeAbility: 'Poison Cloud / Toxic Screen',
    summary: 'A toggleable smoke emitter and a long wall that splits a site in half.',
    howItWorks: [
      'Poison Cloud is thrown, then toggled on and off to save fuel.',
      'Toxic Screen is a line of emitters that creates a long wall of poison smoke.',
      'Standing inside the poison hurts enemies, which punishes pushes.',
    ],
    strengths: ['Huge coverage', 'Damaging smoke', 'Excellent post-plant'],
    weaknesses: ['Fuel runs out', 'Placement is fixed once thrown'],
    tips: ['Toggle clouds off between fights to save fuel', 'Put the wall where enemies must walk through it'],
  },
  {
    id: 'clove',
    name: 'Clove',
    color: '#D45C8E',
    smokeAbility: 'Ruse',
    summary: 'Place smokes from the map and keep using them even after you die.',
    howItWorks: [
      'Open the map and place up to three Ruse smokes.',
      'They have a shorter duration than other controllers.',
      'You can use Ruse after death through their passive.',
    ],
    strengths: ['Smoke even when dead', 'Flexible map placement', 'Good for trades'],
    weaknesses: ['Short duration', 'Needs timing discipline'],
    tips: ['Save a charge for a late-round retake', 'Call your smokes out to teammates'],
  },
]

export const getAgent = (id: string | undefined) => agents.find((a) => a.id === id)
