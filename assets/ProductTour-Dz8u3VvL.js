var e=`import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import './ProductTour.css';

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

export interface TourStep {
  /** Matches a data-tour="…" attribute inside the tour's screen. */
  target: string;
  title: string;
  body: string;
  /** Where the popover prefers to sit on wide containers. Narrow containers always use below (or above). */
  placement?: 'auto' | 'top' | 'bottom' | 'left' | 'right';
}

/**
 * ProductTour — a guided tour over an app screen. A rose-gold spotlight
 * cut-out glides from step to step while a non-modal popover explains each
 * stop, with Next, Back and Skip, a step counter and Esc to leave. Ships with
 * a sample dashboard; pass your own screen as children with data-tour keys.
 */
export interface ProductTourProps {
  /** The stops. Each names a data-tour key inside the screen. Defaults to a sample tour. */
  steps?: TourStep[];
  /** Your own screen. Mark spots with data-tour="key". Defaults to a sample dashboard. */
  children?: ReactNode;
  /** Start the tour after mount. It does not move focus away from where the visitor is. */
  autoStart?: boolean;
  /** Called with the index and step each time a step opens. */
  onStepChange?: (index: number, step: TourStep) => void;
  /** Called when the tour ends: true after the last step, false when skipped or closed with Esc. */
  onFinish?: (completed: boolean) => void;
  eyebrow?: string;
  /** Heading; also names the region. */
  title?: string;
  text?: string;
  /** Pill next to the eyebrow. Empty hides it. */
  note?: string;
  startLabel?: string;
  /** Shown instead of the Start button when there are no steps. */
  emptyText?: string;
  theme?: 'dark' | 'light';
  accent?: string;
  decoration?: 'default' | 'none';
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Sample tour: replace it with your own steps. */
const SAMPLE_STEPS: TourStep[] = [
  { target: 'search', title: 'Find anything', body: 'Search reports, customers and settings from one field. Press / anywhere to jump here.' },
  { target: 'create', title: 'Start a report', body: 'Build a new report from a blank page or a template. Drafts save as you type.' },
  { target: 'stats', title: 'Your numbers at a glance', body: 'The three figures that matter most, compared with the period before.' },
  { target: 'chart', title: 'Spot the trend', body: 'Weekly sign-ups for the range you picked. Change the range with the chips above.' },
  { target: 'activity', title: 'See what changed', body: 'The latest edits, comments and invites from your team, newest first.' },
];

const PAD = 12;
const GAP = 14;
const SPOT_PAD = 6;
const POP_W = 320;
const NARROW = 560;

const icon = (d: string, size = 16) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const BARS = [42, 58, 50, 71, 64, 86, 78];
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function SampleScreen() {
  return (
    <div className="cg-tour__app" role="group" aria-label="Sample app screen">
      <div className="cg-tour__top">
        <span className="cg-tour__brand">
          <span className="cg-tour__mark" aria-hidden="true" />
          Sample workspace
        </span>
        <span className="cg-tour__search" data-tour="search">
          {icon('M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4', 15)}
          <span className="cg-tour__grow">Search reports…</span>
          <kbd data-m="cap" className="cg-tour__kbd">/</kbd>
        </span>
        <span data-m="main" className="cg-tour__new" data-tour="create">
          {icon('M12 5v14M5 12h14', 15)}
          New report
        </span>
        <span className="cg-tour__avatar" data-tour="profile">
          AK
        </span>
      </div>
      <div className="cg-tour__body">
        <div className="cg-tour__side" data-tour="nav">
          <span className="cg-tour__nav" data-current="">
            {icon('M4 11 12 4l8 7M6 10v10h12V10', 15)}
            Overview
          </span>
          <span className="cg-tour__nav">
            {icon('M6 4h12v16H6zM9 8h6M9 12h6M9 16h3', 15)}
            Reports
          </span>
          <span className="cg-tour__nav">
            {icon('M16 19a4 4 0 0 0-8 0M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 15)}
            Customers
          </span>
          <span className="cg-tour__nav">
            {icon('M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 12h2M18 12h2M12 4v2M12 18v2', 15)}
            Settings
          </span>
        </div>
        <div className="cg-tour__main">
          <div className="cg-tour__head">
            <span className="cg-tour__h">Overview</span>
            <span className="cg-tour__chips" data-tour="filters">
              <span data-m="cap" className="cg-tour__chip" data-on="">7 days</span>
              <span data-m="cap" className="cg-tour__chip">30 days</span>
              <span data-m="cap" className="cg-tour__chip">Year</span>
            </span>
            <span className="cg-tour__export" data-tour="export">
              {icon('M12 4v11m0 0 4-4m-4 4-4-4M5 20h14', 15)}
              Export
            </span>
          </div>
          <div className="cg-tour__stats" data-tour="stats">
            <span data-m="slab" className="cg-tour__stat">
              <span className="cg-tour__label">Visitors</span>
              <span className="cg-tour__value">12.4k</span>
              <span className="cg-tour__delta">+8% vs last week</span>
            </span>
            <span data-m="slab" className="cg-tour__stat">
              <span className="cg-tour__label">Sign-ups</span>
              <span className="cg-tour__value">864</span>
              <span className="cg-tour__delta">+12% vs last week</span>
            </span>
            <span data-m="slab" className="cg-tour__stat">
              <span className="cg-tour__label">Churn</span>
              <span className="cg-tour__value">1.9%</span>
              <span className="cg-tour__delta">−0.3 pts vs last week</span>
            </span>
          </div>
          <div className="cg-tour__split">
            <div className="cg-tour__panel" data-tour="chart">
              <span className="cg-tour__label">Weekly sign-ups</span>
              <span className="cg-tour__bars" aria-hidden="true">
                {BARS.map((h, i) => (
                  <span key={i} className="cg-tour__col" style={{ height: h + '%' }} data-peak={i === 5 ? '' : undefined} />
                ))}
              </span>
              <span className="cg-tour__days" aria-hidden="true">
                {DAYS.map((d, i) => (
                  <span key={i}>{d}</span>
                ))}
              </span>
            </div>
            <div className="cg-tour__panel" data-tour="activity">
              <span className="cg-tour__label">Recent activity</span>
              <span className="cg-tour__item">
                <span className="cg-tour__dot" aria-hidden="true" />
                Mira edited “Q3 summary”
              </span>
              <span className="cg-tour__item">
                <span className="cg-tour__dot" aria-hidden="true" />
                Leo commented on “Pricing test”
              </span>
              <span className="cg-tour__item">
                <span className="cg-tour__dot" aria-hidden="true" />
                Sam invited two teammates
              </span>
            </div>
          </div>
          <div className="cg-tour__foot">
            <span>Sample data</span>
            <span className="cg-tour__help" data-tour="help">
              {icon('M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01', 15)}
              Help
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const fit = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const round = (n: number) => Math.round(n * 10) / 10;

export default function ProductTour({
  steps = SAMPLE_STEPS,
  children,
  autoStart = false,
  onStepChange,
  onFinish,
  eyebrow = 'Product tour',
  title = 'Take the two-minute tour',
  text = 'A few quick stops around the screen below.',
  note = 'Sample app',
  startLabel = 'Start tour',
  emptyText = 'No tour steps yet.',
  theme = 'dark',
  accent = '#FF5A1F',
  decoration = 'none',
  id,
  className = '',
}: ProductTourProps) {
  const uid = useId();
  const [step, setStep] = useState(-1);
  const [announce, setAnnounce] = useState('');
  const count = steps.length;
  const index = step < 0 || !count ? -1 : Math.min(step, count - 1);
  const active = index >= 0;
  const current = active ? steps[index] : undefined;

  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const probeRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<HTMLButtonElement>(null);
  const prevRect = useRef<Rect | null>(null);
  const lastIndex = useRef(-1);
  const focusOnOpen = useRef(false);
  const scrollOnStep = useRef(false);
  const lastSize = useRef('');

  const titleId = uid + '-t';
  const popTitleId = uid + '-pt';
  const popBodyId = uid + '-pb';

  /** Measures the target inside the stage and moves the spotlight and popover. */
  const place = (animate: boolean) => {
    const stage = stageRef.current;
    const spot = spotRef.current;
    const pop = popRef.current;
    const probe = probeRef.current;
    const s = index >= 0 ? steps[index] : undefined;
    if (!stage || !spot || !pop || !probe || !s) return;
    const sw = stage.clientWidth;
    const sh = stage.clientHeight;
    lastSize.current = sw + 'x' + sh;
    const box = stage.getBoundingClientRect();
    let el: Element | null = null;
    try {
      const where = '[data-tour="' + CSS.escape(s.target) + '"]';
      el = stage.querySelector(where);
    } catch {
      el = null;
    }
    let r: Rect;
    if (el) {
      const t = el.getBoundingClientRect();
      const x = fit(t.left - box.left - SPOT_PAD, 2, sw - 2);
      const y = fit(t.top - box.top - SPOT_PAD, 2, sh - 2);
      r = { x, y, w: Math.max(8, fit(t.right - box.left + SPOT_PAD, 2, sw - 2) - x), h: Math.max(8, fit(t.bottom - box.top + SPOT_PAD, 2, sh - 2) - y) };
    } else {
      r = { x: PAD, y: PAD, w: Math.max(8, sw - PAD * 2), h: Math.max(8, sh - PAD * 2) };
    }
    r = { x: round(r.x), y: round(r.y), w: round(r.w), h: round(r.h) };

    // Spotlight: size set at once, the move glides as a transform (FLIP). Reduced motion turns the transition off in CSS.
    const prev = prevRect.current;
    const to = 'translate(' + r.x + 'px,' + r.y + 'px)';
    spot.style.width = r.w + 'px';
    spot.style.height = r.h + 'px';
    const sx = prev ? prev.w / r.w : 1;
    const sy = prev ? prev.h / r.h : 1;
    if (animate && prev && sx > 0.2 && sx < 5 && sy > 0.2 && sy < 5) {
      spot.style.transitionProperty = 'opacity';
      spot.style.transform = 'translate(' + prev.x + 'px,' + prev.y + 'px) scale(' + sx + ',' + sy + ')';
      void spot.offsetWidth;
      spot.style.transitionProperty = '';
      spot.style.transform = to;
    } else {
      spot.style.transitionProperty = 'opacity';
      spot.style.transform = to;
      void spot.offsetWidth;
      spot.style.transitionProperty = '';
    }
    prevRect.current = r;

    // Popover: below or above on narrow containers, otherwise the step's side or the first that fits. Always clamped inside.
    const pw = Math.max(120, Math.min(POP_W, sw - PAD * 2));
    pop.style.width = pw + 'px';
    pop.style.maxHeight = Math.max(140, sh - PAD * 2) + 'px';
    const ph = pop.offsetHeight;
    const room = {
      bottom: r.y + r.h + GAP + ph <= sh - PAD,
      top: r.y - GAP - ph >= PAD,
      right: r.x + r.w + GAP + pw <= sw - PAD,
      left: r.x - GAP - pw >= PAD,
    };
    const wanted = s.placement && s.placement !== 'auto' ? s.placement : null;
    const order: (keyof typeof room)[] = sw < NARROW ? ['bottom', 'top'] : wanted ? [wanted, 'bottom', 'right', 'left', 'top'] : ['bottom', 'right', 'left', 'top'];
    const side = el ? order.find((k) => room[k]) ?? 'bottom' : 'center';
    let px = r.x + r.w / 2 - pw / 2;
    let py = r.y + r.h + GAP;
    if (side === 'top') py = r.y - GAP - ph;
    else if (side === 'right' || side === 'left') {
      px = side === 'right' ? r.x + r.w + GAP : r.x - GAP - pw;
      py = r.y + r.h / 2 - ph / 2;
    } else if (side === 'center') py = sh / 2 - ph / 2;
    px = round(fit(px, PAD, Math.max(PAD, sw - pw - PAD)));
    py = round(fit(py, PAD, Math.max(PAD, sh - ph - PAD)));
    pop.dataset['side'] = side;
    const pto = 'translate(' + px + 'px,' + py + 'px)';
    if (animate) pop.style.transform = pto;
    else {
      pop.style.transitionProperty = 'opacity';
      pop.style.transform = pto;
      void pop.offsetWidth;
      pop.style.transitionProperty = '';
    }

    // An unmoved box covering target and popover, so scrolling can bring both into view mid-glide.
    const top = Math.min(r.y, py);
    const bottom = Math.max(r.y + r.h, py + ph);
    // When both do not fit on the screen, the buttons in the popover matter most.
    const both = bottom - top <= window.innerHeight - 24;
    probe.style.top = (both ? top : py) + 'px';
    probe.style.height = (both ? bottom - top : ph) + 'px';
  };

  const placeRef = useRef(place);
  useLayoutEffect(() => {
    placeRef.current = place;
  });

  useLayoutEffect(() => {
    const changed = lastIndex.current !== index;
    lastIndex.current = index;
    if (index < 0) {
      prevRect.current = null;
      return;
    }
    placeRef.current(changed && prevRect.current !== null);
    if (!changed) return;
    const pop = popRef.current;
    if (focusOnOpen.current && pop) {
      focusOnOpen.current = false;
      pop.focus({ preventScroll: true });
    }
    if (scrollOnStep.current) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      probeRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    }
    // The latest place() is read from its ref; index and steps are what matter here.
  }, [index, steps]);

  // Re-measure when the stage or the screen inside it changes size.
  useEffect(() => {
    const stage = stageRef.current;
    if (!active || !stage) return;
    const ro = new ResizeObserver(() => {
      if (stage.clientWidth + 'x' + stage.clientHeight !== lastSize.current) placeRef.current(false);
    });
    ro.observe(stage);
    const screen = stage.firstElementChild;
    if (screen) ro.observe(screen);
    return () => ro.disconnect();
  }, [active]);

  const go = (i: number) => {
    const s = steps[i];
    if (!s) return;
    scrollOnStep.current = true;
    setStep(i);
    setAnnounce('Step ' + (i + 1) + ' of ' + count + ': ' + s.title);
    onStepChange?.(i, s);
  };

  const start = () => {
    const s = steps[0];
    if (!s) return;
    if (index === 0) {
      popRef.current?.focus();
      return;
    }
    focusOnOpen.current = true;
    scrollOnStep.current = true;
    setStep(0);
    setAnnounce('');
    onStepChange?.(0, s);
  };

  const end = (completed: boolean) => {
    const root = rootRef.current;
    const a = document.activeElement;
    if (!a || a === document.body || (root && root.contains(a))) startRef.current?.focus({ preventScroll: true });
    setStep(-1);
    setAnnounce(completed ? 'Tour finished.' : 'Tour closed.');
    onFinish?.(completed);
  };

  const endRef = useRef(end);
  useLayoutEffect(() => {
    endRef.current = end;
  });

  // Esc ends the tour while focus is in the component or nowhere in particular.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented || e.isComposing) return;
      const a = document.activeElement;
      const root = rootRef.current;
      if (a && a !== document.body && !(root && root.contains(a))) return;
      e.preventDefault();
      endRef.current(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active]);

  // Optional start after mount (once, after the first paint); focus stays where the visitor is.
  const autoDone = useRef(false);
  useEffect(() => {
    const first = steps[0];
    if (!autoStart || autoDone.current || !first) return;
    const raf = requestAnimationFrame(() => {
      autoDone.current = true;
      focusOnOpen.current = false;
      scrollOnStep.current = false;
      setStep(0);
      onStepChange?.(0, first);
    });
    return () => cancelAnimationFrame(raf);
  }, [autoStart, steps, onStepChange]);

  const next = () => (index >= count - 1 ? end(true) : go(index + 1));
  const back = () => {
    if (index > 0) go(index - 1);
  };

  const onPopKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      back();
    }
  };

  const vars = { '--pt-accent-prop': accent } as CSSProperties;
  const last = index === count - 1;
  const progress = { transform: 'scaleX(' + (active ? (index + 1) / count : 0) + ')' } as CSSProperties;

  return (
    <section data-m="pane" id={id} data-mech="product-tour"
      ref={rootRef}
      className={'cg-tour ' + className}
      data-theme={theme}
      data-decoration={decoration}
      data-active={active || undefined}
      style={vars}
      aria-labelledby={titleId}
    >
      <div className="cg-tour__bar">
        <div className="cg-tour__intro">
          <p className="cg-tour__eyebrow">
            <span>{eyebrow}</span>
            {note && <span data-m="tag" className="cg-tour__note">{note}</span>}
          </p>
          <h2 id={titleId} className="cg-tour__title">
            {title}
          </h2>
          {text && <p className="cg-tour__text">{text}</p>}
        </div>
        {count > 0 ? (
          <button data-m="main" ref={startRef} type="button" className="cg-tour__start" onClick={start}>
            {icon('M8 5.5v13l10.5-6.5z')}
            <span>{startLabel}</span>
          </button>
        ) : (
          <p className="cg-tour__empty">{emptyText}</p>
        )}
      </div>

      <div ref={stageRef} className="cg-tour__stage">
        {children ?? <SampleScreen />}
        <div className="cg-tour__clip" aria-hidden="true">
          <div ref={spotRef} className="cg-tour__spot" />
        </div>
        <div ref={probeRef} className="cg-tour__probe" aria-hidden="true" />
        <div data-m="drop"
          ref={popRef}
          className="cg-tour__pop"
          role="dialog"
          aria-labelledby={popTitleId}
          aria-describedby={popBodyId}
          tabIndex={-1}
          hidden={!active}
          onKeyDown={onPopKey}
        >
          <div className="cg-tour__meta">
            <span className="cg-tour__count"><MechDrum text={String(active ? index + 1 + ' of ' + count : '')} /></span>
            <span className="cg-tour__track" aria-hidden="true">
              <span data-m="gauge" className="cg-tour__fill" style={progress} />
            </span>
          </div>
          <h3 id={popTitleId} className="cg-tour__ptitle">
            {current?.title}
          </h3>
          <p id={popBodyId} className="cg-tour__pbody">
            {current?.body}
          </p>
          <div className="cg-tour__actions">
            <button data-m="key" type="button" className="cg-tour__skip" onClick={() => end(false)}>
              Skip
            </button>
            {count > 1 && (
              <button data-m="key" type="button" className="cg-tour__back" aria-disabled={index <= 0 || undefined} onClick={back}>
                Back
              </button>
            )}
            <button data-m="key" data-main="" type="button" className="cg-tour__next" onClick={next}>
              {last ? 'Finish' : 'Next'}
            </button>
          </div>
        </div>
      </div>
      <div className="cg-tour__sr" role="status" aria-live="polite">
        {announce}
      </div>
    </section>
  );
}
`;export{e as default};