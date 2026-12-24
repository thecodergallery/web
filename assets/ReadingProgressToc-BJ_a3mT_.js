var e=`import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import './ReadingProgressToc.css';

// The wheel carries a 9 above the 0 and a 0 below the 9, so its overshoot never shows a gap.
const WHEEL = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Number drums: each digit rolls in its own window, first when it scrolls into view and again on every change. */
function MechDrum({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      setOn(true);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const chars = Array.from(text);
  return (
    <span ref={ref} data-drum={/\\d/.test(text) ? '' : undefined}>
      <span data-drum-text="">{text}</span>
      {chars.map((c, i) =>
        c >= '0' && c <= '9' ? (
          <span key={'d' + (chars.length - i)} data-drum-col="" aria-hidden="true" style={{ '--d': on ? Number(c) : 0, '--i': i } as CSSProperties}>
            <span data-drum-wheel="">
              {WHEEL.map((n, k) => (
                <span key={k}>{n}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={'t' + (chars.length - i)} aria-hidden="true">
            {c}
          </span>
        ),
      )}
    </span>
  );
}

export interface TocSection {
  /** Stable key for the section's anchor (#…-key). Made from the heading when left out. */
  key?: string;
  /** Section heading (h3). */
  heading: string;
  /** Shorter label for the table of contents. Defaults to the heading. */
  label?: string;
  /** Body text, one string per paragraph. */
  paragraphs?: string[];
  /** Any extra content after the paragraphs. */
  content?: ReactNode;
}

/**
 * ReadingProgressToc — an article layout with a sticky table of contents.
 * The section in view is highlighted (IntersectionObserver scrollspy), sections
 * already passed are ticked off, and an ochre ring or bar shows how far you
 * have read. Links are real anchors. On narrow containers the contents fold
 * into a disclosure button that stays at the top. Zero dependencies.
 */
export interface ReadingProgressTocProps {
  /** Small line above the title. */
  eyebrow?: string;
  /** Article title (h2). Also names the article and the contents. */
  title?: string;
  /** Lead paragraph under the title. */
  intro?: string;
  /** The sections. The built-in ones are sample text. */
  sections?: TocSection[];
  /** Heading of the table of contents. */
  tocTitle?: string;
  /** How reading progress is shown next to the contents on wide layouts. */
  progress?: 'ring' | 'bar';
  /** Gap in px between the top of the screen (or scrolling box) and the sticky contents. */
  stickyTop?: number;
  /** Shown when there are no sections. */
  emptyText?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const SAMPLE_SECTIONS: TocSection[] = [
  {
    heading: 'Why long pages still matter',
    label: 'Why long pages matter',
    paragraphs: [
      'Sample text. Some ideas need room. A pricing change, a research summary or a guide to a tricky setup rarely fits on a card, and squeezing it into one usually hides the part people came for.',
      'A long page is not a problem in itself. The problem is getting lost in it: not knowing how much is left, where the part you need starts, or how to get back to it later.',
    ],
  },
  {
    heading: 'Give readers a map before the journey',
    label: 'A map before the journey',
    paragraphs: [
      'Sample text. A table of contents works like the map at a trailhead. Before anyone commits, it shows the shape of the route, how many stops there are and which ones can be skipped.',
      'Keep the labels short and concrete. A reader scanning the list should be able to guess what each section answers without opening it.',
      'Number the stops. Numbers make it easy to say "see part four" in a message and they quietly tell people how far along they are.',
    ],
  },
  {
    heading: 'Show where they are, not just where they could go',
    label: 'Show where they are',
    paragraphs: [
      'Sample text. A map with a "you are here" marker is far more useful than one without. Highlighting the section in view turns the contents from a list of links into a sense of place.',
      'The marker should move calmly. Jumping back and forth between two headings while someone reads the last lines of a section feels nervous, so the active section changes only once a heading reaches the upper part of the view.',
    ],
  },
  {
    heading: 'Progress is a promise about effort',
    label: 'Progress and effort',
    paragraphs: [
      'Sample text. A small ring that fills as you read answers the question every reader asks at some point: is it worth finishing? Seeing that most of the way is behind you is a gentle push to keep going.',
      'Measure progress through the article only, not the whole page. Footers, comments and related links are not part of the reading.',
    ],
  },
  {
    heading: 'Small screens need a folded map',
    label: 'Folded maps on small screens',
    paragraphs: [
      'Sample text. On a phone there is no room for a column beside the text. The contents fold into a single bar that stays at the top, showing the current section and a thin progress line.',
      'Opening it shows the full list. Choosing a section closes it again, so the text is never hidden for longer than it takes to pick a destination.',
    ],
  },
  {
    heading: 'Links that behave like links',
    label: 'Links that behave like links',
    paragraphs: [
      'Sample text. Every entry is an ordinary link to an anchor on the page. It can be opened, copied and shared, the browser remembers it in its history, and it works before any script has loaded.',
      'That is the quiet test for any reading aid: take the clever parts away and the page should still make sense.',
    ],
  },
];

const pad2 = (n: number) => (n < 10 ? '0' + n : String(n));

function slug(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\\u0300-\\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
    .replace(/-+$/, '');
}

/** Unique, URL-friendly keys for the sections, in order. */
function sectionKeys(sections: TocSection[]): string[] {
  const used = new Set<string>();
  return sections.map((s, i) => {
    const base = slug(s.key ?? s.heading) || 'section-' + (i + 1);
    let key = base;
    for (let n = 2; used.has(key); n++) key = base + '-' + n;
    used.add(key);
    return key;
  });
}

function findScroller(el: HTMLElement): HTMLElement | null {
  let node = el.parentElement;
  while (node && node !== document.body && node !== document.documentElement) {
    const oy = getComputedStyle(node).overflowY;
    if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && node.scrollHeight > node.clientHeight + 1) return node;
    node = node.parentElement;
  }
  return null;
}

export default function ReadingProgressToc({
  eyebrow = 'Sample text',
  title = 'Designing pages people finish reading',
  intro = 'A short sample article to show the contents, the scrollspy and the progress ring. Replace it with your own sections.',
  sections = SAMPLE_SECTIONS,
  tocTitle = 'On this page',
  progress = 'ring',
  stickyTop = 16,
  emptyText = 'Nothing to read here yet.',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: ReadingProgressTocProps) {
  const uid = useId();
  const base = 'rpt' + uid.replace(/[^A-Za-z0-9_-]/g, '');
  const keys = useMemo(() => sectionKeys(sections), [sections]);
  const ids = keys.map((k) => base + '-' + k);
  const sig = ids.join('|');
  const n = sections.length;
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const activeRef = useRef(0);
  const current = Math.min(active, Math.max(0, n - 1));

  // Scrollspy and reading progress. Nothing here runs per frame unless the page scrolls while
  // the article is on screen, and then it only reads the scroll offset and writes one CSS variable.
  useEffect(() => {
    const root = rootRef.current;
    const article = articleRef.current;
    if (!root || !article) return;
    const box = findScroller(root);
    const target: HTMLElement | Window = box ?? window;
    const parts = Array.from(article.querySelectorAll<HTMLElement>('[data-rpt-section]'));
    let top = 0;
    let height = 1;
    let viewH = 1;
    let raf = 0;
    let listening = false;
    let lastP = -1;

    const pos = () => (box ? box.scrollTop : window.scrollY);
    const pick = (i: number) => {
      if (i === activeRef.current) return;
      activeRef.current = i;
      setActive(i);
    };
    // Layout is read only here: on resize, when the article comes into view and when a section crosses the spy line.
    const measure = () => {
      const r = article.getBoundingClientRect();
      const offset = box ? box.getBoundingClientRect().top : 0;
      top = r.top - offset + pos();
      height = r.height;
      viewH = box ? box.clientHeight : window.innerHeight;
    };
    // The section under the reading line, 30% down the view. The page's end can stop before the last headings get there,
    // so over the last view of scrolling the line moves down to the bottom.
    const spot = () => {
      const frame = box ? box.getBoundingClientRect().top : 0;
      const scroller = box ?? document.documentElement;
      const left = scroller.scrollHeight - viewH - pos();
      const line = frame + viewH * (0.3 + 0.7 * Math.max(0, 1 - Math.max(0, left) / (viewH * 0.6)));
      let at = 0;
      parts.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= line) at = i;
      });
      return at;
    };
    const write = () => {
      raf = 0;
      // 0 when the article top crosses 40% of the view, 1 when its end reaches the bottom of the view.
      const span = Math.max(1, height - viewH * 0.6);
      const p = Math.min(1, Math.max(0, (pos() + viewH * 0.4 - top) / span));
      if (Math.abs(p - lastP) < 0.0005) return;
      lastP = p;
      root.style.setProperty('--rpt-p', p.toFixed(4));
      if (pctRef.current) pctRef.current.textContent = Math.round(p * 100) + '%';
      // At the very end of a short last stretch the headings cannot reach the reading line: share out what is left.
      if (parts.length) pick(spot());
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(write);
    };
    const listen = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      if (on) target.addEventListener('scroll', queue, { passive: true });
      else target.removeEventListener('scroll', queue);
    };
    const refresh = () => {
      measure();
      lastP = -1;
      queue();
    };

    const seen = new Map<Element, boolean>();
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target, e.isIntersecting);
        measure();
        if (parts.length) pick(spot());
      },
      { root: box, rootMargin: '-12% 0px -55% 0px', threshold: 0 },
    );
    const vis = new IntersectionObserver(
      (entries) => {
        const e = entries[entries.length - 1];
        const on = !!e && e.isIntersecting;
        listen(on);
        if (on) refresh();
      },
      { root: box },
    );
    for (const s of parts) spy.observe(s);
    vis.observe(article);
    const ro = new ResizeObserver(refresh);
    ro.observe(article);
    ro.observe(box ?? document.documentElement);
    window.addEventListener('resize', refresh);
    refresh();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      spy.disconnect();
      vis.disconnect();
      ro.disconnect();
      listen(false);
      window.removeEventListener('resize', refresh);
      root.style.removeProperty('--rpt-p');
    };
  }, [sig]);

  // Keep the active entry visible when the contents list scrolls (many sections).
  useEffect(() => {
    const list = listRef.current;
    if (!list || list.scrollHeight <= list.clientHeight + 1) return;
    const item = list.children[current];
    if (!(item instanceof HTMLElement)) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let y = list.scrollTop;
    if (item.offsetTop < list.scrollTop + 8) y = item.offsetTop - 8;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight - 8) y = item.offsetTop + item.offsetHeight - list.clientHeight + 8;
    if (y !== list.scrollTop) list.scrollTo({ top: Math.max(0, y), behavior: smooth ? 'smooth' : 'auto' });
  }, [current, open]);

  const onNavKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      setOpen(false);
      toggleRef.current?.focus();
    }
  };

  const titleId = base + '-title';
  const tocHeadId = base + '-toc';
  const listId = base + '-list';
  const vars = {
    '--rpt-accent-prop': accent,
    '--rpt-top-prop': stickyTop + 'px',
  } as CSSProperties;
  const now = sections[current];

  return (
    <div id={id} data-mech="reading-progress-toc" ref={rootRef} className={'cg-rpt ' + className} data-theme={theme} data-decoration={decoration} data-progress={progress} style={vars}>
      {decoration !== 'none' && <div className="cg-rpt__deco" aria-hidden="true" />}
      <div className="cg-rpt__layout" data-empty={n === 0 || undefined}>
        {n > 0 && (
          <nav className="cg-rpt__toc" aria-labelledby={tocHeadId + ' ' + titleId} data-open={open || undefined} onKeyDown={onNavKey}>
            <button data-m="key" ref={toggleRef} type="button" className="cg-rpt__toggle" aria-expanded={open} aria-controls={listId} onClick={() => setOpen((o) => !o)}>
              <span className="cg-rpt__toggle-text">
                <span className="cg-rpt__toggle-label">{tocTitle}</span>
                <span className="cg-rpt__toggle-now">{now ? now.label ?? now.heading : ''}</span>
              </span>
              <span className="cg-rpt__toggle-pos" aria-hidden="true">
                {current + 1}/{n}
              </span>
              <svg className="cg-rpt__chev" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="m5 8 5 5 5-5" />
              </svg>
              <span data-m="gauge" className="cg-rpt__bar" aria-hidden="true">
                <span className="cg-rpt__fill" />
              </span>
            </button>
            <div data-m="pane" id={listId} className="cg-rpt__panel">
              <div className="cg-rpt__head">
                <p id={tocHeadId} className="cg-rpt__toc-title">
                  {tocTitle}
                </p>
                <span className="cg-rpt__meter" aria-hidden="true">
                  {progress === 'ring' && (
                    <svg className="cg-rpt__ring" viewBox="0 0 44 44" width="44" height="44" focusable="false">
                      <circle className="cg-rpt__ring-track" cx="22" cy="22" r="18" />
                      <circle className="cg-rpt__ring-arc" cx="22" cy="22" r="18" pathLength={100} />
                    </svg>
                  )}
                  <span ref={pctRef} className="cg-rpt__pct"><MechDrum text={String("0%")} /></span>
                </span>
              </div>
              {progress === 'bar' && (
                <span data-m="gauge" className="cg-rpt__bar cg-rpt__bar--wide" aria-hidden="true">
                  <span className="cg-rpt__fill" />
                </span>
              )}
              <ol ref={listRef} className="cg-rpt__list">
                {sections.map((s, i) => (
                  <li key={ids[i]} className="cg-rpt__item" data-state={i < current ? 'read' : i === current ? 'active' : undefined}>
                    <a data-m="row"
                      className="cg-rpt__link"
                      href={'#' + ids[i]}
                      aria-current={i === current ? 'location' : undefined}
                      onClick={() => {
                        setOpen(false);
                        activeRef.current = i;
                        setActive(i);
                      }}
                    >
                      <span data-m="cap" className="cg-rpt__num" aria-hidden="true">
                        {pad2(i + 1)}
                      </span>
                      <span className="cg-rpt__label">{s.label ?? s.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
        )}
        <article data-m="pane" ref={articleRef} className="cg-rpt__article" aria-labelledby={titleId}>
          <header className="cg-rpt__header">
            {eyebrow ? <p className="cg-rpt__eyebrow">{eyebrow}</p> : null}
            <h2 id={titleId} className="cg-rpt__title">
              {title}
            </h2>
            {intro ? <p className="cg-rpt__intro">{intro}</p> : null}
          </header>
          {n === 0 ? (
            <p className="cg-rpt__empty">{emptyText}</p>
          ) : (
            sections.map((s, i) => (
              <section key={ids[i]} id={ids[i]} className="cg-rpt__section" data-rpt-section="">
                <h3 className="cg-rpt__h">
                  <span className="cg-rpt__h-num" aria-hidden="true">
                    {pad2(i + 1)}
                  </span>
                  <span className="cg-rpt__h-text">{s.heading}</span>
                </h3>
                {s.paragraphs?.map((p, j) => (
                  <p key={j} className="cg-rpt__p">
                    {p}
                  </p>
                ))}
                {s.content}
              </section>
            ))
          )}
        </article>
      </div>
    </div>
  );
}
`;export{e as default};