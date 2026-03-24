import type { BuildFocus, ScoringWeights } from '@/types';

export const baseScoringWeights: ScoringWeights = {
  damage: 1,
  survivability: 1,
  apEconomy: 1,
  utility: 1,
  weaponSynergy: 1,
  armorSynergy: 1,
  healthSynergy: 1,
  mutationSynergy: 1,
  playstyleFit: 1,
};

export const focusWeightAdjustments: Record<BuildFocus, ScoringWeights> = {
  Damage: { ...baseScoringWeights, damage: 1.5, weaponSynergy: 1.35, playstyleFit: 1.15 },
  Survivability: { ...baseScoringWeights, survivability: 1.6, armorSynergy: 1.2, healthSynergy: 1.2 },
  Balanced: { ...baseScoringWeights },
  Utility: { ...baseScoringWeights, utility: 1.5, apEconomy: 1.2 },
  AP: { ...baseScoringWeights, apEconomy: 1.6, playstyleFit: 1.2 },
  Bossing: { ...baseScoringWeights, damage: 1.4, survivability: 1.2, weaponSynergy: 1.35 },
  Farming: { ...baseScoringWeights, utility: 1.3, damage: 1.2, apEconomy: 1.2 },
};
