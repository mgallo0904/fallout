import type { BuildPreferences, ScoreBreakdown, SpecialAllocation } from '@/types';

export const BASE_SPECIAL_ALLOCATION: SpecialAllocation = {
  Strength: 8,
  Perception: 8,
  Endurance: 6,
  Charisma: 6,
  Intelligence: 6,
  Agility: 7,
  Luck: 7,
};

export const EMPTY_SCORE_BREAKDOWN: ScoreBreakdown = {
  damage: 0,
  survivability: 0,
  apEconomy: 0,
  utility: 0,
  weaponSynergy: 0,
  armorSynergy: 0,
  healthSynergy: 0,
  mutationSynergy: 0,
  playstyleFit: 0,
  total: 0,
};

export const DEFAULT_BUILD_PREFERENCES: BuildPreferences = {
  weaponType: 'shotgun',
  weaponArchetype: 'shotgun',
  playstyle: 'balanced',
  usesVATS: true,
  isPowerArmor: false,
  isLowHealth: false,
  focus: 'Balanced',
  requiredPerkIds: [],
  excludedPerkIds: [],
  selectedMutationIds: [],
  selectedLegendaryPerkIds: [],
  mutationMode: 'AssistiveRecommendation',
};

export const LEGENDARY_PERK_SLOT_LIMIT = 4;
