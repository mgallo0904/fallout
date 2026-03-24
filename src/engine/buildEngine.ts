import { generateCandidates } from '@/engine/candidateEngine';
import { scoreCandidate } from '@/engine/scoringEngine';
import type { BuildPreferences, BuildResult, CandidateBuild } from '@/types';

const withScoring = (candidate: CandidateBuild, preferences: BuildPreferences): CandidateBuild => {
  const scoreBreakdown = scoreCandidate(candidate, preferences);
  return {
    ...candidate,
    scoreBreakdown,
    explanation: [...candidate.explanation, `Total score: ${scoreBreakdown.total.toFixed(2)}.`],
  };
};

export const generateBuild = (preferences: BuildPreferences): BuildResult => {
  const candidates = generateCandidates(preferences).map((candidate) => withScoring(candidate, preferences));

  const sortedCandidates = candidates.sort((left, right) => right.scoreBreakdown.total - left.scoreBreakdown.total);
  const [bestBuild, ...alternatives] = sortedCandidates;

  if (!bestBuild) {
    throw new Error('Unable to generate candidate builds from current preferences.');
  }

  return {
    bestBuild,
    alternatives,
  };
};
