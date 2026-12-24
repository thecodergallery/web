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
const matches = (k, e) =>
  k.code ? k.code === e.code || k.code === e.key : k.label.toLowerCase() === e.key.toLowerCase();

/**
 * TactileKeys — chunky 3D keycaps that press down when you click them
 * or type the matching key on your keyboard. Individual colours, a beveled side
 * wall and a soft drop shadow. Pass strings, or objects with a label,
 * a key code and a width in key units. Zero dependencies.
 */

/** @param {Record<string, any>} props */
export default function TactileKeys({
  keys = ['C', 'O', 'D', 'E'],
  size = 64,
  depth = 7,
  gap = 10,
  color,
  textColor,
  sideColor = '',
  keyboard = true,
  onPress = null,
  id,
  className = '',
}) {
  const list = keys.map(norm);
  const [down, setDown] = useState(() => new Set());
  const live = useRef({ list, onPress });
  useEffect(() => {
    live.current = { list, onPress };
  });

  const press = (i, on) => setDown((s) => toggle(s, i, on));

  useEffect(() => {
    if (!keyboard) return undefined;
    const set = (i, on) => setDown((s) => toggle(s, i, on));
    const onDown = (e) => {
      // A focused key answers Enter and Space itself.
      if ((e.key === 'Enter' || e.key === ' ') && e.target instanceof Element && e.target.closest('button, a')) return;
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
    <div
      data-mech="tactile-keys"
      id={id}
      className={\`tactile-keys \${className}\`}
      style={{
        fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--tk-size': \`\${size}px\`,
        '--tk-depth': \`\${depth}px\`,
        '--tk-gap': \`\${gap}px\`,
        rowGap: gap + depth,
        '--tk-color': color ?? 'var(--cg-card, #f4f4f5)',
        '--tk-text': textColor ?? 'var(--cg-fg, #101011)',
        '--tk-side': sideColor || 'color-mix(in srgb, var(--tk-color) 68%, #000)',
      }}
    >
      {list.map((k, i) => (
        <button
          key={i}
          type="button"
          className="tactile-keys__key"
          data-down={down.has(i) || undefined}
          style={{
            fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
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