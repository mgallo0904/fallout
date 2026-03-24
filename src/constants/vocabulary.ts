import type { BuildFocus, MutationMode, Playstyle, WeaponType } from '@/types';

export const WEAPON_TYPES: WeaponType[] = ['heavy-guns', 'shotgun', 'rifleman', 'commando', 'melee', 'auto-axe', 'pistol'];

export const PLAYSTYLES: Playstyle[] = [
  'damage',
  'survivability',
  'balanced',
  'utility',
  'vats',
  'bossing',
  'farming',
  'team',
  'team-tank',
  'power-armor',
  'low-health',
];

export const BUILD_FOCUS_OPTIONS: BuildFocus[] = ['Damage', 'Survivability', 'Balanced', 'Utility', 'AP', 'Bossing', 'Farming'];

export const MUTATION_MODE_OPTIONS: MutationMode[] = ['UserSelectedOnly', 'AssistiveRecommendation', 'FullyOptimized'];
