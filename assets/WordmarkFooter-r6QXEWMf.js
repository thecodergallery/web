var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

const STYLES = \`[data-wordmark-footer]{--wf-bg:var(--cg-bg, #14284a);--wf-fg:var(--cg-fg, #fffaee);--wf-muted:var(--cg-muted, rgba(236,232,223,.6));--wf-line:var(--cg-border, rgba(236,232,223,.12))}
[data-wordmark-footer][data-theme=light]{--wf-bg:var(--cg-bg, #f4f1ea);--wf-fg:var(--cg-fg, #121210);--wf-muted:var(--cg-muted, rgba(18,18,16,.6));--wf-line:var(--cg-border, rgba(18,18,16,.12))}
@container (min-width:720px){[data-wf-top]{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr)}}
[data-wordmark-footer] a{color:inherit;text-decoration:none;transition:color .2s}
[data-wordmark-footer] a:hover{color:var(--wf-accent)}
[data-wordmark-footer] a:focus-visible{outline:2px solid var(--cg-focus,var(--wf-fg));outline-offset:3px;border-radius:3px}
[data-wf-word]{font-size:calc((100cqi - 5cqi) / (var(--wf-n) * .58))}
[data-wf-letter]{color:color-mix(in srgb,var(--wf-accent) var(--wf-t,0%),var(--wf-fg));transform:translateY(calc(var(--wf-up,0) * -1em));will-change:transform}\`;

export type FooterColumn = { title: string; links: { label: string; href?: string }[] };

/**
 * WordmarkFooter — a site footer that ends in your brand name, set as big
 * as the page is wide. Move the cursor across it and the letters lift away
 * from it, one by one, and settle back when you leave. Link columns, a
 * tagline and the small print sit above. Sizes itself to its own width.
 * Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface WordmarkFooterProps {
  /** The giant word at the bottom. */
  word?: string;
  /** A line about you, top left. */
  tagline?: string;
  /** Link columns: { title, links: [{ label, href }] }. */
  columns?: FooterColumn[];
  /** Small print, bottom left. */
  note?: string;
  /** Small links, bottom right. */
  legal?: { label: string; href?: string }[];
  /** How far a letter lifts, as a share of its height (0 to 1). */
  wordSize?: number | string;
  clip?: boolean;
  lift?: number;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  accent?: string;
  className?: string;
}

export default function WordmarkFooter({
  word = 'Northwind',
  tagline = 'Tools for small teams who make big things. Made with care, somewhere between two time zones.',
  columns = [
    { title: 'Product', links: [{ label: 'Features' }, { label: 'Pricing' }, { label: 'Changelog' }, { label: 'Roadmap' }] },
    { title: 'Company', links: [{ label: 'About' }, { label: 'Careers' }, { label: 'Press' }, { label: 'Contact' }] },
    { title: 'Elsewhere', links: [{ label: 'Instagram' }, { label: 'GitHub' }, { label: 'YouTube' }, { label: 'Newsletter' }] },
  ],
  note,
  legal = [{ label: 'Privacy' }, { label: 'Terms' }],
  wordSize = undefined,
  clip = true,
  lift = 0.22,
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF9B45',
  className = '',
}: WordmarkFooterProps) {
  // The default note's year starts at the year this was written and updates after mount, so server rendering
  // (Next.js) never reads the clock. Pass note="" to hide it.
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(frame);
  }, []);
  const footNote = note ?? \`© \${year} Northwind. All rights reserved.\`;
  const rootRef = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const letters = Array.from(word);
  const liftRef = useRef(lift);
  useEffect(() => {
    liftRef.current = lift;
  });

  useEffect(() => {
    const root = rootRef.current;
    const wrap = wordRef.current;
    if (!root || !wrap) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = Array.from(wrap.querySelectorAll<HTMLElement>('[data-wf-letter]'));
    const now = els.map(() => 0); // eased lift per letter, 0 to 1
    const want = els.map(() => 0);
    let centres: number[] = [];
    let size = 1;
    let raf = 0;

    const measure = () => {
      if (wordSize !== undefined) {
        wrap.style.fontSize = typeof wordSize === 'number' ? wordSize + 'px' : wordSize;
      } else {
        // set the word exactly as wide as the footer
        wrap.style.fontSize = '100px';
        const room = wrap.clientWidth;
        const ink = (wrap.firstElementChild as HTMLElement | null)?.offsetWidth || 0;
        if (ink > 0) wrap.style.fontSize = \`\${Math.floor((100 * room) / ink) - 0.5}px\`;
      }
      const r = wrap.getBoundingClientRect();
      size = r.height || 1;
      centres = els.map((el) => {
        const b = el.getBoundingClientRect();
        return b.left - r.left + b.width / 2;
      });
    };
    const tick = () => {
      raf = 0;
      let moving = false;
      els.forEach((el, i) => {
        now[i]! += (want[i]! - now[i]!) * 0.16;
        if (Math.abs(want[i]! - now[i]!) > 0.002) moving = true;
        else now[i] = want[i]!;
        el.style.setProperty('--wf-up', now[i]!.toFixed(3));
        el.style.setProperty('--wf-t', \`\${Math.round((now[i]! / (liftRef.current || 1)) * 100)}%\`);
      });
      if (moving) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (still) return;
      const r = wrap.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      const reach = size * 1.1; // how far the pull reaches sideways
      // stronger the nearer the cursor is, and the lower it sits on the word
      const near = Math.min(1, Math.max(0, 1.2 - Math.abs(y - size * 0.55) / size));
      centres.forEach((c, i) => {
        const d = Math.abs(x - c) / reach;
        want[i] = d < 1 ? (1 - d * d) * (1 - d * d) * near * liftRef.current : 0;
      });
      kick();
    };
    const onLeave = () => {
      want.fill(0);
      kick();
    };
    measure();
    // Observe width only. Font-size writes change the footer height.
    let lastWidth = -1;
    let frame = 0;
    let active = true;
    const schedule = () => {
      if (!active || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measure();
      });
    };
    const ro = new ResizeObserver(([entry]) => {
      if (entry!.contentRect.width === lastWidth) return;
      lastWidth = entry!.contentRect.width;
      schedule();
    });
    document.fonts?.ready.then(schedule);
    document.fonts?.addEventListener('loadingdone', schedule);
    ro.observe(root);
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      active = false;
      cancelAnimationFrame(frame);
      document.fonts?.removeEventListener('loadingdone', schedule);
      ro.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, [word, wordSize, clip]);

  return (
    <footer
      ref={rootRef}
      data-wordmark-footer=""
      className={\`overflow-hidden bg-[var(--wf-bg)] text-[color:var(--wf-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--wf-accent': \`var(--cg-accent, \${accent})\`, '--wf-n': letters.length } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5cqi,56px)] pt-[clamp(56px,8cqi,100px)]">
        <div data-wf-top className="grid gap-11">
          {tagline && (
            <p className="m-0 max-w-[22em] text-[clamp(1.25rem,2.2cqi,1.625rem)] font-medium leading-[1.35] tracking-[-0.015em] [text-wrap:balance]">
              {tagline}
            </p>
          )}
          <nav className="grid grid-cols-[repeat(auto-fit,minmax(110px,1fr))] gap-x-6 gap-y-8" aria-label="Footer">
            {columns.map((c) => (
              <div key={c.title}>
                <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="font-mono text-[11px] uppercase tracking-[0.14em] text-[color:var(--wf-muted)]">{c.title}</span>
                <ul className="m-0 mt-4 grid list-none gap-2.5 p-0 text-[15px]">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href || '#'}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-[clamp(44px,6cqi,72px)] flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-[color:var(--wf-line)] pt-[22px] text-[13px] text-[color:var(--wf-muted)]">
          {footNote && <span>{footNote}</span>}
          {legal.length > 0 && (
            <span className="flex gap-5">
              {legal.map((l) => (
                <a key={l.label} href={l.href || '#'}>
                  {l.label}
                </a>
              ))}
            </span>
          )}
        </div>
      </div>
      <div
        ref={wordRef} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))', ...(!clip && {lineHeight:1.2,paddingBottom:'0.2em'}) }}
        data-wf-word
        className="mx-[clamp(12px,2.5cqi,36px)] mt-[clamp(12px,2cqi,28px)] touch-pan-y select-none whitespace-nowrap font-bold leading-[0.78] tracking-[-0.055em]"
        aria-label={word}
        role="img"
      >
        <span className="inline-flex pt-[0.14em]">
          {letters.map((c, i) => (
            <span key={i} data-wf-letter className="inline-block" aria-hidden="true">
              {c === ' ' ? '\xA0' : c}
            </span>
          ))}
        </span>
      </div>
    </footer>
  );
}
`;export{e as default};