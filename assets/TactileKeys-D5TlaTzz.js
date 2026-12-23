var e=`import { useEffect, useRef, useState } from 'react';
import './TactileKeys.css';

const norm = (k) => (typeof k === 'string' ? { label: k } : k);
const toggle = (s, i, on) => {
  if (s.has(i) === on) return s;
  const next = new Set(s);
  if (on) next.add(i);
  else next.delete(i);
  return next;
};
const matches = (k, e) => (k.code ? k.code === e.code || k.code === e.key : k.label.toLowerCase() === e.key.toLowerCase());

/**
 * TactileKeys — chunky 3D keycaps that press down when you click them
 * or type the matching key on your keyboard. Individual colours, a beveled side
 * wall and a soft drop shadow. Pass strings, or objects with a label,
 * a key code and a width in key units. Zero dependencies.
 */
/** @param {Record<string, any>} props */
export default function TactileKeys({
  keys = ['C', 'O', 'D', 'E'],
  size = 64, // px for a 1-unit key
  depth = 7, // px of side wall
  gap = 10,
  color = '#f4f4f5',
  textColor = '#101011',
  sideColor = '', // defaults to a darker shade of color
  keyboard = true, // press along with the real keyboard
  onPress = null,
  id,
  className = '',
}) {
  const list = keys.map(norm);
  const [down, setDown] = useState(() => new Set());
  const live = useRef({});
  useEffect(() => { live.current = { list, onPress }; });

  const press = (i, on) => setDown((s) => toggle(s, i, on));

  useEffect(() => {
    if (!keyboard) return undefined;
    const set = (i, on) => setDown((s) => toggle(s, i, on));
    const onDown = (e) => {
      if (e.repeat || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const { list, onPress } = live.current;
      list.forEach((k, i) => {
        if (matches(k, e)) {
          set(i, true);
          onPress?.(k.code ?? k.label);
        }
      });
    };
    const onUp = (e) => live.current.list.forEach((k, i) => matches(k, e) && set(i, false));
    const clear = () => setDown(new Set());
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', clear);
    };
  }, [keyboard]);

  return (
    <div id={id}
      className={\`tactile-keys \${className}\`}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--tk-size': \`\${size}px\`,
        '--tk-depth': \`\${depth}px\`,
        '--tk-gap': \`\${gap}px\`,
        '--tk-color': \`var(--cg-card, \${color})\`,
        '--tk-text': \`var(--cg-fg, \${textColor})\`,
        '--tk-side': sideColor || \`color-mix(in srgb, \${color} 68%, #000)\`,
      }}
    >
      {list.map((k, i) => (
        <button
          key={i}
          type="button"
          className="tactile-keys__key"
          data-down={down.has(i) || undefined}
          style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
            width: \`calc(var(--tk-size) * \${k.width ?? 1} + var(--tk-gap) * \${(k.width ?? 1) - 1})\`,
            '--tk-color': k.color,
            '--tk-text': k.textColor,
            '--tk-side': k.color ? \`color-mix(in srgb, \${k.color} 65%, #000)\` : undefined,
          }}
          aria-label={k.aria ?? k.label}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            press(i, true);
            onPress?.(k.code ?? k.label);
          }}
          onPointerUp={() => press(i, false)}
          onPointerCancel={() => press(i, false)}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) {
              press(i, true);
              onPress?.(k.code ?? k.label);
            }
          }}
          onKeyUp={(e) => (e.key === 'Enter' || e.key === ' ') && press(i, false)}
        >
          <span className="tactile-keys__cap">{k.label}</span>
        </button>
      ))}
    </div>
  );
}
`;export{e as default};