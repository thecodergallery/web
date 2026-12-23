import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Check, Wrench } from 'lucide-react';
import { getItem, isVisible } from '@/registry';
import { reducedMotion } from '@/lib/motion';

const shots = import.meta.glob<string>('/src/assets/wall/*.webp', { eager: true, import: 'default' });
const CHATS = [
  { ask: 'Find an animated hero for my launch', call: 'search_components', reply: 'Three heroes fit a launch page:', slugs: ['terminal-hero', 'departure-board-hero', 'orbit-hero'] },
  { ask: 'Add a background that moves', call: 'search_components', reply: 'These run behind your content:', slugs: ['silk-current', 'wave-lines', 'flow-field'] },
  { ask: 'Install the Dock in my project', call: 'get_component_code', reply: 'Added Dock in TypeScript and Tailwind, to match your project.', slugs: ['dock'] },
].map((c) => ({ ...c, slugs: c.slugs.filter(isVisible) }));

/** An example chat: pick a prompt and watch how an AI editor answers through the MCP server. */
export function AskDemo() {
  const [at, setAt] = useState(0);
  const [stage, setStage] = useState(3); // 0 typing, 1 tool call, 2 tool done, 3 answer
  const chat = CHATS[at];
  useEffect(() => {
    if (stage >= 3) return;
    const t = setTimeout(() => setStage(stage + 1), [350, 750, 350][stage]);
    return () => clearTimeout(t);
  }, [stage, at]);
  const pick = (i: number) => {
    setAt(i);
    setStage(reducedMotion() ? 3 : 0);
  };
  return (
    <div className="ask" aria-label="Example chat">
      <div className="ask-log" aria-live="polite">
        <p key={`q${at}${stage === 0}`} className="ask-me">{chat.ask}</p>
        {stage > 0 && <p className="ask-tool" data-done={stage > 1 || undefined}>{stage > 1 ? <Check size={15} /> : <Wrench size={15} className="hm-spin" />} codergallery: {chat.call}</p>}
        {stage > 2 && (
          <div className="ask-answer">
            <p>{chat.reply}</p>
            <div data-n={chat.slugs.length}>
              {chat.slugs.map((slug, i) => (
                <Link key={slug} to={`/components/${slug}`} style={{ ['--i' as string]: i }}>
                  <img src={shots[`/src/assets/wall/${slug}.webp`]} alt="" width="440" height="289" />
                  <span>{getItem(slug)!.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="ask-prompts">
        <p>Example chat. Try a prompt:</p>
        {CHATS.map((c, i) => <button key={c.ask} type="button" aria-pressed={i === at} onClick={() => pick(i)}>{c.ask} <ArrowUp size={15} /></button>)}
      </div>
    </div>
  );
}
