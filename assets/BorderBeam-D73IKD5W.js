var e=`import './BorderBeam.css';

/**
 * BorderBeam — a card whose border carries a travelling beam of light.
 * Pure CSS, works in every modern browser. Zero dependencies.
 */
export default function BorderBeam({
  children,
  colors = ['#FF8A3D', '#FF3D8B'],
  duration = 4, // seconds per lap
  borderWidth = 1.5, // px
  radius = 20, // px
  className = '',
}) {
  return (
    <div
      className={\`border-beam \${className}\`}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)',
        '--bb-c1': \`var(--cg-accent, \${colors[0]})\`,
        '--bb-c2': \`var(--cg-accent, \${colors[1] || colors[0]})\`,
        '--bb-duration': \`\${duration}s\`,
        '--bb-width': \`\${borderWidth}px\`,
        '--bb-radius': \`\${radius}px\`,
      }}
    >
      <span className="border-beam__spin" aria-hidden="true" />
      <div className="border-beam__content">{children}</div>
    </div>
  );
}
`;export{e as default};