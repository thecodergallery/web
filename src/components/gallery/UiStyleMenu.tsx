import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import type { UiStyle } from '@/registry';

const STYLES: { id: UiStyle; name: string; hint: string }[] = [
  { id: 'mechanical', name: 'Mechanical', hint: 'Default. Solid edges, keys that press' },
  { id: 'glass', name: 'Glass', hint: 'See-through layers over a picture' },
  { id: 'soft', name: 'Soft', hint: 'Gentle shadows, buttons that squash' },
];

/** Picks the look of the component: it changes the preview, the code and the install command. */
export function UiStyleMenu({ value, onChange, ready, same = false }: { value: UiStyle; onChange: (ui: UiStyle) => void; ready: (ui: UiStyle) => boolean; same?: boolean }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    root.current?.querySelector<HTMLInputElement>('input:checked')?.focus();
    const away = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };

  return (
    <div
      ref={root}
      className="lib-look"
      onKeyDown={(e) => {
        if (!open || (e.key !== 'Escape' && e.key !== 'Enter') || e.target === button.current) return;
        e.preventDefault();
        e.stopPropagation();
        close();
      }}
      onBlur={(e) => e.relatedTarget instanceof Node && !root.current?.contains(e.relatedTarget) && setOpen(false)}
    >
      <button ref={button} type="button" className="lib-pill" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span className="lib-look-label">UI style</span>
        {STYLES.find((s) => s.id === value)!.name}
        <ChevronDown size={15} aria-hidden="true" />
      </button>
      {open && (
        <fieldset id={id} className="lib-look-list">
          <legend className="sr-only">UI style</legend>
          {STYLES.map((s) => (
            <label key={s.id} className="lib-look-item">
              <input type="radio" name={id} value={s.id} checked={value === s.id} disabled={!ready(s.id)} onChange={() => onChange(s.id)} onClick={(e) => e.detail > 0 && close()} />
              <span>
                <b>{s.name}</b>
                <small>{ready(s.id) ? s.hint : same ? 'Not needed: this one looks the same in every style' : 'Not ready for this component yet'}</small>
              </span>
              <Check size={16} aria-hidden="true" />
            </label>
          ))}
        </fieldset>
      )}
    </div>
  );
}
