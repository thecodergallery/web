import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

/** Inner-page header in the homepage rhythm: a hairline with two meta labels, a big title (serif accent in <em>), a muted lede. */
export function PageHeader({ eyebrow, aside, title, lede, children }: { eyebrow: ReactNode; aside?: ReactNode; title: ReactNode; lede?: ReactNode; children?: ReactNode }) {
  return (
    <header>
      <Reveal>
        <div className="rule flex items-center justify-between gap-4 pt-4">
          <span className="meta">{eyebrow}</span>
          {aside && <span className="meta hidden sm:inline">{aside}</span>}
        </div>
      </Reveal>
      <Reveal i={1}>
        <h1 className="h-page mt-12 max-w-4xl">{title}</h1>
      </Reveal>
      {lede && (
        <Reveal i={2}>
          <p className="muted mt-6 max-w-[38rem] text-[1.0625rem] leading-relaxed">{lede}</p>
        </Reveal>
      )}
      {children}
    </header>
  );
}
