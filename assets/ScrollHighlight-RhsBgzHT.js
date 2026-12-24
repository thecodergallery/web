var e=`import { useEffect, useRef } from 'react';
import './ScrollHighlight.css';

/**
 * ScrollHighlight — a paragraph that lights up word by word as you
 * scroll through it. One CSS variable drives every word, so it stays
 * smooth even for long text. Zero dependencies.
 */
/** @param {Record<string, any>} props */
export default function ScrollHighlight({
  text = 'Great interfaces feel inevitable. Every pixel earns its place, every motion has a reason.',
  dimOpacity = 0.15,
  start = 0.85, // where it starts, as a fraction of viewport height
  end = 0.35, // where it finishes
  scrollContainer, // optional ref to a scrolling element (defaults to the page)
  as: Tag = 'p',
  className = '',
}) {
  const ref = useRef(null);
  const words = text.split(/\\s+/);

  useEffect(() => {
    const el = ref.current;
    const scroller = scrollContainer?.current || window;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const box =
        scroller === window
          ? { top: 0, height: window.innerHeight }
          : scroller.getBoundingClientRect();
      const from = box.top + box.height * start;
      const to = box.top + box.height * end - r.height;
      const p = Math.min(1, Math.max(0, (from - r.top) / (from - to)));
      el.style.setProperty('--sh-p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollContainer, start, end]);

  return (
    <Tag
      ref={ref}
      className={\`scroll-highlight \${className}\`}
      style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', color: 'var(--cg-fg, revert-layer)', '--sh-n': words.length, '--sh-dim': dimOpacity }}
    >
      {words.map((w, i) => (
        <span key={i} className="scroll-highlight__word" style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', '--i': i }}>
          {w}{' '}
        </span>
      ))}
    </Tag>
  );
}
`;export{e as default};