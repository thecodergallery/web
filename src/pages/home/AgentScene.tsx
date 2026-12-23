import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Loader } from 'lucide-react';
import { CopyButton } from '@/components/gallery/CopyButton';
import { agentSetup } from '@/lib/agentSetup';
import { useScrollProgress } from '@/lib/motion';
import navbar from '@/assets/scene/navbar.webp';
import hero from '@/assets/scene/hero.webp';
import features from '@/assets/scene/features.webp';
import pricing from '@/assets/scene/pricing.webp';
import footer from '@/assets/scene/footer.webp';

const PROMPT = 'Build a landing page for my dev tool with CoderGallery. Hero, features, pricing and a footer.';
const PARTS = [
  { name: 'Morphing Navbar', src: navbar, h: 64 },
  { name: 'Terminal Hero', src: hero, h: 599 },
  { name: 'Bento Features', src: features, h: 521 },
  { name: 'Odometer Pricing', src: pricing, h: 500 },
  { name: 'Wordmark Footer', src: footer, h: 568 },
];
const TYPED = 0.26; // share of the scroll spent typing; the rest adds one section at a time
const editors = [agentSetup.claude, agentSetup.cursor, agentSetup.codex];

export function AgentScene() {
  const [chars, setChars] = useState(0);
  const [built, setBuilt] = useState(0);
  const [editor, setEditor] = useState(0);
  const scene = useScrollProgress<HTMLElement>((p) => {
    setChars(Math.round(Math.min(1, p / TYPED) * PROMPT.length));
    setBuilt(p < TYPED + 0.03 ? 0 : Math.min(PARTS.length, 1 + Math.floor(((p - TYPED - 0.03) / 0.56) * PARTS.length)));
  });
  const choice = editors[editor];
  const setup = 'command' in choice ? choice.command : choice.config;
  return (
    <section ref={scene} className="hm-agent" aria-labelledby="agent-title">
      <div className="hm-agent-pin">
        <div className="hm-glow hm-agent-glow" aria-hidden="true" />
        <div className="gallery-width hm-agent-grid">
          <div>
            <h2 id="agent-title" className="hm-title">Describe the page. <span className="hm-quiet">Your AI builds it with these.</span></h2>
            <div className="hm-chat" aria-hidden="true">
              <p>{PROMPT.slice(0, chars)}<i className="hm-caret" /></p>
              <ul>
                {PARTS.map((part, i) => (
                  <li key={part.name} data-on={i < built || undefined}>
                    {i < built - 1 || built === PARTS.length ? <Check size={15} /> : <Loader size={15} className="hm-spin" />}
                    Added {part.name}
                  </li>
                ))}
              </ul>
            </div>
            <div className="hm-connect">
              <div role="group" aria-label="AI editor" className="hm-seg" style={{ ['--at' as string]: editor, ['--n' as string]: editors.length }}>
                {editors.map((e, i) => <button key={e.id} type="button" aria-pressed={i === editor} onClick={() => setEditor(i)}>{e.name}</button>)}
              </div>
              <div className="hm-command">
                <code>{setup.replace(/\s+/g, ' ')}</code>
                <CopyButton text={setup} srLabel={`Copy setup for ${choice.name}`} className="hm-round" />
              </div>
              <Link to="/ai" className="h-link text-sm">Setup guide for every editor <ArrowRight size={15} className="hm-arrow" /></Link>
            </div>
          </div>
          <div className="hm-browser" role="img" aria-label="A landing page being assembled from five CoderGallery sections">
            <div className="hm-browser-bar"><i /><i /><i /><span>localhost:3000</span></div>
            <div className="hm-browser-view">
              <div className="hm-browser-page" data-built={built} style={{ ['--built' as string]: built }}>
                {PARTS.map((part, i) => <img key={part.name} src={part.src} alt="" width="1200" height={part.h} loading="lazy" decoding="async" data-on={i < built || undefined} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
