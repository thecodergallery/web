var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

export interface TactileKey {
  label: string;
  /** KeyboardEvent.code or .key to match, like 'Space' or 'Enter'. Defaults to the label. */
  code?: string;
  /** Width in key units. */
  width?: number;
  /** Accessible name, if the label is a symbol. */
  aria?: string;
  color?: string;
  textColor?: string;
}

const norm = (k: string | TactileKey): TactileKey => (typeof k === 'string' ? { label: k } : k);
const toggle = (s: Set<number>, i: number, on: boolean) => {
  if (s.has(i) === on) return s;
  const next = new Set(s);
  if (on) next.add(i);
  else next.delete(i);
  return next;
};
// the side wall, dished cap and pressed state live on data attributes
const STYLES = \`[data-tk-key]{background:linear-gradient(150deg,#ffffff44,#00000017 64%,#ffffff44),var(--tk-color);box-shadow:inset 0 2px 2px #ffffffaf,inset 0 -2px 3px #0000001e,0 var(--tk-depth) 0 var(--tk-side),0 calc(var(--tk-depth) + 4px) 14px rgba(0,0,0,.28);transition:transform 90ms cubic-bezier(0.3,1.5,0.5,1),box-shadow 90ms cubic-bezier(0.3,1.5,0.5,1);-webkit-tap-highlight-color:transparent}
[data-tk-key]::before{content:'';position:absolute;inset:6% 9% 12%;background:linear-gradient(155deg,#0000000b,#ffffff38),var(--tk-color);border-radius:calc(var(--tk-size)*.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -1px 0 rgba(0,0,0,.08);pointer-events:none}
[data-tk-key][data-down]{transform:translateY(calc(var(--tk-depth) - 1px));box-shadow:0 3px 0 rgb(0 0 0 / 0.32), 0 1px 0 var(--tk-side);transition-duration:40ms}
@media (prefers-reduced-motion:reduce){[data-tk-key]{transition:none}}\`;

const matches = (k: TactileKey, e: KeyboardEvent) => (k.code ? k.code === e.code || k.code === e.key : k.label.toLowerCase() === e.key.toLowerCase());

/**
 * TactileKeys — chunky 3D keycaps that press down when you click them
 * or type the matching key on your keyboard. Individual colours, a beveled side
 * wall and a soft drop shadow. Pass strings, or objects with a label,
 * a key code and a width in key units. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface TactileKeysProps {
  keys?: (string | TactileKey)[];
  /** Px for a 1-unit key. */
  size?: number;
  /** Px of side wall. */
  depth?: number;
  gap?: number;
  color?: string;
  textColor?: string;
  /** Side wall colour. Defaults to a darker shade of color. */
  sideColor?: string;
  /** Press along with the real keyboard. */
  keyboard?: boolean;
  /** Called with the key's code or label on each press. */
  onPress?: ((key: string) => void) | null;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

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
}: TactileKeysProps) {
  const list = keys.map(norm);
  const [down, setDown] = useState<Set<number>>(() => new Set());
  const live = useRef({ list, onPress });
  useEffect(() => { live.current = { list, onPress }; });

  const press = (i: number, on: boolean) => setDown((s) => toggle(s, i, on));

  useEffect(() => {
    if (!keyboard) return undefined;
    const set = (i: number, on: boolean) => setDown((s) => toggle(s, i, on));
    const onDown = (e: KeyboardEvent) => {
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
    const onUp = (e: KeyboardEvent) => live.current.list.forEach((k, i) => matches(k, e) && set(i, false));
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
    <div data-mech="tactile-keys" id={id}
      className={\`inline-flex flex-wrap gap-[var(--tk-gap)] pb-[var(--tk-depth)] \${className}\`}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
        '--tk-size': \`\${size}px\`,
        '--tk-depth': \`\${depth}px\`,
        '--tk-gap': \`\${gap}px\`,
        rowGap: gap + depth,
        '--tk-color': color ?? 'var(--cg-card, #f4f4f5)',
        '--tk-text': textColor ?? 'var(--cg-fg, #101011)',
        '--tk-side': sideColor || 'color-mix(in srgb, var(--tk-color) 68%, #000)',
      } as CSSProperties}
    >
      <style>{STYLES}</style>
      {list.map((k, i) => (
        <button
          key={i}
          type="button"
          data-tk-key=""
          className="relative h-[var(--tk-size)] cursor-pointer touch-manipulation rounded-[calc(var(--tk-size)*0.2)] border-0 bg-[var(--tk-color)] p-0 text-[length:calc(var(--tk-size)*0.34)] font-semibold text-[var(--tk-text)] [font-family:inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--cg-focus,var(--cg-fg,CanvasText))] focus-visible:outline-offset-[calc(var(--tk-depth)_+_3px)]"
          data-down={down.has(i) || undefined}
          style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
            width: \`calc(var(--tk-size) * \${k.width ?? 1} + var(--tk-gap) * \${(k.width ?? 1) - 1})\`,
            '--tk-color': k.color,
            '--tk-text': k.textColor,
            '--tk-side': k.color ? \`color-mix(in srgb, \${k.color} 65%, #000)\` : undefined,
          } as CSSProperties}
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
          <span className="relative grid h-full -translate-y-[3%] select-none place-items-center">{k.label}</span>
        </button>
      ))}
    </div>
  );
}
`;export{e as default};