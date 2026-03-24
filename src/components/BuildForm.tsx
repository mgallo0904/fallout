import { useMemo, useState } from 'react';
import type { ChangeEvent, FormEvent, JSX } from 'react';
import { DEFAULT_BUILD_PREFERENCES } from '@/constants/defaults';
import { legendaryPerks, mutations, perks, weaponArchetypes } from '@/data';
import type { BuildFocus, BuildPreferences, MutationMode } from '@/types';

interface BuildFormProps {
  onSubmit: (preferences: BuildPreferences) => void;
}

const FOCUS_OPTIONS: BuildFocus[] = ['Damage', 'Survivability', 'Balanced', 'Utility', 'AP', 'Bossing', 'Farming'];
const MUTATION_MODES: MutationMode[] = ['UserSelectedOnly', 'AssistiveRecommendation', 'FullyOptimized'];

const mapMultiSelectValues = (event: ChangeEvent<HTMLSelectElement>): string[] =>
  Array.from(event.currentTarget.selectedOptions).map((option) => option.value);

export const BuildForm = ({ onSubmit }: BuildFormProps): JSX.Element => {
  const [preferences, setPreferences] = useState<BuildPreferences>(DEFAULT_BUILD_PREFERENCES);

  const availablePlaystyles = useMemo(
    () => ['damage', 'survivability', 'balanced', 'utility', 'vats', 'bossing', 'farming', 'team-tank', 'power-armor', 'low-health'],
    [],
  );

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    onSubmit(preferences);
  };

  return (
    <form className="card" onSubmit={submit}>
      <h2>Build Inputs</h2>
      <div className="grid">
        <label>
          Weapon Type
          <select
            value={preferences.weaponType}
            onChange={(event) =>
              setPreferences((current) => ({
                ...current,
                weaponType: event.currentTarget.value,
                weaponArchetype: event.currentTarget.value,
              }))
            }
          >
            {weaponArchetypes.map((archetype) => (
              <option key={archetype.id} value={archetype.id}>
                {archetype.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Playstyle
          <select
            value={preferences.playstyle}
            onChange={(event) => setPreferences((current) => ({ ...current, playstyle: event.currentTarget.value }))}
          >
            {availablePlaystyles.map((playstyle) => (
              <option key={playstyle} value={playstyle}>
                {playstyle}
              </option>
            ))}
          </select>
        </label>

        <label>
          Focus
          <select
            value={preferences.focus}
            onChange={(event) => setPreferences((current) => ({ ...current, focus: event.currentTarget.value as BuildFocus }))}
          >
            {FOCUS_OPTIONS.map((focus) => (
              <option key={focus} value={focus}>
                {focus}
              </option>
            ))}
          </select>
        </label>

        <label>
          Mutation Mode
          <select
            value={preferences.mutationMode}
            onChange={(event) => setPreferences((current) => ({ ...current, mutationMode: event.currentTarget.value as MutationMode }))}
          >
            {MUTATION_MODES.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="toggles">
        <label>
          <input
            type="checkbox"
            checked={preferences.usesVATS}
            onChange={(event) => setPreferences((current) => ({ ...current, usesVATS: event.currentTarget.checked }))}
          />
          Uses V.A.T.S.
        </label>
        <label>
          <input
            type="checkbox"
            checked={preferences.isPowerArmor}
            onChange={(event) => setPreferences((current) => ({ ...current, isPowerArmor: event.currentTarget.checked }))}
          />
          Power Armor
        </label>
        <label>
          <input
            type="checkbox"
            checked={preferences.isLowHealth}
            onChange={(event) => setPreferences((current) => ({ ...current, isLowHealth: event.currentTarget.checked }))}
          />
          Low Health
        </label>
      </div>

      <div className="grid">
        <label>
          Required Perks
          <select
            multiple
            value={preferences.requiredPerkIds}
            onChange={(event) => setPreferences((current) => ({ ...current, requiredPerkIds: mapMultiSelectValues(event) }))}
          >
            {perks.map((perk) => (
              <option key={perk.id} value={perk.id}>
                {perk.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Excluded Perks
          <select
            multiple
            value={preferences.excludedPerkIds}
            onChange={(event) => setPreferences((current) => ({ ...current, excludedPerkIds: mapMultiSelectValues(event) }))}
          >
            {perks.map((perk) => (
              <option key={perk.id} value={perk.id}>
                {perk.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Selected Mutations
          <select
            multiple
            value={preferences.selectedMutationIds}
            onChange={(event) => setPreferences((current) => ({ ...current, selectedMutationIds: mapMultiSelectValues(event) }))}
          >
            {mutations.map((mutation) => (
              <option key={mutation.id} value={mutation.id}>
                {mutation.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Selected Legendary Perks
          <select
            multiple
            value={preferences.selectedLegendaryPerkIds}
            onChange={(event) =>
              setPreferences((current) => ({
                ...current,
                selectedLegendaryPerkIds: mapMultiSelectValues(event),
              }))
            }
          >
            {legendaryPerks.map((perk) => (
              <option key={perk.id} value={perk.id}>
                {perk.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button type="submit">Generate Optimized Build</button>
    </form>
  );
};
