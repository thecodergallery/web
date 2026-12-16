import type { Flavor } from '@/registry';

/** Two small segmented controls: JS / TS and CSS / Tailwind. */
export function FlavorSwitch({
  value,
  onChange,
  className = '',
}: {
  value: Flavor;
  onChange: (f: Flavor) => void;
  className?: string;
}) {
  const seg = (label: string, on: boolean, set: () => void) => (
    <button
      key={label}
      type="button"
      onClick={set}
      aria-pressed={on}
      className="lib-seg-btn"
      title={label === 'TS' ? 'TypeScript' : label === 'JS' ? 'JavaScript' : label}
    >
      {label}
    </button>
  );
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <div className="lib-seg" role="group" aria-label="Language">
        {seg('JS', value.lang === 'js', () => onChange({ ...value, lang: 'js' }))}
        {seg('TS', value.lang === 'ts', () => onChange({ ...value, lang: 'ts' }))}
      </div>
      <div className="lib-seg" role="group" aria-label="Styling">
        {seg('CSS', value.styling === 'css', () => onChange({ ...value, styling: 'css' }))}
        {seg('Tailwind', value.styling === 'tw', () => onChange({ ...value, styling: 'tw' }))}
      </div>
    </div>
  );
}
