import { useState, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyButton({ text, label, icon, className = '' }: { text: string; label?: string; icon?: ReactNode; className?: string }) {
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
    <button onClick={copy} className={className || 'btn-secondary !min-h-[38px] !px-3.5 !py-1.5 !text-[13.5px]'} aria-live="polite">
      {done ? <Check size={15} /> : icon ?? <Copy size={15} />}
      {label && <span>{done ? 'Copied' : label}</span>}
    </button>
  );
}
