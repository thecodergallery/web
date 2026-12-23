import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { ACCENTS, setAccent, useAccent } from '@/lib/accent';

/** One key in the header that opens the four accent colours. */
export function AccentSwitch() {
  const accent = useAccent();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="accent-switch"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="nav-icon"
        aria-label={`Accent colour: ${accent.name}`}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="accent-dot" aria-hidden="true" />
      </button>
      {open && (
        <div className="accent-tray" role="group" aria-label="Accent colour">
          {ACCENTS.map((a) => (
            <button
              key={a.id}
              type="button"
              className="accent-key"
              data-accent-key={a.id}
              style={{ background: a.value }}
              aria-label={a.name}
              title={a.name}
              aria-pressed={a.id === accent.id}
              onClick={() => setAccent(a.id)}
            >
              {a.id === accent.id && <Check size={18} strokeWidth={3} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
