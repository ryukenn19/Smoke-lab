import type { Lesson, QuizQuestion } from '../types'

export const lessons: Lesson[] = [
  {
    id: 'what',
    title: 'What a smoke does',
    body: [
      'A smoke blocks enemy vision for a few seconds. It does not stop bullets or footsteps.',
      'Use it to take away a sightline, not to hide a whole site. Smaller, well-placed smokes are better than big ones.',
    ],
  },
  {
    id: 'when',
    title: 'When to throw one',
    body: [
      'Attack: smoke before your team leaves cover so the first step onto the site is safe.',
      'Defence: smoke to slow a push, then fall back to a position where you can trade.',
      'Do not smoke too early. A smoke that fades before the push is wasted.',
    ],
  },
  {
    id: 'sightlines',
    title: 'Think in sightlines',
    body: [
      'Ask: where could an enemy shoot me from? Smoke those places first.',
      'Common targets are high ground, far corners of a site and the entrance you are about to use.',
    ],
  },
  {
    id: 'timing',
    title: 'Timing and teamwork',
    body: [
      'Say when your smoke lands and when it will fade. Your team moves on your call.',
      'Pairs of smokes should land at nearly the same time, so enemies cannot peek around one.',
    ],
  },
  {
    id: 'practice',
    title: 'How to practice',
    body: [
      'Open the Practice Range and place one smoke at a time until it lands on the same spot three times in a row.',
      'Then add pressure: practice while a friend calls fake pushes.',
    ],
  },
]

export const quiz: QuizQuestion[] = [
  {
    q: 'When should an attacking team ideally smoke?',
    options: ['After they enter the site', 'Before leaving cover', 'Only after the spike is planted'],
    answer: 1,
    why: 'Smokes protect the first step onto the site, so they should land before your team leaves cover.',
  },
  {
    q: 'What should you smoke first?',
    options: ['Where enemies could shoot you from', 'The middle of the site', 'Your own teammates'],
    answer: 0,
    why: 'Think in sightlines: smoke the places that can hit your team.',
  },
  {
    q: 'What does a smoke NOT do?',
    options: ['Block vision', 'Hide your footsteps', 'Split a lane'],
    answer: 1,
    why: 'Smokes stop vision, not sound. Move carefully inside and around them.',
  },
  {
    q: 'What should you tell your team about a smoke?',
    options: ['Nothing, they will see it', 'When it lands and when it fades', 'Only the agent name'],
    answer: 1,
    why: 'Your team times pushes around your call.',
  },
]
