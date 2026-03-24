import { BASE_SPECIAL_ALLOCATION, EMPTY_SCORE_BREAKDOWN, LEGENDARY_PERK_SLOT_LIMIT } from '@/constants/defaults';
import { legendaryPerks, mutations, perks } from '@/data';
import type { BuildPreferences, CandidateBuild, LegendaryPerk, Mutation, Perk, SpecialAllocation, SpecialStatName } from '@/types';

interface CandidateVariant {
  id: string;
  label: string;
  focusTags: string[];
  allocationAdjustments: Partial<Record<SpecialStatName, number>>;
}

const CANDIDATE_VARIANTS: CandidateVariant[] = [
  {
    id: 'offense-heavy',
    label: 'Offense-heavy variant emphasizing direct damage throughput.',
    focusTags: ['offensive', 'damage', 'armor-penetration', 'crit'],
    allocationAdjustments: { Strength: 1, Perception: 1, Agility: 1, Luck: 1, Endurance: -1 },
  },
  {
    id: 'survivability-heavy',
    label: 'Survivability-heavy variant prioritizing mitigation and sustain.',
    focusTags: ['defensive', 'survivability', 'resistance', 'health'],
    allocationAdjustments: { Endurance: 2, Intelligence: 1, Agility: -1, Luck: -1 },
  },
  {
    id: 'utility-heavy',
    label: 'Utility-heavy variant emphasizing quality-of-life and economy.',
    focusTags: ['utility', 'economy', 'mobility', 'reload'],
    allocationAdjustments: { Charisma: 1, Intelligence: 1, Agility: 1, Strength: -1 },
  },
  {
    id: 'vats-heavy',
    label: 'V.A.T.S.-heavy variant tuned for crit cadence and AP flow.',
    focusTags: ['vats', 'crit', 'ap'],
    allocationAdjustments: { Perception: 1, Agility: 2, Luck: 2, Strength: -2, Endurance: -1 },
  },
  {
    id: 'balanced',
    label: 'Balanced variant distributing value across offense, defense, and utility.',
    focusTags: ['generalist', 'balanced', 'utility', 'damage'],
    allocationAdjustments: {},
  },
];

const MAX_SPECIAL_VALUE = 15;
const MIN_SPECIAL_VALUE = 1;

const SPECIAL_STATS: SpecialStatName[] = ['Strength', 'Perception', 'Endurance', 'Charisma', 'Intelligence', 'Agility', 'Luck'];

const clampSpecialValue = (value: number): number => Math.max(MIN_SPECIAL_VALUE, Math.min(MAX_SPECIAL_VALUE, value));

const cloneAllocation = (allocation: SpecialAllocation): SpecialAllocation => ({ ...allocation });

const conditionIsSatisfied = (perk: Perk, preferences: BuildPreferences): boolean => {
  if (!perk.conditions || perk.conditions.length === 0) {
    return true;
  }

  return perk.conditions.every((condition) => {
    switch (condition) {
      case 'uses-vats':
        return preferences.usesVATS;
      case 'low-health-required':
        return preferences.isLowHealth;
      case 'power-armor-required':
        return preferences.isPowerArmor;
      case 'team-required':
        return preferences.playstyle.includes('team');
      default:
        return true;
    }
  });
};

const buildBaselineAllocation = (preferences: BuildPreferences): SpecialAllocation => {
  const baseline = cloneAllocation(BASE_SPECIAL_ALLOCATION);

  const apply = (stat: SpecialStatName, delta: number): void => {
    baseline[stat] = clampSpecialValue(baseline[stat] + delta);
  };

  switch (preferences.weaponType) {
    case 'shotgun':
    case 'melee':
    case 'auto-axe':
      apply('Strength', 2);
      break;
    case 'rifleman':
    case 'commando':
    case 'pistol':
      apply('Perception', 2);
      break;
    case 'heavy-guns':
      apply('Strength', 2);
      apply('Intelligence', 1);
      break;
    default:
      break;
  }

  if (preferences.usesVATS) {
    apply('Agility', 2);
    apply('Luck', 2);
  }

  if (preferences.isPowerArmor) {
    apply('Intelligence', 2);
    apply('Strength', 1);
  }

  if (preferences.isLowHealth) {
    apply('Luck', 2);
    apply('Intelligence', 1);
  } else {
    apply('Endurance', 1);
  }

  return baseline;
};

const applyVariantAllocation = (
  baseline: SpecialAllocation,
  adjustments: Partial<Record<SpecialStatName, number>>,
): SpecialAllocation => {
  const allocation = cloneAllocation(baseline);
  for (const stat of SPECIAL_STATS) {
    const delta = adjustments[stat] ?? 0;
    allocation[stat] = clampSpecialValue(allocation[stat] + delta);
  }
  return allocation;
};

const getPerkPriority = (perk: Perk, variant: CandidateVariant, preferences: BuildPreferences): number => {
  let score = 0;

  if (perk.weaponTypes.includes(preferences.weaponType)) {
    score += 28;
  }
  if (perk.playstyles.includes(preferences.playstyle)) {
    score += 18;
  }
  if (variant.focusTags.some((tag) => perk.tags.includes(tag))) {
    score += 14;
  }
  if (preferences.usesVATS && perk.tags.includes('vats')) {
    score += 12;
  }
  if (preferences.isLowHealth && perk.tags.includes('low-health')) {
    score += 12;
  }
  if (preferences.isPowerArmor && perk.tags.includes('power-armor')) {
    score += 12;
  }
  if (perk.tags.includes('offensive')) {
    score += 6;
  }
  if (perk.tags.includes('defensive')) {
    score += 4;
  }
  return score;
};

const getLegendaryPriority = (perk: LegendaryPerk, variant: CandidateVariant, preferences: BuildPreferences): number => {
  let score = 0;
  if (perk.weaponTypes.includes(preferences.weaponType)) score += 20;
  if (perk.playstyles.includes(preferences.playstyle)) score += 15;
  if (variant.focusTags.some((tag) => perk.tags.includes(tag))) score += 12;
  if (preferences.isPowerArmor && perk.tags.includes('power-armor')) score += 18;
  if (preferences.usesVATS && perk.tags.includes('crit')) score += 8;
  return score;
};

const mutationPriority = (mutation: Mutation, variant: CandidateVariant, preferences: BuildPreferences): number => {
  let score = 0;
  if (variant.focusTags.some((tag) => mutation.tags.includes(tag))) score += 9;
  if (preferences.isLowHealth && mutation.tags.includes('low-health')) score += 18;
  if (preferences.usesVATS && mutation.tags.includes('vats')) score += 10;
  if (preferences.playstyle.includes('team') && mutation.tags.includes('team')) score += 10;
  if (mutation.tags.includes(preferences.weaponType)) score += 10;
  return score;
};

const canFitPerkCost = (
  perk: Perk,
  allocation: SpecialAllocation,
  spentByStat: Record<SpecialStatName, number>,
): boolean => {
  const available = allocation[perk.stat] - spentByStat[perk.stat];
  return perk.cost <= available;
};

const selectPerks = (variant: CandidateVariant, preferences: BuildPreferences, allocation: SpecialAllocation): { selected: Perk[]; warnings: string[] } => {
  const warnings: string[] = [];
  const excluded = new Set(preferences.excludedPerkIds);
  const required = new Set(preferences.requiredPerkIds);
  const spentByStat: Record<SpecialStatName, number> = {
    Strength: 0,
    Perception: 0,
    Endurance: 0,
    Charisma: 0,
    Intelligence: 0,
    Agility: 0,
    Luck: 0,
  };

  const selected: Perk[] = [];

  const addPerk = (perk: Perk, requiredPick: boolean): void => {
    if (excluded.has(perk.id) || selected.some((entry) => entry.id === perk.id)) return;
    if (!conditionIsSatisfied(perk, preferences)) return;
    if (!canFitPerkCost(perk, allocation, spentByStat)) {
      warnings.push(`${perk.name} excluded: ${perk.stat} budget exhausted.`);
      return;
    }

    selected.push(perk);
    spentByStat[perk.stat] += perk.cost;

    if (requiredPick && perk.incompatibleWith?.some((id) => selected.some((picked) => picked.id === id))) {
      warnings.push(`${perk.name} conflicts with an already selected perk.`);
    }
  };

  const perkMap = new Map(perks.map((perk) => [perk.id, perk]));

  for (const requiredPerkId of required) {
    const perk = perkMap.get(requiredPerkId);
    if (!perk) {
      warnings.push(`Required perk ${requiredPerkId} was not found in seed data.`);
      continue;
    }
    addPerk(perk, true);
  }

  const eligible = perks
    .filter((perk) => !excluded.has(perk.id))
    .filter((perk) => conditionIsSatisfied(perk, preferences))
    .filter((perk) => !selected.some((picked) => picked.id === perk.id))
    .sort((left, right) => getPerkPriority(right, variant, preferences) - getPerkPriority(left, variant, preferences));

  for (const perk of eligible) {
    addPerk(perk, false);
  }

  return { selected, warnings };
};

const selectLegendaryPerks = (variant: CandidateVariant, preferences: BuildPreferences): LegendaryPerk[] => {
  const selected = legendaryPerks
    .filter((perk) => preferences.selectedLegendaryPerkIds.length === 0 || preferences.selectedLegendaryPerkIds.includes(perk.id))
    .sort((left, right) => getLegendaryPriority(right, variant, preferences) - getLegendaryPriority(left, variant, preferences))
    .slice(0, LEGENDARY_PERK_SLOT_LIMIT);

  if (preferences.selectedLegendaryPerkIds.length > 0) {
    return selected;
  }

  return legendaryPerks
    .slice()
    .sort((left, right) => getLegendaryPriority(right, variant, preferences) - getLegendaryPriority(left, variant, preferences))
    .slice(0, LEGENDARY_PERK_SLOT_LIMIT);
};

const selectMutations = (variant: CandidateVariant, preferences: BuildPreferences): Mutation[] => {
  if (preferences.mutationMode === 'UserSelectedOnly') {
    return mutations.filter((mutation) => preferences.selectedMutationIds.includes(mutation.id));
  }

  const scored = mutations
    .slice()
    .sort((left, right) => mutationPriority(right, variant, preferences) - mutationPriority(left, variant, preferences));

  if (preferences.mutationMode === 'AssistiveRecommendation') {
    const selectedByUser = mutations.filter((mutation) => preferences.selectedMutationIds.includes(mutation.id));
    const recommendations = scored.filter((mutation) => !preferences.selectedMutationIds.includes(mutation.id)).slice(0, 2);
    return [...selectedByUser, ...recommendations];
  }

  return scored.slice(0, 3);
};

export const generateCandidates = (preferences: BuildPreferences): CandidateBuild[] => {
  const baseline = buildBaselineAllocation(preferences);

  return CANDIDATE_VARIANTS.map((variant) => {
    const allocation = applyVariantAllocation(baseline, variant.allocationAdjustments);
    const perkSelection = selectPerks(variant, preferences, allocation);
    const selectedLegendaryPerks = selectLegendaryPerks(variant, preferences);
    const selectedMutations = selectMutations(variant, preferences);

    return {
      id: variant.id,
      specialAllocation: allocation,
      selectedPerks: perkSelection.selected,
      selectedLegendaryPerks,
      selectedMutations,
      warnings: perkSelection.warnings,
      explanation: variant.label,
      scoreBreakdown: { ...EMPTY_SCORE_BREAKDOWN },
    };
  });
};
