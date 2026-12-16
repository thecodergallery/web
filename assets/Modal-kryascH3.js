var e=`import { useEffect, useRef, useState, type ReactNode } from 'react';
export interface ModalProps {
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
  trigger = 'Open dialog',
  title = 'Details',
  children,
  theme = 'dark',
  accent = '#72e6bd',
  className = '',
}: ModalProps) {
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
        <button
          className="rounded-full px-5 py-3 text-black cursor-pointer"
          style={{ background: 'var(--cg-accent, ' + accent + ')' }}
          type="button"
          aria-haspopup="dialog"
          onClick={() => change(true)}
        >
          {trigger}
        </button>
      )}
      <dialog
        ref={ref}
        aria-modal="true"
        aria-label={title}
        className={
          'm-auto w-[min(90vw,28rem)] max-h-[85dvh] overflow-auto rounded-2xl border p-6 backdrop:bg-black/60 ' +
          className
        }
        style={{
          background: theme === 'dark' ? 'var(--cg-card,#171a21)' : 'var(--cg-card,#fff)',
          color: theme === 'dark' ? 'var(--cg-fg,#fff)' : 'var(--cg-fg,#171a21)',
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
          <strong>{title}</strong>
          <button type="button" aria-label="Close dialog" onClick={() => change(false)}>
            ×
          </button>
        </header>
        {children}
      </dialog>
    </>
  );
}
`;export{e as default};