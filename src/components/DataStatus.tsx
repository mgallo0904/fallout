import type { JSX } from 'react';
import { legendaryPerks, mutations, perks, weaponArchetypes } from '@/data';

export const DataStatus = (): JSX.Element => {
  const warnings: string[] = [];
  if (perks.length < 15) warnings.push('Perk data is still shallow for broad optimization.');
  if (mutations.length < 6) warnings.push('Mutation coverage is below baseline target.');
  if (legendaryPerks.length < 6) warnings.push('Legendary perk coverage is below baseline target.');

  return (
    <section className="card">
      <h2>Data Status</h2>
      <ul>
        <li>Perks: {perks.length}</li>
        <li>Mutations: {mutations.length}</li>
        <li>Legendary Perks: {legendaryPerks.length}</li>
        <li>Weapon Archetypes: {weaponArchetypes.length}</li>
      </ul>
      {warnings.length > 0 && (
        <>
          <h3>Warnings</h3>
          <ul>
            {warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
};
