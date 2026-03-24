import type { JSX } from 'react';
import type { CandidateBuild, SpecialStatName } from '@/types';

interface BuildComparisonProps {
  left: CandidateBuild | null;
  right: CandidateBuild | null;
}

const stats: SpecialStatName[] = ['Strength', 'Perception', 'Endurance', 'Charisma', 'Intelligence', 'Agility', 'Luck'];

export const BuildComparison = ({ left, right }: BuildComparisonProps): JSX.Element => {
  if (!left || !right) {
    return (
      <section className="card">
        <h2>Build Comparison</h2>
        <p>Select a best build and an alternative to compare.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Build Comparison</h2>
      <p>
        {left.id} ({left.scoreBreakdown.total}) vs {right.id} ({right.scoreBreakdown.total})
      </p>
      <table>
        <thead>
          <tr>
            <th>Stat</th>
            <th>{left.id}</th>
            <th>{right.id}</th>
            <th>Δ</th>
          </tr>
        </thead>
        <tbody>
          {stats.map((stat) => {
            const delta = left.specialAllocation[stat] - right.specialAllocation[stat];
            return (
              <tr key={stat}>
                <td>{stat}</td>
                <td>{left.specialAllocation[stat]}</td>
                <td>{right.specialAllocation[stat]}</td>
                <td>{delta}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
};
