var e=`import './BorderBeam.css';\r
\r
/**\r
 * BorderBeam — a card whose border carries a travelling beam of light.\r
 * Pure CSS, works in every modern browser. Zero dependencies.\r
 */\r
export default function BorderBeam({\r
  children,\r
  colors = ['#FF8A3D', '#FF3D8B'],\r
  duration = 4, // seconds per lap\r
  borderWidth = 1.5, // px\r
  radius = 20, // px\r
  className = '',\r
}) {\r
  return (\r
    <div\r
      className={\`border-beam \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)',\r
        '--bb-c1': \`var(--cg-accent, \${colors[0]})\`,\r
        '--bb-c2': \`var(--cg-accent, \${colors[1] || colors[0]})\`,\r
        '--bb-duration': \`\${duration}s\`,\r
        '--bb-width': \`\${borderWidth}px\`,\r
        '--bb-radius': \`\${radius}px\`,\r
      }}\r
    >\r
      <span className="border-beam__spin" aria-hidden="true" />\r
      <div className="border-beam__content">{children}</div>\r
    </div>\r
  );\r
}\r
`;export{e as default};