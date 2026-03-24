import type { WeaponArchetype } from '@/types';

export const weaponArchetypes: WeaponArchetype[] = [
  { id: 'heavy-guns', name: 'Heavy Guns', tags: ['ranged', 'power-armor', 'sustained-dps'], supportsVATS: false },
  { id: 'shotgun', name: 'Shotgun', tags: ['ranged', 'close-range', 'burst-damage'], supportsVATS: true },
  { id: 'rifleman', name: 'Rifleman', tags: ['ranged', 'precision', 'semi-auto'], supportsVATS: true },
  { id: 'commando', name: 'Commando', tags: ['ranged', 'automatic', 'dps'], supportsVATS: true },
  { id: 'melee', name: 'Melee', tags: ['melee', 'close-range', 'sustain'], supportsVATS: false },
  { id: 'auto-axe', name: 'Auto Axe', tags: ['melee', 'automatic', 'armor-penetration'], supportsVATS: false },
  { id: 'pistol', name: 'Pistol', tags: ['ranged', 'crit', 'mobility'], supportsVATS: true },
];
