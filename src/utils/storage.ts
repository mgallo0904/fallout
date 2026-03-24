import type { CandidateBuild } from '@/types';

const SAVED_BUILDS_KEY = 'fallout76-planner-saved-builds-v1';

const isBrowserStorageAvailable = (): boolean => typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';

const isCandidateBuildLike = (value: unknown): value is CandidateBuild => {
  if (!value || typeof value !== 'object') return false;

  const candidate = value as Partial<CandidateBuild>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.explanation === 'string' &&
    Array.isArray(candidate.warnings) &&
    Array.isArray(candidate.selectedPerks) &&
    Array.isArray(candidate.selectedLegendaryPerks) &&
    Array.isArray(candidate.selectedMutations) &&
    typeof candidate.specialAllocation === 'object' &&
    candidate.specialAllocation !== null &&
    typeof candidate.scoreBreakdown === 'object' &&
    candidate.scoreBreakdown !== null
  );
};

export const loadSavedBuilds = (): CandidateBuild[] => {
  if (!isBrowserStorageAvailable()) {
    return [];
  }

  const rawValue = globalThis.localStorage.getItem(SAVED_BUILDS_KEY);
  if (!rawValue) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter((entry) => isCandidateBuildLike(entry));
  } catch {
    return [];
  }
};

export const persistSavedBuilds = (builds: CandidateBuild[]): void => {
  if (!isBrowserStorageAvailable()) {
    return;
  }

  globalThis.localStorage.setItem(SAVED_BUILDS_KEY, JSON.stringify(builds));
};
