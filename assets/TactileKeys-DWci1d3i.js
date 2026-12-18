var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';\r
\r
export interface TactileKey {\r
  label: string;\r
  /** KeyboardEvent.code or .key to match, like 'Space' or 'Enter'. Defaults to the label. */\r
  code?: string;\r
  /** Width in key units. */\r
  width?: number;\r
  /** Accessible name, if the label is a symbol. */\r
  aria?: string;\r
  color?: string;\r
  textColor?: string;\r
}\r
\r
const norm = (k: string | TactileKey): TactileKey => (typeof k === 'string' ? { label: k } : k);\r
const toggle = (s: Set<number>, i: number, on: boolean) => {\r
  if (s.has(i) === on) return s;\r
  const next = new Set(s);\r
  if (on) next.add(i);\r
  else next.delete(i);\r
  return next;\r
};\r
// the side wall, dished cap and pressed state live on data attributes\r
const STYLES = \`[data-tk-key]{background:linear-gradient(150deg,#ffffff44,#00000017 64%,#ffffff44),var(--tk-color);box-shadow:inset 0 2px 2px #ffffffaf,inset 0 -2px 3px #0000001e,0 var(--tk-depth) 0 var(--tk-side),0 calc(var(--tk-depth) + 4px) 14px rgba(0,0,0,.28);transition:transform 90ms cubic-bezier(.3,.7,.4,1.4),box-shadow 90ms cubic-bezier(.3,.7,.4,1.4);-webkit-tap-highlight-color:transparent}\r
[data-tk-key]::before{content:'';position:absolute;inset:6% 9% 12%;background:linear-gradient(155deg,#0000000b,#ffffff38),var(--tk-color);border-radius:calc(var(--tk-size)*.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -1px 0 rgba(0,0,0,.08);pointer-events:none}\r
[data-tk-key][data-down]{transform:translateY(calc(var(--tk-depth) - 1px));box-shadow:0 1px 0 var(--tk-side),0 2px 5px rgba(0,0,0,.25);transition-duration:40ms}\r
@media (prefers-reduced-motion:reduce){[data-tk-key]{transition:none}}\`;\r
\r
const matches = (k: TactileKey, e: KeyboardEvent) => (k.code ? k.code === e.code || k.code === e.key : k.label.toLowerCase() === e.key.toLowerCase());\r
\r
/**\r
 * TactileKeys — chunky 3D keycaps that press down when you click them\r
 * or type the matching key on your keyboard. Individual colours, a beveled side\r
 * wall and a soft drop shadow. Pass strings, or objects with a label,\r
 * a key code and a width in key units. Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface TactileKeysProps {\r
  keys?: (string | TactileKey)[];\r
  /** Px for a 1-unit key. */\r
  size?: number;\r
  /** Px of side wall. */\r
  depth?: number;\r
  gap?: number;\r
  color?: string;\r
  textColor?: string;\r
  /** Side wall colour. Defaults to a darker shade of color. */\r
  sideColor?: string;\r
  /** Press along with the real keyboard. */\r
  keyboard?: boolean;\r
  /** Called with the key's code or label on each press. */\r
  onPress?: ((key: string) => void) | null;\r
  className?: string;\r
}\r
\r
export default function TactileKeys({\r
  keys = ['C', 'O', 'D', 'E'],\r
  size = 64,\r
  depth = 7,\r
  gap = 10,\r
  color = '#ECE8DF',\r
  textColor = '#121210',\r
  sideColor = '',\r
  keyboard = true,\r
  onPress = null,\r
  className = '',\r
}: TactileKeysProps) {\r
  const list = keys.map(norm);\r
  const [down, setDown] = useState<Set<number>>(() => new Set());\r
  const live = useRef({ list, onPress });\r
  useEffect(() => { live.current = { list, onPress }; });\r
\r
  const press = (i: number, on: boolean) => setDown((s) => toggle(s, i, on));\r
\r
  useEffect(() => {\r
    if (!keyboard) return undefined;\r
    const set = (i: number, on: boolean) => setDown((s) => toggle(s, i, on));\r
    const onDown = (e: KeyboardEvent) => {\r
      if (e.repeat || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;\r
      const { list, onPress } = live.current;\r
      list.forEach((k, i) => {\r
        if (matches(k, e)) {\r
          set(i, true);\r
          onPress?.(k.code ?? k.label);\r
        }\r
      });\r
    };\r
    const onUp = (e: KeyboardEvent) => live.current.list.forEach((k, i) => matches(k, e) && set(i, false));\r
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
      className={\`inline-flex flex-wrap gap-[var(--tk-gap)] pb-[var(--tk-depth)] \${className}\`}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)',\r
        '--tk-size': \`\${size}px\`,\r
        '--tk-depth': \`\${depth}px\`,\r
        '--tk-gap': \`\${gap}px\`,\r
        '--tk-color': \`var(--cg-card, \${color})\`,\r
        '--tk-text': \`var(--cg-fg, \${textColor})\`,\r
        '--tk-side': sideColor || \`color-mix(in srgb, \${color} 68%, #000)\`,\r
      } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      {list.map((k, i) => (\r
        <button\r
          key={i}\r
          type="button"\r
          data-tk-key=""\r
          className="relative h-[var(--tk-size)] cursor-pointer touch-manipulation rounded-[calc(var(--tk-size)*0.2)] border-0 bg-[var(--tk-color)] p-0 text-[length:calc(var(--tk-size)*0.34)] font-semibold text-[var(--tk-text)] [font-family:inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--cg-focus,var(--cg-fg,CanvasText))] focus-visible:outline-offset-[calc(var(--tk-depth)_+_3px)]"\r
          data-down={down.has(i) || undefined}\r
          style={{ fontFamily: 'var(--cg-font-body, revert-layer)',\r
            width: \`calc(var(--tk-size) * \${k.width ?? 1} + var(--tk-gap) * \${(k.width ?? 1) - 1})\`,\r
            '--tk-color': k.color,\r
            '--tk-text': k.textColor,\r
            '--tk-side': k.color ? \`color-mix(in srgb, \${k.color} 65%, #000)\` : undefined,\r
          } as CSSProperties}\r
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
          <span className="relative grid h-full -translate-y-[3%] select-none place-items-center">{k.label}</span>\r
        </button>\r
      ))}\r
    </div>\r
  );\r
}\r
`;export{e as default};