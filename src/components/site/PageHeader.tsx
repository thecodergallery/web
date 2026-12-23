import type { ReactNode } from 'react';

/** Page header in the homepage's voice: a bold line, a quieter second line, then a lead. Plays on first paint, no script needed. */
export function PageHeader({ title, quiet, lede, children }: { title: ReactNode; quiet?: ReactNode; lede?: ReactNode; children?: ReactNode }) {
  return (
    <header className="pg-head">
      <h1 className="hm-display">
        <span className="hm-mask"><span>{title}</span></span>
        {quiet && <span className="hm-mask"><span className="hm-quiet">{quiet}</span></span>}
      </h1>
      {lede && <p className="hm-lead hm-rise" style={{ ['--i' as string]: 3 }}>{lede}</p>}
      {children && <div className="hm-rise" style={{ ['--i' as string]: 4 }}>{children}</div>}
    </header>
  );
}
