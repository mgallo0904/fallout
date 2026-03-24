import { useMemo, useState } from 'react';
import type { JSX } from 'react';
import { BuildComparison, BuildForm, BuildResults, DataStatus, SavedBuilds } from '@/components';
import { generateBuild } from '@/engine';
import { persistSavedBuilds } from '@/utils/storage';
import type { BuildPreferences, BuildResult, CandidateBuild } from '@/types';

interface AppProps {
  initialSavedBuilds: CandidateBuild[];
}

const uniqueId = (candidateId: string): string => `${candidateId}-${Date.now()}`;

export const App = ({ initialSavedBuilds }: AppProps): JSX.Element => {
  const [result, setResult] = useState<BuildResult | null>(null);
  const [savedBuilds, setSavedBuilds] = useState<CandidateBuild[]>(initialSavedBuilds);

  const handleSubmit = (preferences: BuildPreferences): void => {
    const nextResult = generateBuild(preferences);
    setResult(nextResult);
  };

  const saveCurrentBuild = (): void => {
    if (!result) return;

    const nextSaved = [
      {
        ...result.bestBuild,
        id: uniqueId(result.bestBuild.id),
      },
      ...savedBuilds,
    ];

    setSavedBuilds(nextSaved);
    persistSavedBuilds(nextSaved);
  };

  const loadSavedBuild = (build: CandidateBuild): void => {
    setResult({ bestBuild: build, alternatives: [] });
  };

  const deleteSavedBuild = (buildId: string): void => {
    const nextSaved = savedBuilds.filter((build) => build.id !== buildId);
    setSavedBuilds(nextSaved);
    persistSavedBuilds(nextSaved);
  };

  const comparisonAlternative = useMemo(() => {
    if (!result || result.alternatives.length === 0) {
      return null;
    }

    return result.alternatives[0] ?? null;
  }, [result]);

  return (
    <main className="layout">
      <h1>Fallout 76 Build Planner</h1>
      <BuildForm onSubmit={handleSubmit} />
      <div className="actions">
        <button type="button" disabled={!result} onClick={saveCurrentBuild}>
          Save Best Build
        </button>
      </div>
      <BuildResults result={result} />
      <BuildComparison left={result ? result.bestBuild : null} right={comparisonAlternative} />
      <SavedBuilds builds={savedBuilds} onLoad={loadSavedBuild} onDelete={deleteSavedBuild} />
      <DataStatus />
    </main>
  );
};

export default App;
