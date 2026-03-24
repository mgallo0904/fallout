import { describe, expect, it } from 'vitest';
import { generateCandidates } from '@/engine/candidateEngine';
import type { BuildPreferences, CandidateBuild, SpecialStatName } from '@/types';

const basePreferences: BuildPreferences = {
  weaponType: 'shotgun',
  weaponArchetype: 'shotgun',
  playstyle: 'balanced',
  usesVATS: true,
  isPowerArmor: false,
  isLowHealth: false,
  focus: 'Balanced',
  requiredPerkIds: ['shotgunner'],
  excludedPerkIds: ['heavy-gunner'],
  selectedMutationIds: ['marsupial'],
  selectedLegendaryPerkIds: [],
  mutationMode: 'AssistiveRecommendation',
};

const totalSpentByStat = (candidate: CandidateBuild, stat: SpecialStatName): number =>
  candidate.selectedPerks.filter((perk) => perk.stat === stat).reduce((sum, perk) => sum + perk.cost, 0);

describe('generateCandidates', () => {
  it('produces strategic variants between 3 and 5 candidates', () => {
    const candidates = generateCandidates(basePreferences);

    expect(candidates.length).toBeGreaterThanOrEqual(3);
    expect(candidates.length).toBeLessThanOrEqual(5);
    expect(candidates.map((candidate) => candidate.id)).toEqual([
      'offense-heavy',
      'survivability-heavy',
      'utility-heavy',
      'vats-heavy',
      'balanced',
    ]);
  });

  it('always includes required perks and excludes excluded perks', () => {
    const candidates = generateCandidates(basePreferences);

    for (const candidate of candidates) {
      const perkIds = candidate.selectedPerks.map((perk) => perk.id);
      expect(perkIds).toContain('shotgunner');
      expect(perkIds).not.toContain('heavy-gunner');
    }
  });

  it('enforces cumulative SPECIAL budget constraints by stat', () => {
    const candidates = generateCandidates(basePreferences);

    for (const candidate of candidates) {
      const stats: SpecialStatName[] = ['Strength', 'Perception', 'Endurance', 'Charisma', 'Intelligence', 'Agility', 'Luck'];
      for (const stat of stats) {
        expect(totalSpentByStat(candidate, stat)).toBeLessThanOrEqual(candidate.specialAllocation[stat]);
      }
    }
  });

  it('enforces incompatible perk exclusions', () => {
    const candidates = generateCandidates({
      ...basePreferences,
      weaponType: 'rifleman',
      requiredPerkIds: ['commando', 'rifleman'],
    });

    for (const candidate of candidates) {
      const perkIds = candidate.selectedPerks.map((perk) => perk.id);
      expect(!(perkIds.includes('commando') && perkIds.includes('rifleman'))).toBe(true);
      expect(candidate.warnings.some((warning) => warning.includes('conflicts with selected perk'))).toBe(true);
    }
  });

  it('warns when user-selected legendary perks are truncated by slot limit', () => {
    const candidates = generateCandidates({
      ...basePreferences,
      selectedLegendaryPerkIds: [
        'taking-one-for-the-team',
        'funky-duds',
        'sizzling-style',
        'electric-absorption',
        'ammo-factory',
      ],
    });

    for (const candidate of candidates) {
      expect(candidate.selectedLegendaryPerks.length).toBe(4);
      expect(candidate.warnings.some((warning) => warning.includes('Legendary perk requests exceeded slot limit'))).toBe(true);
    }
  });
});
