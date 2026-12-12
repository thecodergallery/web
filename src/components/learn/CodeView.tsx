import { useMemo, type ReactNode } from 'react';
import { classHighlighter, highlightCode } from '@lezer/highlight';
import { parser } from '@lezer/javascript';
import { CopyButton } from '@/components/gallery/CopyButton';

const dialects = { js: parser.configure({ dialect: 'jsx' }), ts: parser.configure({ dialect: 'jsx ts' }) };

/** Static syntax highlighting (works in the pre-render too: no editor, no DOM). */
function highlight(code: string, ts: boolean): ReactNode[] {
  const out: ReactNode[] = [];
  let k = 0;
  try {
    const tree = (ts ? dialects.ts : dialects.js).parse(code);
    highlightCode(
      code,
      tree,
      classHighlighter,
      (text, cls) => out.push(cls ? <span key={k++} className={cls}>{text}</span> : text),
      () => out.push('\n'),
    );
  } catch {
    return [code];
  }
  return out;
}

export function CodeView({ code, ts = false, label, actions }: { code: string; ts?: boolean; label?: string; actions?: ReactNode }) {
  const nodes = useMemo(() => highlight(code, ts), [code, ts]);
  return (
    <div className="overflow-hidden rounded-xl border border-line-subtle bg-code">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2">
        <span className="font-mono text-[11px] uppercase tracking-widest text-white/50">{label ?? 'Code'}</span>
        <div className="flex items-center gap-2">
          {actions}
          <CopyButton text={code} className="grid h-8 w-8 place-items-center rounded-lg bg-white/10 text-white/80 transition hover:bg-white/20" />
        </div>
      </div>
      <pre className="code-block hl max-h-[560px] overflow-auto p-5">
        <code>{nodes}</code>
      </pre>
    </div>
  );
}
