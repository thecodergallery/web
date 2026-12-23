import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CopyButton } from '@/components/gallery/CopyButton';
import { LiveMount } from '@/components/gallery/LiveMount';
import { toned } from '@/components/gallery/cardUtils';
import SplitFlap from '@/registry/components/SplitFlap.jsx';
import { getItem, installCommand, isVisible } from '@/registry';
import { useAccent } from '@/lib/accent';
import { useFlavor } from '@/lib/flavor';
import { useInView } from '@/lib/motion';

const PIECES: [slug: string, hint: string, area: string][] = [
  ['elastic-letters', 'Sweep across it', 'a'],
  ['card-stack', 'Drag the top card', 'b'],
  ['split-flap', 'Type a word', 'c'],
  ['tactile-keys', 'Press the keys', 'd'],
  ['tilt-card', 'Move over it', 'e'],
  ['dock', 'Run along it', 'f'],
  ['scramble-text', 'Hover the word', 'g'],
  ['magnet', 'Get close to it', 'h'],
];

function Flap() {
  const [word, setWord] = useState('HELLO');
  return (
    <div className="demo-space demo-flap hm-flap">
      <SplitFlap words={[word.trim().toUpperCase() || 'HELLO']} textColor="#FFBB38" stepMs={30} />
      <label>
        <span className="sr-only">Word for the board</span>
        <input value={word} maxLength={8} spellCheck={false} placeholder="Type a word" onFocus={(e) => e.target.select()} onChange={(e) => setWord(e.target.value)} />
      </label>
    </div>
  );
}

export function Playground() {
  const [flavor] = useFlavor();
  const accent = useAccent().value;
  const head = useInView<HTMLDivElement>(0.4);
  const grid = useInView<HTMLDivElement>(0.08);
  return (
    <section className="gallery-width hm-section" aria-labelledby="play-title">
      <div ref={head} className="hm-head hm-reveal">
        <h2 id="play-title" className="hm-title">Go on, touch everything. <span className="hm-quiet">These are the real components.</span></h2>
      </div>
      <div ref={grid} className="hm-bento">
        {PIECES.filter(([slug]) => isVisible(slug)).map(([slug, hint, area], i) => {
          const item = getItem(slug)!;
          return (
            <article key={slug} className="hm-piece" style={{ gridArea: area, ['--i' as string]: i }}>
              <div className="hm-piece-stage">
                <LiveMount className="absolute inset-0">{slug === 'split-flap' ? <Flap /> : item.preview(toned(item, accent))}</LiveMount>
              </div>
              <footer>
                <h3><Link to={`/components/${slug}`}>{item.name} <ArrowUpRight size={15} /></Link></h3>
                <p>{hint}</p>
                <CopyButton text={installCommand(slug, flavor)} srLabel={`Copy install command for ${item.name}`} className="hm-round" />
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}
