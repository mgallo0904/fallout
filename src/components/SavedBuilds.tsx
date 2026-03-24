import type { JSX } from 'react';
import type { CandidateBuild } from '@/types';

interface SavedBuildsProps {
  builds: CandidateBuild[];
  onLoad: (build: CandidateBuild) => void;
  onDelete: (buildId: string) => void;
}

export const SavedBuilds = ({ builds, onLoad, onDelete }: SavedBuildsProps): JSX.Element => {
  return (
    <section className="card">
      <h2>Saved Builds</h2>
      {builds.length === 0 ? (
        <p>No saved builds yet.</p>
      ) : (
        <ul>
          {builds.map((build) => (
            <li key={build.id} className="saved-build-row">
              <span>
                {build.id} — {build.scoreBreakdown.total}
              </span>
              <span>
                <button type="button" onClick={() => onLoad(build)}>
                  Load
                </button>
                <button type="button" onClick={() => onDelete(build.id)}>
                  Delete
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
