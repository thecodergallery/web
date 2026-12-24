import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CopyButton } from '@/components/gallery/CopyButton';
import { UI_STYLE_INFO } from '@/components/gallery/uiStyleInfo';
import { flavorSuffix, getItem, hasUiStyle, installCommand, isVisible, previewCss, registry, type UiStyle } from '@/registry';
import { useAccent } from '@/lib/accent';
import { useFlavor } from '@/lib/flavor';
import { reducedMotion, useInView } from '@/lib/motion';
import { useUiStyle } from '@/lib/uiStyle';

const PollCard = lazy(() => import('@/registry/components/PollCard.jsx'));
const ColorPicker = lazy(() => import('@/registry/components/ColorPicker.jsx'));
const MorphingDock = lazy(() => import('@/registry/components/MorphingDock.jsx'));

const PIECES = ['poll-card', 'color-picker', 'morphing-dock'];
const LINK = 'poll-card';
const styled = registry.filter((r) => isVisible(r.slug) && hasUiStyle(r, 'glass') && hasUiStyle(r, 'soft')).length;

/** The same three live pieces in every UI style. Only the stylesheet changes, so a vote or a colour survives the switch. */
export function Looks() {
  const head = useInView<HTMLDivElement>(0.4);
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [css, setCss] = useState<Partial<Record<UiStyle, string>>>({});
  const [ui, setUi] = useState<UiStyle>('mechanical');
  const touched = useRef(false);
  const [, remember] = useUiStyle();
  const [flavor] = useFlavor();
  const accent = useAccent().value;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setNear(true);
      io.disconnect();
    }, { rootMargin: '400px' });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  // Both other styles load up front, so pressing one answers at once.
  useEffect(() => {
    if (!near) return;
    let active = true;
    const items = PIECES.map((slug) => getItem(slug)!);
    for (const look of ['glass', 'soft'] as const) {
      Promise.all(items.map((item) => previewCss(item, look))).then((parts) => active && setCss((c) => ({ ...c, [look]: parts.join('\n') })), () => {});
    }
    return () => { active = false; };
  }, [near]);

  const pick = (next: UiStyle) => {
    if (next === ui) return;
    if (!document.startViewTransition || reducedMotion()) return setUi(next);
    const root = document.documentElement;
    const order = UI_STYLE_INFO.map((s) => s.id);
    root.dataset.lkWipe = order.indexOf(next) > order.indexOf(ui) ? 'right' : 'left';
    document.startViewTransition(() => flushSync(() => setUi(next))).finished.finally(() => delete root.dataset.lkWipe);
  };

  const pickRef = useRef(pick);
  useEffect(() => { pickRef.current = pick; });

  // Once, when the section is in view: show that it switches. Not after a choice, and not with reduced motion.
  const ready = Boolean(css.glass);
  useEffect(() => {
    if (!ready || reducedMotion() || !box.current) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(timer);
      if (e.isIntersecting) timer = window.setTimeout(() => {
        io.disconnect();
        if (!touched.current) pickRef.current('glass');
      }, 1200);
    }, { threshold: 0.6 });
    io.observe(box.current);
    return () => { clearTimeout(timer); io.disconnect(); };
  }, [ready]);

  const name = UI_STYLE_INFO.find((s) => s.id === ui)!.name;
  const command = installCommand(LINK, { ...flavor, ui });
  const part = flavorSuffix({ lang: 'js', styling: 'css', ui });
  const [before, after] = part ? command.split(part) : [command, ''];
  const props = { theme: 'light', accent };

  return (
    <section className="gallery-width hm-section" aria-labelledby="looks-title">
      <div ref={head} className="hm-head hm-reveal">
        <h2 id="looks-title" className="hm-title">Same component. <span className="hm-quiet">Three looks.</span></h2>
        <p className="lk-lead">{styled} components come in all three. Pick one for your whole page.</p>
      </div>
      <div ref={box} className="lk">
        <fieldset className="lk-pick">
          <legend className="sr-only">UI style</legend>
          {UI_STYLE_INFO.map((s) => (
            <label key={s.id}>
              <input type="radio" name="home-look" value={s.id} checked={ui === s.id} disabled={near && s.id !== 'mechanical' && !css[s.id]} onChange={() => { touched.current = true; pick(s.id); }} />
              <b>{s.name}</b>
              <span>{s.hint}</span>
            </label>
          ))}
        </fieldset>
        {css[ui] && <style>{css[ui]}</style>}
        <div className="lk-stage" onPointerDown={() => { touched.current = true; }} onKeyDown={() => { touched.current = true; }} data-look={ui} data-ui={ui === 'mechanical' ? undefined : ui}>
          {near && (
            <Suspense fallback={null}>
              <div><PollCard {...props} /></div>
              <div><ColorPicker {...props} label="Colour" /></div>
              <div><MorphingDock {...props} closeOutside={false} /></div>
            </Suspense>
          )}
        </div>
        <div className="lk-foot">
          <code>{before}{part && <mark>{part}</mark>}{after}</code>
          <CopyButton text={command} srLabel={`Copy install command for Poll Card in ${name}`} className="hm-round" />
          <Link to={`/components/${LINK}`} onClick={() => remember(ui)} className="alt-action">Open in {name} <ArrowRight size={16} className="hm-arrow" /></Link>
        </div>
      </div>
    </section>
  );
}
