import { describe, expect, it } from 'vitest';
import { generateBuild } from '@/engine/buildEngine';
import type { BuildPreferences } from '@/types';

const vatsPreference: BuildPreferences = {
  weaponType: 'rifleman',
  weaponArchetype: 'rifleman',
  playstyle: 'vats',
  usesVATS: true,
  isPowerArmor: false,
  isLowHealth: false,
  focus: 'AP',
  requiredPerkIds: [],
  excludedPerkIds: [],
  selectedMutationIds: ['eagle-eyes'],
  selectedLegendaryPerkIds: [],
  mutationMode: 'AssistiveRecommendation',
};

describe('generateBuild', () => {
  it('returns a best build and sorted alternatives by total score', () => {
    const result = generateBuild(vatsPreference);

    expect(result.bestBuild).toBeDefined();
    expect(result.alternatives.length).toBeGreaterThanOrEqual(1);

    const allTotals = [result.bestBuild.scoreBreakdown.total, ...result.alternatives.map((candidate) => candidate.scoreBreakdown.total)];
    const sorted = [...allTotals].sort((left, right) => right - left);

    expect(allTotals).toEqual(sorted);
  });

  it('produces score breakdown with all required categories', () => {
    const result = generateBuild(vatsPreference);
    const breakdown = result.bestBuild.scoreBreakdown;

    expect(breakdown.damage).toBeGreaterThanOrEqual(0);
    expect(breakdown.survivability).toBeGreaterThanOrEqual(0);
    expect(breakdown.apEconomy).toBeGreaterThanOrEqual(0);
    expect(breakdown.utility).toBeGreaterThanOrEqual(0);
    expect(breakdown.weaponSynergy).toBeGreaterThanOrEqual(0);
    expect(breakdown.armorSynergy).toBeGreaterThanOrEqual(0);
    expect(breakdown.healthSynergy).toBeGreaterThanOrEqual(0);
    expect(breakdown.mutationSynergy).toBeGreaterThanOrEqual(0);
    expect(breakdown.playstyleFit).toBeGreaterThanOrEqual(0);
    expect(breakdown.total).toBeGreaterThanOrEqual(0);
  });
});
