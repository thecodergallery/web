var e=`import { useEffect, useRef, useState, type CSSProperties } from 'react';

const typing = (el: EventTarget | null) => el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

const STYLES = \`[data-keycap-cta]{--kc-bg:var(--cg-bg, #121210);--kc-fg:var(--cg-fg, #ece8df);--kc-muted:var(--cg-muted, rgba(236,232,223,.62));--kc-key:var(--cg-paper, #ece8df);--kc-key-text:var(--cg-ink, #121210)}
[data-keycap-cta][data-theme=light]{--kc-bg:var(--cg-bg, #d7e1eb);--kc-fg:var(--cg-fg, #1b2736);--kc-muted:var(--cg-muted, rgba(18,18,16,.62));--kc-key:#1b1b18;--kc-key-text:var(--cg-paper, #ece8df)}
[data-kc-inner]{--kc-size:min(96px,calc((100cqi - 40px) / (var(--kc-units) * 1.18)));--kc-depth:calc(var(--kc-size) * 0.11)}
[data-kc-key]{--kc-c:var(--kc-key);box-shadow:0 var(--kc-depth) 0 color-mix(in srgb,var(--kc-c) 66%,#000);transition:transform 90ms cubic-bezier(.3,.7,.4,1.4),box-shadow 90ms cubic-bezier(.3,.7,.4,1.4)}
[data-kc-key][data-tone=accent]{--kc-c:var(--kc-accent);color:var(--cg-ink, #121210)}
[data-kc-key][data-down]{transform:translateY(calc(var(--kc-depth) - 1px));box-shadow:0 1px 0 color-mix(in srgb,var(--kc-c) 66%,#000);transition-duration:40ms}
[data-kc-enter]{--kc-c:var(--kc-accent);box-shadow:0 7px 0 color-mix(in srgb,var(--kc-c) 66%,#000);transition:transform 90ms cubic-bezier(.3,.7,.4,1.4),box-shadow 90ms cubic-bezier(.3,.7,.4,1.4)}
[data-kc-enter]:hover{transform:translateY(2px);box-shadow:0 5px 0 color-mix(in srgb,var(--kc-c) 66%,#000)}
[data-kc-enter]:active,[data-kc-enter][data-down]{transform:translateY(6px);box-shadow:0 1px 0 color-mix(in srgb,var(--kc-c) 66%,#000);transition-duration:40ms}
[data-kc-enter][data-armed]{outline:2px solid var(--kc-accent);outline-offset:6px;animation:keycap-cta-ready 1.2s ease-in-out infinite}
[data-kc-enter]:focus-visible{outline:2px solid var(--kc-fg);outline-offset:6px}
@keyframes keycap-cta-ready{50%{outline-offset:10px}}
@media (hover:none){[data-kc-hint]{display:none}}
@container (max-width:520px){[data-kc-hint]{display:none}}
@media (prefers-reduced-motion:reduce){[data-kc-key],[data-kc-enter]{transition:none}[data-kc-enter][data-armed]{animation:none}}\`;

/**
 * KeycapCTA — a call-to-action section whose headline is spelled out in
 * chunky 3D keycaps. The keys ripple now and then, press when you click
 * them, and press along with your real keyboard. Type the word and the
 * Enter key lights up: press Enter to go. Sizes itself to its own width.
 * Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface KeycapCTAProps {
  /** Small label above the keys. */
  eyebrow?: string;
  /** Letters on the keys. Keys after a space use the accent colour. */
  word?: string;
  text?: string;
  /** Text on the Enter key button. */
  primaryLabel?: string;
  /** Where the Enter key goes. */
  primaryHref?: string;
  /** Press keys along with the real keyboard while the section is on screen. */
  keyboard?: boolean;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  accent?: string;
  className?: string;
}

export default function KeycapCTA({
  eyebrow = 'Ready when you are',
  word = 'SHIP IT', // the keys; a space starts the accent word
  text = 'Everything you need to launch this week. Free while you build, fair when you grow.',
  primaryLabel = 'Start building',
  primaryHref = '#',
  keyboard = true, // press along with the real keyboard while in view
  theme = 'light', // 'dark' | 'light'
  accent = '#FF7149',
  className = '',
}: KeycapCTAProps) {
  const chars = Array.from(String(word).toUpperCase());
  const letters = chars.filter((c) => c !== ' ');
  const firstSpace = chars.indexOf(' ');
  const units = letters.length + (chars.length - letters.length) * 0.6;

  const rootRef = useRef<HTMLElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [down, setDown] = useState(() => new Set<number>());
  const [enter, setEnter] = useState(false);
  const [armed, setArmed] = useState(false);
  const live = useRef({ chars, letters, armed, keyboard });
  useEffect(() => {
    live.current = { chars, letters, armed, keyboard };
  });

  const press = (i: number, on: boolean) =>
    setDown((s) => {
      if (s.has(i) === on) return s;
      const next = new Set(s);
      if (on) next.add(i);
      else next.delete(i);
      return next;
    });

  useEffect(() => {
    const root = rootRef.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = false;
    let progress = 0;
    let touched = 0; // last time someone pressed a key
    if (!root) return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    // now and then a ripple runs along the keys
    const wave = () => {
      if (!visible || still || performance.now() - touched < 6000) return;
      live.current.chars.forEach((c, i) => {
        if (c === ' ') return;
        timers.push(setTimeout(() => press(i, true), i * 85));
        timers.push(setTimeout(() => press(i, false), i * 85 + 150));
      });
    };
    const loop = setInterval(wave, 4200);
    const io = new IntersectionObserver(([e]) => {
      visible = e!.isIntersecting;
      if (visible) timers.push(setTimeout(wave, 500));
    });
    io.observe(root);

    const onDown = (e: KeyboardEvent) => {
      const { chars, letters, armed, keyboard } = live.current;
      if (!keyboard || !visible || e.repeat || e.metaKey || e.ctrlKey || e.altKey || typing(e.target)) return;
      touched = performance.now();
      if (e.key === 'Enter' && armed) {
        e.preventDefault();
        setEnter(true);
        timers.push(setTimeout(() => linkRef.current?.click(), 160));
        return;
      }
      const k = e.key.length === 1 ? e.key.toUpperCase() : '';
      if (!k) return;
      chars.forEach((c, i) => c === k && press(i, true));
      progress = k === letters[progress] ? progress + 1 : k === letters[0] ? 1 : 0;
      if (progress >= letters.length) {
        progress = 0;
        setArmed(true);
      }
    };
    const onUp = (e: KeyboardEvent) => {
      const k = e.key.length === 1 ? e.key.toUpperCase() : '';
      live.current.chars.forEach((c, i) => c === k && press(i, false));
      if (e.key === 'Enter') setEnter(false);
    };
    const clear = () => {
      setDown(new Set<number>());
      setEnter(false);
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', clear);
    return () => {
      clearInterval(loop);
      timers.forEach(clearTimeout);
      io.disconnect();
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', clear);
    };
  }, []);

  return (
    <section
      ref={rootRef}
      data-keycap-cta="" className={\`bg-[var(--kc-bg)] text-[color:var(--kc-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--kc-accent': \`var(--cg-accent, \${accent})\`, '--kc-units': units } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div data-kc-inner className="mx-auto flex max-w-[1240px] flex-col items-center px-5 py-[clamp(72px,11cqi,140px)] text-center">
        {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono text-xs uppercase tracking-[0.14em] text-[color:var(--kc-muted)]">{eyebrow}</span>}
        <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="mb-0 mt-8 flex gap-[calc(var(--kc-size)*0.16)] pb-[var(--kc-depth)] text-[calc(var(--kc-size)*0.42)] font-semibold leading-none">
          <span className="sr-only">{word}</span>
          {chars.map((c, i) =>
            c === ' ' ? (
              <i key={i} className="w-[calc(var(--kc-size)*0.45)]" aria-hidden="true" />
            ) : (
              <span
                key={i}
                data-kc-key className="grid h-[var(--kc-size)] w-[var(--kc-size)] cursor-pointer touch-manipulation select-none place-items-center rounded-[calc(var(--kc-size)*0.2)] bg-[var(--kc-c)] text-[color:var(--kc-key-text)]"
                data-tone={firstSpace >= 0 && i > firstSpace ? 'accent' : undefined}
                data-down={down.has(i) || undefined}
                aria-hidden="true"
                onPointerDown={() => press(i, true)}
                onPointerUp={() => press(i, false)}
                onPointerLeave={() => press(i, false)}
              >
                {c}
              </span>
            ),
          )}
        </h2>
        {text && <p className="mb-0 mt-9 max-w-[30em] text-[clamp(1rem,1.6cqi,1.1875rem)] leading-[1.55] text-[color:var(--kc-muted)] [text-wrap:balance]">{text}</p>}
        <a ref={linkRef} data-kc-enter className="mt-9 inline-flex h-[58px] items-center gap-3.5 rounded-[14px] bg-[var(--kc-c)] px-7 text-base font-semibold text-[var(--cg-ink,#121210)] no-underline" href={primaryHref} data-down={enter || undefined} data-armed={armed || undefined}>
          {primaryLabel}
          <span className="text-[1.25em] opacity-70" aria-hidden="true">
            ↵
          </span>
        </a>
        {keyboard && (
          <p style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} data-kc-hint className="mb-0 mt-6 font-mono text-xs tracking-[0.08em] text-[color:var(--kc-muted)]" aria-hidden="true">
            {armed ? 'Now press Enter' : \`or type \${letters.join(' ')} on your keyboard\`}
          </p>
        )}
      </div>
    </section>
  );
}
`;export{e as default};