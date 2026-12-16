import { useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';

/**
 * Copies text. With `label` the text is visible; without it the button is icon-only
 * and gets `srLabel` (default "Copy") as its accessible name. A polite live region announces "Copied".
 */
export function CopyButton({ text, label, srLabel = 'Copy', icon, className = '' }: { text: string; label?: string; srLabel?: string; icon?: ReactNode; className?: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = Object.assign(document.createElement('textarea'), { value: text });
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  };
  return (
    <button type="button" onClick={copy} className={className || 'btn-secondary !min-h-[38px] !px-3.5 !py-1.5 !text-[13.5px]'} aria-label={label ? undefined : srLabel} title={label ? undefined : srLabel}>
      <span aria-hidden="true" className="contents">
        {done ? <Check size={15} /> : icon ?? <Copy size={15} />}
      </span>
      {label && <span>{done ? 'Copied' : label}</span>}
      <span className="sr-only" role="status" aria-live="polite">
        {done ? 'Copied to clipboard' : ''}
      </span>
    </button>
  );
}
