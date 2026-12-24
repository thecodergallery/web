import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Pause, Play, Search } from 'lucide-react';
import { CopyButton } from '@/components/gallery/CopyButton';
import { getItem, installCommand, isVisible, registry } from '@/registry';
import { toned } from '@/components/gallery/cardUtils';
import { useAccent } from '@/lib/accent';
import { reducedMotion } from '@/lib/motion';

type Line = [prop: string, value: string | number];
type Demo = { slug: string; tag: string; hint: string; from: Record<string, string | number>; lines: Line[] };

/** Each demo starts plain. The code types one prop at a time and the live component picks it up. */
const DEMOS = ([
  { slug: 'tactile-keys', tag: 'TactileKeys', hint: 'Press the keys', from: { size: 58, depth: 3, gap: 4, color: '#f9f8f6' }, lines: [['size', 96], ['depth', 15], ['gap', 12], ['color', '#FFD553']] },
  { slug: 'card-stack', tag: 'CardStack', hint: 'Drag the top card', from: { rotate: 0, offset: 0, scaleStep: 0, visible: 3 }, lines: [['rotate', 9], ['offset', 14], ['scaleStep', 0.04]] },
  { slug: 'split-flap', tag: 'SplitFlap', hint: 'It keeps turning', from: { tileColor: '#222323', textColor: '#ECE8DF', stepMs: 40, interval: 2600 }, lines: [['textColor', '#7CF7C1'], ['tileColor', '#0D3B2E'], ['stepMs', 28]] },
  { slug: 'elastic-letters', tag: 'ElasticLetters', hint: 'Sweep across it', from: { text: 'Hello', radius: 60, strength: 12 }, lines: [['text', 'Stretchy'], ['radius', 180], ['strength', 80]] },
] as Demo[]).filter((d) => isVisible(d.slug));

const source = ([prop, value]: Line) => (typeof value === 'string' ? `${prop}="${value}"` : `${prop}={${value}}`);
const full = (d: Demo) => d.lines.reduce((n, l) => n + source(l).length, 0);

/** One prop, coloured, cut off at `shown` characters. */
function Prop({ line, shown }: { line: Line; shown: number }) {
  const text = source(line).slice(0, shown);
  const name = line[0].length;
  return <><span className="hc-p">{text.slice(0, name)}</span>{text.slice(name, name + 1)}<span className="hc-v">{text.slice(name + 1)}</span></>;
}

export function Hero() {
  const [at, setAt] = useState(0);
  const [typed, setTyped] = useState(() => full(DEMOS[0]));
  const [playing, setPlaying] = useState(false);
  const [seen, setSeen] = useState(true);
  const frame = useRef<HTMLDivElement>(null);
  const demo = DEMOS[at];
  const total = full(demo);

  // The finished code is what gets pre-rendered. Typing starts only when motion is welcome.
  useEffect(() => {
    if (reducedMotion()) return;
    const id = setTimeout(() => { setTyped(0); setPlaying(true); }, 500);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    if (frame.current) io.observe(frame.current);
    return () => io.disconnect();
  }, []);

  let left = typed;
  const rows = demo.lines.map((line) => {
    const size = source(line).length;
    const shown = Math.max(0, Math.min(size, left));
    left -= size;
    return { line, shown, done: shown === size };
  });
  const lineJustDone = typed > 0 && rows.some((r, i) => r.done && !rows[i + 1]?.shown) && rows.every((r) => r.done || !r.shown);

  useEffect(() => {
    if (!playing || !seen) return;
    const end = typed >= total;
    const id = setTimeout(() => {
      if (end) { setAt((at + 1) % DEMOS.length); setTyped(0); }
      else setTyped(typed + 1);
    }, end ? 3400 : typed === 0 ? 900 : lineJustDone ? 700 : 48);
    return () => clearTimeout(id);
  }, [playing, seen, typed, total, at, lineJustDone]);

  const accent = useAccent().value;
  const item = getItem(demo.slug)!;
  const values = { ...toned(item, accent), ...demo.from, ...Object.fromEntries(rows.filter((r) => r.done).map((r) => r.line)) };
  const cursor = rows.findIndex((r) => !r.done);
  const pick = (i: number) => { setAt(i); setTyped(playing ? 0 : full(DEMOS[i])); };

  return (
    <section className="hc" aria-labelledby="hero-title">
      <div className="hc-copy">
        <h1 id="hero-title" className="hm-display">
          <span className="hm-mask"><span>Animated React components.</span></span>
          <span className="hm-mask"><span className="hm-quiet">Copy, paste, ship.</span></span>
        </h1>
        <p className="hm-lead hm-rise" style={{ ['--i' as string]: 2 }}>
          {registry.length} components, sections and templates, with three UI styles to pick from. TypeScript or JavaScript, Tailwind or plain CSS. Free and open source.
        </p>
        <div className="hm-actions hm-rise" style={{ ['--i' as string]: 3 }}>
          <Link to="/components" className="main-action">Browse components <ArrowRight size={17} className="hm-arrow" /></Link>
          <button type="button" className="hc-search" onClick={() => document.querySelector<HTMLButtonElement>('.find-trigger')?.click()}>
            <Search size={17} /> Quick search… <kbd>⌘ K</kbd>
          </button>
        </div>
      </div>

      <div className="gallery-width hc-demo hm-rise" style={{ ['--i' as string]: 5 }}>
        <div className="hm-glow hc-glow" aria-hidden="true" />
        <div ref={frame} className="hc-window">
          <div className="hc-bar">
            <div role="group" aria-label="Choose a component">
              {DEMOS.map((d, i) => <button key={d.slug} type="button" aria-pressed={i === at} onClick={() => pick(i)}>{getItem(d.slug)!.name}</button>)}
            </div>
            <button type="button" className="hc-icon" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause the demo' : 'Play the demo'}>
              {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
            </button>
          </div>
          <div className="hc-body">
            <div className="hc-code">
              <pre aria-label={`${item.name} code`}><code>
                <span className="hc-row"><span className="hc-k">import</span> {demo.tag} <span className="hc-k">from</span> <span className="hc-v">'./{demo.tag}'</span>;</span>
                <span className="hc-row">{' '}</span>
                <span className="hc-row">{'<'}<span className="hc-t">{demo.tag}</span></span>
                {rows.map((r, i) => (
                  <span key={r.line[0]} className="hc-row" data-now={i === cursor || undefined}>{'  '}<Prop line={r.line} shown={r.shown} />{i === cursor && <i className="hc-caret" />}</span>
                ))}
                <span className="hc-row">{'/>'}</span>
              </code></pre>
              <div className="hc-foot">
                <CopyButton text={installCommand(demo.slug)} label="Copy install" className="hc-copybtn" />
                <Link to={`/components/${demo.slug}`} className="hc-icon" aria-label={`Open ${item.name}`}><ArrowUpRight size={17} /></Link>
              </div>
            </div>
            <div className="hc-stage">
              <div key={demo.slug} className="hc-live">{item.preview(values)}</div>
              <span className="hc-hint">{demo.hint}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
