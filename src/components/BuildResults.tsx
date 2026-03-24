import type { JSX } from 'react';
import type { BuildResult, ScoreBreakdown, SpecialAllocation } from '@/types';

interface BuildResultsProps {
  result: BuildResult | null;
}

const renderNumericObject = (allocation: SpecialAllocation | ScoreBreakdown): JSX.Element => (
  <ul>
    {Object.entries(allocation).map(([stat, value]) => (
      <li key={stat}>
        {stat}: {value}
      </li>
    ))}
  </ul>
);

export const BuildResults = ({ result }: BuildResultsProps): JSX.Element => {
  if (!result) {
    return (
      <section className="card">
        <h2>Build Results</h2>
        <p>No build generated yet.</p>
      </section>
    );
  }

  const { bestBuild, alternatives } = result;

  return (
    <section className="card">
      <h2>Best Build: {bestBuild.id}</h2>
      <h3>Explanation</h3>
      <ul>
        {bestBuild.explanation.map((line, index) => (
          <li key={`${line}-${index}`}>{line}</li>
        ))}
      </ul>

      <h3>SPECIAL Allocation</h3>
      {renderNumericObject(bestBuild.specialAllocation)}

      <h3>Perks</h3>
      <ul>
        {bestBuild.selectedPerks.map((perk) => (
          <li key={perk.id}>
            {perk.name} ({perk.stat} {perk.cost})
          </li>
        ))}
      </ul>

      <h3>Legendary Perks</h3>
      <ul>
        {bestBuild.selectedLegendaryPerks.map((perk) => (
          <li key={perk.id}>{perk.name}</li>
        ))}
      </ul>

      <h3>Mutations</h3>
      <ul>
        {bestBuild.selectedMutations.map((mutation) => (
          <li key={mutation.id}>{mutation.name}</li>
        ))}
      </ul>

      <h3>Warnings</h3>
      {bestBuild.warnings.length > 0 ? (
        <ul>
          {bestBuild.warnings.map((warning, index) => (
            <li key={`${warning}-${index}`}>{warning}</li>
          ))}
        </ul>
      ) : (
        <p>No warnings.</p>
      )}

      <h3>Score Breakdown</h3>
      {renderNumericObject(bestBuild.scoreBreakdown)}

      <h3>Alternatives</h3>
      <ul>
        {alternatives.map((candidate) => (
          <li key={candidate.id}>
            {candidate.id}: {candidate.scoreBreakdown.total}
          </li>
        ))}
      </ul>
    </section>
  );
};
