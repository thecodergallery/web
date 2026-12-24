var e=`import './BorderBeam.css';

/**
 * BorderBeam — a card whose border carries a travelling beam of light.
 * Pure CSS, works in every modern browser. Zero dependencies.
 */

/** @param {Record<string, any>} props */
export default function BorderBeam({
  children,
  colors,
  theme = 'dark',
  duration = 4,
  borderWidth = 1.5,
  radius = 16,
  id,
  paused = false,
  className = '',
}) {
  return (
    <div
      id={id}
      data-mech="border-beam"
      data-theme={theme}
      className={\`border-beam \${className}\`}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--bb-c1': colors?.[0] ?? 'var(--cg-accent, #FF5A1F)',
        '--bb-c2': colors?.[1] ?? colors?.[0] ?? 'color-mix(in oklab, var(--cg-accent, #FF5A1F), #fff 35%)',
        '--bb-duration': \`\${duration}s\`,
        '--bb-width': \`\${borderWidth}px\`,
        '--bb-radius': \`\${radius}px\`,
      }}
    >
      <span
        data-m="step"
        className="border-beam__spin"
        style={paused ? { animationPlayState: 'paused' } : undefined}
        aria-hidden="true"
      />
      <div className="border-beam__content">{children}</div>
    </div>
  );
}
`;export{e as default};