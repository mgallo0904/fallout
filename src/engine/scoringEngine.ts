import { focusWeightAdjustments } from '@/data';
import type { BuildPreferences, CandidateBuild, ScoreBreakdown } from '@/types';

const hasTag = (tags: string[], target: string): boolean => tags.includes(target);

const countPerksWithTag = (candidate: CandidateBuild, tag: string): number =>
  candidate.selectedPerks.filter((perk) => hasTag(perk.tags, tag)).length;

const countLegendaryWithTag = (candidate: CandidateBuild, tag: string): number =>
  candidate.selectedLegendaryPerks.filter((perk) => hasTag(perk.tags, tag)).length;

const countMutationsWithTag = (candidate: CandidateBuild, tag: string): number =>
  candidate.selectedMutations.filter((mutation) => hasTag(mutation.tags, tag)).length;

const damageScore = (candidate: CandidateBuild, preferences: BuildPreferences): number => {
  const directWeapon = candidate.selectedPerks.filter((perk) => perk.weaponTypes.includes(preferences.weaponType)).length * 8;
  const offensive = countPerksWithTag(candidate, 'offensive') * 6;
  const crit = preferences.usesVATS ? countPerksWithTag(candidate, 'crit') * 4 : 0;
  const legendarySupport = countLegendaryWithTag(candidate, 'damage-support') * 8;
  return directWeapon + offensive + crit + legendarySupport;
};

const survivabilityScore = (candidate: CandidateBuild, preferences: BuildPreferences): number => {
  const defensivePerks = countPerksWithTag(candidate, 'defensive') * 7;
  const health = countPerksWithTag(candidate, 'health') * 4;
  const resistLegendary = countLegendaryWithTag(candidate, 'defense') * 8;
  const lowHealthTax = preferences.isLowHealth ? -6 : 0;
  return defensivePerks + health + resistLegendary + lowHealthTax;
};

const apEconomyScore = (candidate: CandidateBuild, preferences: BuildPreferences): number => {
  const apPerks = countPerksWithTag(candidate, 'ap') * 8;
  const vatsBonus = preferences.usesVATS ? 10 : 0;
  const critEconomy = countPerksWithTag(candidate, 'crit') * 2;
  return apPerks + vatsBonus + critEconomy;
};

const utilityScore = (candidate: CandidateBuild): number => {
  const utilityPerks = countPerksWithTag(candidate, 'utility') * 5;
  const qlLegendary = countLegendaryWithTag(candidate, 'quality-of-life') * 8;
  const mobilityMutations = countMutationsWithTag(candidate, 'mobility') * 6;
  return utilityPerks + qlLegendary + mobilityMutations;
};

const weaponSynergyScore = (candidate: CandidateBuild, preferences: BuildPreferences): number => {
  const perkAlignment = candidate.selectedPerks.filter((perk) => perk.weaponTypes.includes(preferences.weaponType)).length * 7;
  const legendaryAlignment = candidate.selectedLegendaryPerks.filter((perk) => perk.weaponTypes.includes(preferences.weaponType)).length * 6;
  return perkAlignment + legendaryAlignment;
};

const armorSynergyScore = (candidate: CandidateBuild, preferences: BuildPreferences): number => {
  const powerArmorPerks = countPerksWithTag(candidate, 'power-armor') * 10;
  const powerArmorLegendary = countLegendaryWithTag(candidate, 'power-armor') * 10;
  if (preferences.isPowerArmor) {
    return powerArmorPerks + powerArmorLegendary + 10;
  }
  return Math.max(0, 10 - (powerArmorPerks + powerArmorLegendary));
};

const healthSynergyScore = (candidate: CandidateBuild, preferences: BuildPreferences): number => {
  const lowHealthPerks = countPerksWithTag(candidate, 'low-health') * 9;
  const lowHealthMutations = countMutationsWithTag(candidate, 'low-health') * 10;
  if (preferences.isLowHealth) {
    return lowHealthPerks + lowHealthMutations + 8;
  }
  return countPerksWithTag(candidate, 'health') * 5;
};

const mutationSynergyScore = (candidate: CandidateBuild, preferences: BuildPreferences): number => {
  const weaponAligned = candidate.selectedMutations.filter((mutation) => mutation.tags.includes(preferences.weaponType)).length * 8;
  const vatsAligned = preferences.usesVATS ? countMutationsWithTag(candidate, 'vats') * 7 : 0;
  const teamAligned = preferences.playstyle.includes('team') ? countMutationsWithTag(candidate, 'team') * 8 : 0;
  return weaponAligned + vatsAligned + teamAligned;
};

const playstyleFitScore = (candidate: CandidateBuild, preferences: BuildPreferences): number => {
  const perkFit = candidate.selectedPerks.filter((perk) => perk.playstyles.includes(preferences.playstyle)).length * 7;
  const legendaryFit = candidate.selectedLegendaryPerks.filter((perk) => perk.playstyles.includes(preferences.playstyle)).length * 6;
  return perkFit + legendaryFit;
};

export const scoreCandidate = (candidate: CandidateBuild, preferences: BuildPreferences): ScoreBreakdown => {
  const weights = focusWeightAdjustments[preferences.focus];

  const damage = damageScore(candidate, preferences) * weights.damage;
  const survivability = survivabilityScore(candidate, preferences) * weights.survivability;
  const apEconomy = apEconomyScore(candidate, preferences) * weights.apEconomy;
  const utility = utilityScore(candidate) * weights.utility;
  const weaponSynergy = weaponSynergyScore(candidate, preferences) * weights.weaponSynergy;
  const armorSynergy = armorSynergyScore(candidate, preferences) * weights.armorSynergy;
  const healthSynergy = healthSynergyScore(candidate, preferences) * weights.healthSynergy;
  const mutationSynergy = mutationSynergyScore(candidate, preferences) * weights.mutationSynergy;
  const playstyleFit = playstyleFitScore(candidate, preferences) * weights.playstyleFit;

  const total =
    damage +
    survivability +
    apEconomy +
    utility +
    weaponSynergy +
    armorSynergy +
    healthSynergy +
    mutationSynergy +
    playstyleFit;

  return {
    damage: Number(damage.toFixed(2)),
    survivability: Number(survivability.toFixed(2)),
    apEconomy: Number(apEconomy.toFixed(2)),
    utility: Number(utility.toFixed(2)),
    weaponSynergy: Number(weaponSynergy.toFixed(2)),
    armorSynergy: Number(armorSynergy.toFixed(2)),
    healthSynergy: Number(healthSynergy.toFixed(2)),
    mutationSynergy: Number(mutationSynergy.toFixed(2)),
    playstyleFit: Number(playstyleFit.toFixed(2)),
    total: Number(total.toFixed(2)),
  };
};
