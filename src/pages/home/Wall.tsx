import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getItem, isVisible, registry } from '@/registry';
import { useInView, useScrollProgress } from '@/lib/motion';

const shots = import.meta.glob<string>('/src/assets/wall/*.webp', { eager: true, import: 'default' });
const ROWS = [
  ['silk-current', 'elastic-letters', 'globe-reach', 'card-stack', 'scramble-text', 'departure-board-hero', 'orbit-hero', 'color-picker', 'wave-lines'],
  ['tactile-keys', 'event-horizon-404', 'tilt-card', 'terminal-hero', 'kinetic-knot', 'ocean-404', 'split-flap', 'signal-map', 'contour-map'],
  ['particle-field', 'dock', 'light-rays', 'keycap-cta', 'lens-bars', 'aurora', 'grotto-404', 'odometer-pricing', 'flow-field'],
].map((row) => row.filter((slug) => isVisible(slug) && shots[`/src/assets/wall/${slug}.webp`]));

function Row({ slugs, copy = false }: { slugs: string[]; copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined}>
      {slugs.map((slug) => (
        <li key={slug}>
          <Link to={`/components/${slug}`} tabIndex={copy ? -1 : undefined}>
            <img src={shots[`/src/assets/wall/${slug}.webp`]} alt="" width="440" height="289" loading="lazy" decoding="async" />
            <span>{getItem(slug)!.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Wall() {
  const head = useInView<HTMLDivElement>(0.4);
  const wall = useScrollProgress<HTMLElement>();
  return (
    <section ref={wall} className="hm-wall" aria-labelledby="wall-title">
      <div ref={head} className="gallery-width hm-head hm-reveal">
        <h2 id="wall-title" className="hm-title">{registry.length} pieces. <span className="hm-quiet">None of them look the same.</span></h2>
        <Link to="/components" className="alt-action">Browse all <ArrowRight size={16} className="hm-arrow" /></Link>
      </div>
      <div className="hm-wall-stage">
        <div className="hm-wall-plane">
          {ROWS.map((slugs, i) => (
            <div key={i} className="hm-wall-row" data-back={i === 1 || undefined}>
              <Row slugs={slugs} />
              <Row slugs={slugs} copy />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
