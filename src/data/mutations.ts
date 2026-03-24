import type { Mutation } from '@/types';

export const mutations: Mutation[] = [
  {
    id: 'adrenal-reaction',
    name: 'Adrenal Reaction',
    description: 'Weapon damage increases at low health, at the cost of reduced max health.',
    benefits: ['Higher weapon damage at low health', 'Strong synergy with Bloodied-style play'],
    drawbacks: ['Reduced maximum health'],
    tags: ['low-health', 'damage', 'ranged', 'melee'],
  },
  {
    id: 'marsupial',
    name: 'Marsupial',
    description: 'Major jump height increase with bonus carry weight, but reduced Intelligence.',
    benefits: ['Massive mobility increase', 'Additional carry capacity'],
    drawbacks: ['Reduced Intelligence'],
    tags: ['mobility', 'utility', 'generalist'],
  },
  {
    id: 'speed-demon',
    name: 'Speed Demon',
    description: 'Increases movement speed and reload speed at the cost of faster hunger and thirst drain.',
    benefits: ['Faster movement speed', 'Faster reload speed'],
    drawbacks: ['Faster hunger and thirst depletion'],
    tags: ['mobility', 'damage', 'utility', 'ranged'],
  },
  {
    id: 'eagle-eyes',
    name: 'Eagle Eyes',
    description: 'Boosts critical damage and Perception while reducing Strength.',
    benefits: ['Increased critical damage', 'Higher Perception'],
    drawbacks: ['Reduced Strength'],
    tags: ['crit', 'vats', 'ranged'],
  },
  {
    id: 'herd-mentality',
    name: 'Herd Mentality',
    description: 'Improves SPECIAL while in a team, penalized while solo.',
    benefits: ['Broad SPECIAL gains in team play'],
    drawbacks: ['SPECIAL penalties when solo'],
    tags: ['team', 'utility', 'generalist'],
  },
  {
    id: 'twisted-muscles',
    name: 'Twisted Muscles',
    description: 'Greatly increases melee damage and chance to cripple limbs at range accuracy cost.',
    benefits: ['Major melee damage increase', 'Higher chance to cripple limbs'],
    drawbacks: ['Reduced gun accuracy'],
    tags: ['melee', 'damage', 'cripple'],
  },
];
