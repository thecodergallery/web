var e=`import './BorderBeam.css';

/**
 * BorderBeam — a card whose border carries a travelling beam of light.
 * Pure CSS, works in every modern browser. Zero dependencies.
 */
/** @param {Record<string, any>} props */
export default function BorderBeam({
  children,
  colors = ['#FF5A1F', '#FFC400'],
  duration = 4, // seconds per lap
  borderWidth = 1.5, // px
  radius = 16, // px
  id,
  className = '',
}) {
  return (
    <div id={id}
      data-mech="border-beam"
      className={\`border-beam \${className}\`}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--bb-c1': \`var(--cg-accent, \${colors[0]})\`,
        '--bb-c2': \`var(--cg-accent, \${colors[1] || colors[0]})\`,
        '--bb-duration': \`\${duration}s\`,
        '--bb-width': \`\${borderWidth}px\`,
        '--bb-radius': \`\${radius}px\`,
      }}
    >
      <span data-m="step" className="border-beam__spin" aria-hidden="true" />
      <div className="border-beam__content">{children}</div>
    </div>
  );
}
`;export{e as default};