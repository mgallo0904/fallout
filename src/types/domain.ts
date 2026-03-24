export type Species = 'Human' | 'Ghoul';

export type ArmorMode = 'Regular' | 'PowerArmor';

export type TeamState = 'Solo' | 'Team';

export type DayNightState = 'Day' | 'Night';

export type FedHydratedState = 'Neutral' | 'Fed' | 'Hydrated' | 'FedAndHydrated';

export type MutationMode =
  | 'UserSelectedOnly'
  | 'AssistiveRecommendation'
  | 'FullyOptimized';

export type BuildFocus =
  | 'Damage'
  | 'Survivability'
  | 'Balanced'
  | 'Utility'
  | 'AP'
  | 'Bossing'
  | 'Farming';

export type SpecialStatName =
  | 'Strength'
  | 'Perception'
  | 'Endurance'
  | 'Charisma'
  | 'Intelligence'
  | 'Agility'
  | 'Luck';

export interface SpecialAllocation {
  Strength: number;
  Perception: number;
  Endurance: number;
  Charisma: number;
  Intelligence: number;
  Agility: number;
  Luck: number;
}

export interface CharacterState {
  species: Species;
  armorMode: ArmorMode;
  healthPercent: number;
  radsPercent: number;
  glowLevel: number;
  feralMeter: number;
  teamState: TeamState;
  dayNight: DayNightState;
  fedHydrated: FedHydratedState;
  addictions: string[];
  mutations: string[];
}

export interface Perk {
  id: string;
  name: string;
  description: string;
  stat: SpecialStatName;
  cost: number;
  maxRank: number;
  tags: string[];
  weaponTypes: string[];
  playstyles: string[];
  conditions?: string[];
  incompatibleWith?: string[];
}

export interface LegendaryPerk {
  id: string;
  name: string;
  description: string;
  maxRank: number;
  tags: string[];
  weaponTypes: string[];
  playstyles: string[];
}

export interface Mutation {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  drawbacks: string[];
  tags: string[];
}

export interface WeaponArchetype {
  id: string;
  name: string;
  tags: string[];
  supportsVATS: boolean;
}

export interface Weapon {
  id: string;
  name: string;
  archetypeId: string;
  tags: string[];
  supportedMods: string[];
}

export interface ArmorPiece {
  id: string;
  name: string;
  slot: 'Head' | 'Torso' | 'LeftArm' | 'RightArm' | 'LeftLeg' | 'RightLeg';
  tags: string[];
}

export interface ArmorSet {
  id: string;
  name: string;
  pieces: ArmorPiece[];
  setBonusTags: string[];
}

export interface ScoreBreakdown {
  damage: number;
  survivability: number;
  apEconomy: number;
  utility: number;
  weaponSynergy: number;
  armorSynergy: number;
  healthSynergy: number;
  mutationSynergy: number;
  playstyleFit: number;
  total: number;
}

export interface BuildPreferences {
  weaponType: string;
  weaponArchetype?: string;
  playstyle: string;
  usesVATS: boolean;
  isPowerArmor: boolean;
  isLowHealth: boolean;
  focus: BuildFocus;
  requiredPerkIds: string[];
  excludedPerkIds: string[];
  selectedMutationIds: string[];
  selectedLegendaryPerkIds: string[];
  mutationMode: MutationMode;
}

export interface CandidateBuild {
  id: string;
  specialAllocation: SpecialAllocation;
  selectedPerks: Perk[];
  selectedLegendaryPerks: LegendaryPerk[];
  selectedMutations: Mutation[];
  warnings: string[];
  explanation: string;
  scoreBreakdown: ScoreBreakdown;
}

export interface BuildResult {
  bestBuild: CandidateBuild;
  alternatives: CandidateBuild[];
}

export interface ScoringWeights {
  damage: number;
  survivability: number;
  apEconomy: number;
  utility: number;
  weaponSynergy: number;
  armorSynergy: number;
  healthSynergy: number;
  mutationSynergy: number;
  playstyleFit: number;
}
