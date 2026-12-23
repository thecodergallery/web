import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { CopyButton } from '@/components/gallery/CopyButton';
import KineticKnot from '@/registry/components/KineticKnot.jsx';
import { installCommand, registry } from '@/registry';
import { reducedMotion } from '@/lib/motion';

const materials = [
  ['Cobalt', '#103CFF'],
  ['Vermilion', '#FF4823'],
  ['Jade', '#00BC86'],
  ['Graphite', '#6B7080'],
];

export function Hero() {
  const [color, setColor] = useState(materials[0][1]);
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLElement>(null);

  // The Knot leans toward the pointer. Written straight to CSS variables, eased by a small loop.
  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion() || !matchMedia('(hover: hover)').matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0;
    const step = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      el.style.setProperty('--mx', x.toFixed(4));
      el.style.setProperty('--my', y.toFixed(4));
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
      frame ||= requestAnimationFrame(step);
    };
    const leave = () => { tx = ty = 0; frame ||= requestAnimationFrame(step); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  const command = installCommand('kinetic-knot');
  return (
    <section ref={root} className="hm-hero" aria-labelledby="hero-title" style={{ ['--tone' as string]: color }}>
      <div className="hm-glow hm-hero-glow" aria-hidden="true" />
      <div className="gallery-width hm-hero-grid">
        <div className="hm-hero-copy">
          <h1 id="hero-title" className="hm-display">
            <span className="hm-mask"><span>React components</span></span>
            <span className="hm-mask"><span className="hm-quiet">with character.</span></span>
          </h1>
          <p className="hm-lead hm-rise" style={{ ['--i' as string]: 3 }}>
            {registry.length} animated components, sections and templates. Play with one here, then copy the code into your project. Free and open source.
          </p>
          <div className="hm-actions hm-rise" style={{ ['--i' as string]: 4 }}>
            <Link to="/components" className="main-action">Browse components <ArrowRight size={17} className="hm-arrow" /></Link>
            <Link to="/components/templates" className="alt-action">View templates</Link>
          </div>
        </div>
        <div className="hm-knot">
          <div className="hm-knot-stage"><KineticKnot color={color} speed={paused ? 0 : 0.85} /></div>
        </div>
        <div className="hm-tools hm-rise" style={{ ['--i' as string]: 6 }}>
          <strong>Kinetic Knot</strong>
          <div role="group" aria-label="Knot colour">
            {materials.map(([name, shade]) => (
              <button key={name} type="button" onClick={() => setColor(shade)} aria-label={name} title={name} aria-pressed={color === shade}>
                <span style={{ backgroundColor: shade }} />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play motion' : 'Pause motion'}>
            {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
          </button>
          <CopyButton text={command} label="Copy install" className="hm-tool-copy" />
          <Link to={`/components/kinetic-knot?${new URLSearchParams({ color, tab: 'code' })}`} aria-label="Open Kinetic Knot"><ArrowUpRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}
