var e=`import { useEffect, useRef, useState, type ReactNode } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='modal'] {
  --m-a: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='modal'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Drop: falls onto its stop with a short bounce. */
[data-mech] [data-m~='drop'] {
  animation: m-drop 0.34s var(--m-snap);
}
@keyframes m-drop {
  from {
    translate: 0 -16px;
  }
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export type ModalAction = { label: ReactNode; onClick?: () => void };
export type ModalVariant = 'solid' | 'outline' | 'ghost';

export interface ModalProps {
  primaryAction?: ModalAction;
  secondaryAction?: ModalAction;
  primaryVariant?: ModalVariant;
  secondaryVariant?: ModalVariant;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: ReactNode;
  title?: string;
  children?: ReactNode;

  theme?: 'light' | 'dark';
  accent?: string;
  className?: string;
}
export default function Modal({
  open,
  onOpenChange,
  primaryAction,
  secondaryAction,
  primaryVariant = 'solid',
  secondaryVariant = 'outline',
  trigger = 'Open dialog',
  title = 'Details',
  children,
  theme = 'dark',
  accent = '#FF5A1F',
  className = '',
}: ModalProps) {
  const accentColor = 'var(--cg-accent, ' + accent + ')';
  function action(item: ModalAction | undefined, variant: ModalVariant) {
    if (!item) return null;
    const solid = variant === 'solid';
    return (
      <button
        data-m={solid ? 'main' : 'plain'}
        type="button"
        onClick={() => (item.onClick ? item.onClick() : change(false))}
        style={{
          cursor: 'pointer',
          font: 'inherit',
          borderRadius: 999,
          padding: '10px 18px',
          border: '1px solid ' + (variant === 'ghost' ? 'transparent' : accentColor),
          background: solid ? accentColor : 'transparent',
          color: solid
            ? 'var(--cg-on-accent, oklch(from ' + accentColor + ' clamp(0, (0.64 - l) * 1000, 1) 0 0))'
            : accentColor,
        }}
      >
        {item.label}
      </button>
    );
  }
  const [local, setLocal] = useState(false);
  const visible = open ?? local;
  const ref = useRef<HTMLDialogElement>(null);
  function change(next: boolean) {
    if (open === undefined) setLocal(next);
    onOpenChange?.(next);
  }
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !visible) return;
    const previous = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [visible]);
  return (
    <>
      {trigger != null && (
        <button data-m="main" data-mech="modal"
          className="rounded-[10px] px-5 py-3 cursor-pointer active:[translate:0_2px]"
          style={{
            fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
            background: accentColor,
            color: 'var(--cg-on-accent, oklch(from ' + accentColor + ' clamp(0, (0.64 - l) * 1000, 1) 0 0))',
            boxShadow: '0 4px 0 color-mix(in oklab, ' + accentColor + ', #000 48%)',
          }}
          type="button"
          aria-haspopup="dialog"
          onClick={() => change(true)}
        >
          {trigger}
        </button>
      )}
      <dialog data-m="drop" data-mech="modal" data-theme={theme}
        ref={ref}
        aria-modal="true"
        aria-label={title}
        className={
          'm-auto w-[min(90vw,28rem)] max-h-[85dvh] overflow-auto rounded-[16px] border p-6 backdrop:bg-black/60 ' +
          className
        }
        style={{ ['--m-accent-prop' as string]: accent, 
          fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)',
          background: theme === 'dark' ? 'var(--cg-card,#232328)' : 'var(--cg-card,#ffffff)',
          color: theme === 'dark' ? 'var(--cg-fg,#f4f4f5)' : 'var(--cg-fg,#101011)',
          borderColor: 'var(--cg-border, var(--cg-accent, ' + accent + '))',
        }}
        onCancel={(e) => {
          e.preventDefault();
          change(false);
        }}
        onClose={(e) => {
          if (!e.currentTarget.open && visible) change(false);
        }}
        onKeyDown={(e) => {
          if (e.key !== 'Tab') return;
          const nodes = Array.from(
            e.currentTarget.querySelectorAll<HTMLElement>(
              'a[href],button,input,textarea,select,[tabindex],[contenteditable]',
            ),
          ).filter((el) => el.tabIndex >= 0 && !el.matches(':disabled') && el.getClientRects().length);
          const first = nodes[0],
            last = nodes[nodes.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last?.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first?.focus();
          }
        }}
      >
        <header className="flex justify-between items-center mb-4 text-xl [&>button]:cursor-pointer">
          <strong
            style={{
              fontFamily:
                'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))',
            }}
          >
            {title}
          </strong>
          <button
            style={{ minWidth: 40, minHeight: 40, margin: '-6px -8px -6px 0', fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
            type="button"
            aria-label="Close dialog"
            onClick={() => change(false)}
          >
            ×
          </button>
        </header>
        {children}
        {(primaryAction || secondaryAction) && (
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
            {action(secondaryAction, secondaryVariant)}
            {action(primaryAction, primaryVariant)}
          </div>
        )}
      <style>{mech}</style></dialog>
    </>
  );
}
`;export{e as default};