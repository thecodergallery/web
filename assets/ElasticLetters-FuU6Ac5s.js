var e=`import { useEffect, useRef, type ElementType } from 'react';
import './ElasticLetters.css';

/**
 * ElasticLetters — every letter hangs on its own spring. The cursor
 * pushes letters out of the way and they wobble back into place.
 * Inherits your font, size and colour. Respects reduced motion.
 * Zero dependencies.
 */
export interface ElasticLettersProps {
  text?: string;
  /** Element to render, like 'h1' or 'p'. */
  as?: ElementType;
  /** Cursor reach in px. */
  radius?: number;
  /** How far letters get pushed, in px. */
  strength?: number;
  /** Spring pull, 0–1. */
  stiffness?: number;
  /** 0–1. Lower wobbles longer. */
  damping?: number;
  className?: string;
}

export default function ElasticLetters({
  text = 'Push the letters around',
  as: Tag = 'h2',
  radius = 110,
  strength = 36,
  stiffness = 0.12,
  damping = 0.8,
  className = '',
}: ElasticLettersProps) {
  const wrapRef = useRef<HTMLElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const opts = useRef({ radius, strength, stiffness, damping });
  useEffect(() => {
    opts.current = { radius, strength, stiffness, damping };
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const els = letters.current.filter((el): el is HTMLSpanElement => el !== null);
    const s = els.map(() => ({ cx: 0, cy: 0, x: 0, y: 0, vx: 0, vy: 0 }));
    const mouse = { x: -9999, y: -9999, on: false };
    let raf = 0;

    // rest centres, from layout offsets (these ignore transforms)
    const measure = () => {
      els.forEach((el, i) => {
        let x = el.offsetWidth / 2;
        let y = el.offsetHeight / 2;
        let n: HTMLElement | null = el;
        while (n && n !== wrap) {
          x += n.offsetLeft;
          y += n.offsetTop;
          n = n.offsetParent as HTMLElement | null;
        }
        s[i]!.cx = x;
        s[i]!.cy = y;
      });
    };

    const tick = () => {
      raf = 0;
      const { radius, strength, stiffness, damping } = opts.current;
      let moving = false;
      els.forEach((el, i) => {
        const p = s[i]!;
        let tx = 0;
        let ty = 0;
        if (mouse.on) {
          const dx = p.cx - mouse.x;
          const dy = p.cy - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < radius) {
            const f = (1 - d / radius) ** 2 * strength;
            tx = (dx / d) * f;
            ty = (dy / d) * f;
          }
        }
        p.vx = (p.vx + (tx - p.x) * stiffness) * damping;
        p.vy = (p.vy + (ty - p.y) * stiffness) * damping;
        p.x += p.vx;
        p.y += p.vy;
        if (Math.abs(p.vx) + Math.abs(p.vy) + Math.abs(tx - p.x) + Math.abs(ty - p.y) > 0.02) moving = true;
        const rot = Math.max(-18, Math.min(18, p.vx * 1.6 + p.x * 0.23));
        el.style.transform = \`translate(\${p.x.toFixed(2)}px, \${p.y.toFixed(2)}px) rotate(\${rot.toFixed(2)}deg) scaleY(\${1 + Math.min(0.36, Math.abs(p.vy) / 24)})\`;
      });
      if (moving) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      const reach = opts.current.radius;
      const inside = e.clientX > r.left - reach && e.clientX < r.right + reach && e.clientY > r.top - reach && e.clientY < r.bottom + reach;
      if (!inside && !mouse.on) return;
      mouse.x = (e.clientX - r.left) * wrap.offsetWidth / (r.width || 1);
      mouse.y = (e.clientY - r.top) * wrap.offsetHeight / (r.height || 1);
      mouse.on = inside;
      start();
    };
    const onLeave = () => {
      mouse.on = false;
      start();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointercancel', onLeave);
    window.addEventListener('touchend', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointercancel', onLeave);
      window.removeEventListener('touchend', onLeave);
      els.forEach((el) => {
        el.style.transform = '';
      });
    };
  }, [text]);

  let k = 0;

  const words = text.split(' ');

  return (
    <Tag ref={wrapRef} style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))', color: 'var(--cg-fg, revert-layer)' }} className={\`elastic-letters \${className}\`}>
      <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}>{text}</span>
      {words.map((word, wi) => (
        <span key={wi} aria-hidden="true">
          <span style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="elastic-letters__word">
            {Array.from(word).map((ch) => {
              const i = k++;
              return (
                <span key={i} ref={(el) => {
                    letters.current[i] = el;
                  }} className="elastic-letters__char">
                  {ch}
                </span>
              );
            })}
          </span>
          {wi < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
}
`;export{e as default};