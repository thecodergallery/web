var e=`import './ShinyText.css';\r
\r
/**\r
 * ShinyText — a light sweep that glides across text on a loop.\r
 * Pure CSS animation. Zero dependencies.\r
 */\r
export default function ShinyText({\r
  text = 'Shiny text',\r
  speed = 3, // seconds per sweep\r
  baseColor = '#8A93A0',\r
  shineColor = '#FFFFFF',\r
  disabled = false,\r
  className = '',\r
}) {\r
  return (\r
    <span\r
      className={\`shiny-text \${disabled ? 'is-disabled' : ''} \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))',\r
        '--shiny-speed': \`\${speed}s\`,\r
        '--shiny-base': \`var(--cg-fg, \${baseColor})\`,\r
        '--shiny-shine': \`var(--cg-accent, \${shineColor})\`,\r
      }}\r
    >\r
      {text}\r
    </span>\r
  );\r
}\r
`;export{e as default};