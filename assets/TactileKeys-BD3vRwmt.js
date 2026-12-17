var e=`import { useEffect, useRef, useState } from 'react';\r
import './TactileKeys.css';\r
\r
const norm = (k) => (typeof k === 'string' ? { label: k } : k);\r
const toggle = (s, i, on) => {\r
  if (s.has(i) === on) return s;\r
  const next = new Set(s);\r
  if (on) next.add(i);\r
  else next.delete(i);\r
  return next;\r
};\r
const matches = (k, e) => (k.code ? k.code === e.code || k.code === e.key : k.label.toLowerCase() === e.key.toLowerCase());\r
\r
/**\r
 * TactileKeys — chunky 3D keycaps that press down when you click them\r
 * or type the matching key on your keyboard. Individual colours, a beveled side\r
 * wall and a soft drop shadow. Pass strings, or objects with a label,\r
 * a key code and a width in key units. Zero dependencies.\r
 */\r
export default function TactileKeys({\r
  keys = ['C', 'O', 'D', 'E'],\r
  size = 64, // px for a 1-unit key\r
  depth = 7, // px of side wall\r
  gap = 10,\r
  color = '#ECE8DF',\r
  textColor = '#121210',\r
  sideColor = '', // defaults to a darker shade of color\r
  keyboard = true, // press along with the real keyboard\r
  onPress = null,\r
  className = '',\r
}) {\r
  const list = keys.map(norm);\r
  const [down, setDown] = useState(() => new Set());\r
  const live = useRef({});\r
  useEffect(() => { live.current = { list, onPress }; });\r
\r
  const press = (i, on) => setDown((s) => toggle(s, i, on));\r
\r
  useEffect(() => {\r
    if (!keyboard) return undefined;\r
    const set = (i, on) => setDown((s) => toggle(s, i, on));\r
    const onDown = (e) => {\r
      if (e.repeat || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;\r
      const { list, onPress } = live.current;\r
      list.forEach((k, i) => {\r
        if (matches(k, e)) {\r
          set(i, true);\r
          onPress?.(k.code ?? k.label);\r
        }\r
      });\r
    };\r
    const onUp = (e) => live.current.list.forEach((k, i) => matches(k, e) && set(i, false));\r
    const clear = () => setDown(new Set());\r
    window.addEventListener('keydown', onDown);\r
    window.addEventListener('keyup', onUp);\r
    window.addEventListener('blur', clear);\r
    return () => {\r
      window.removeEventListener('keydown', onDown);\r
      window.removeEventListener('keyup', onUp);\r
      window.removeEventListener('blur', clear);\r
    };\r
  }, [keyboard]);\r
\r
  return (\r
    <div\r
      className={\`tactile-keys \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)',\r
        '--tk-size': \`\${size}px\`,\r
        '--tk-depth': \`\${depth}px\`,\r
        '--tk-gap': \`\${gap}px\`,\r
        '--tk-color': \`var(--cg-card, \${color})\`,\r
        '--tk-text': \`var(--cg-fg, \${textColor})\`,\r
        '--tk-side': sideColor || \`color-mix(in srgb, \${color} 68%, #000)\`,\r
      }}\r
    >\r
      {list.map((k, i) => (\r
        <button\r
          key={i}\r
          type="button"\r
          className="tactile-keys__key"\r
          data-down={down.has(i) || undefined}\r
          style={{ fontFamily: 'var(--cg-font-body, revert-layer)',\r
            width: \`calc(var(--tk-size) * \${k.width ?? 1} + var(--tk-gap) * \${(k.width ?? 1) - 1})\`,\r
            '--tk-color': k.color,\r
            '--tk-text': k.textColor,\r
            '--tk-side': k.color ? \`color-mix(in srgb, \${k.color} 65%, #000)\` : undefined,\r
          }}\r
          aria-label={k.aria ?? k.label}\r
          onPointerDown={(e) => {\r
            e.currentTarget.setPointerCapture?.(e.pointerId);\r
            press(i, true);\r
            onPress?.(k.code ?? k.label);\r
          }}\r
          onPointerUp={() => press(i, false)}\r
          onPointerCancel={() => press(i, false)}\r
          onKeyDown={(e) => {\r
            if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {\r
              press(i, true);\r
              onPress?.(k.code ?? k.label);\r
            }\r
          }}\r
          onKeyUp={(e) => (e.key === 'Enter' || e.key === ' ') && press(i, false)}\r
        >\r
          <span className="tactile-keys__cap">{k.label}</span>\r
        </button>\r
      ))}\r
    </div>\r
  );\r
}\r
`;export{e as default};