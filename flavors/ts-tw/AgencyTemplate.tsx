import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent, type RefObject } from 'react';

const STYLES = `[data-agency-template]{--ag-bg:#0f0e0d;--ag-fg:#f3efe8;--ag-muted:rgba(243,239,232,0.58);--ag-line:rgba(243,239,232,0.14);--ag-panel:#1a1816;--ag-ink:#0f0e0d;--ag-serif:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif}
[data-agency-template][data-theme='light']{--ag-bg:#fff1e3;--ag-fg:#251511;--ag-muted:rgba(20,18,16,0.6);--ag-line:rgba(20,18,16,0.14);--ag-panel:#e8e1d4}
[data-agency-template] [data-reveal]{opacity:0;transform:translateY(30px);transition:opacity 0.9s ease,transform 0.9s cubic-bezier(0.16,1,0.3,1)}
[data-agency-template] [data-reveal][data-shown]{opacity:1;transform:none}
[data-ag-nav][data-scrolled]{background:color-mix(in srgb,var(--ag-bg) 85%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
[data-ag-nav][data-open]{background:transparent;backdrop-filter:none;-webkit-backdrop-filter:none}
[data-ag-talk]:hover{background:var(--ag-fg);color:var(--ag-bg)}
[data-ag-menu-btn]{font:inherit;font-size:14px;font-weight:600}
[data-ag-nav][data-open] [data-ag-menu-btn]{background:var(--ag-ink);color:var(--ag-accent)}
[data-ag-menu-icon]::before,[data-ag-menu-icon]::after{content:'';position:absolute;width:12px;height:1.5px;background:var(--ag-ink);transition:transform 0.4s cubic-bezier(0.16,1,0.3,1)}
[data-ag-menu-icon]::before{transform:translateY(-2.5px)}
[data-ag-menu-icon]::after{transform:translateY(2.5px)}
[data-ag-nav][data-open] [data-ag-menu-icon]::before{transform:rotate(45deg)}
[data-ag-nav][data-open] [data-ag-menu-icon]::after{transform:rotate(-45deg)}
[data-ag-nav][data-open] [data-ag-overlay]{clip-path:circle(150% at calc(100% - 48px) 38px);visibility:visible}
[data-ag-nav][data-open] [data-ag-brand]{color:var(--ag-ink)}
[data-ag-nav][data-open] [data-ag-talk]{opacity:0}
[data-ag-nav][data-open] [data-ag-overlay-link]{opacity:1;transform:none;transition-delay:calc(0.25s + var(--ag-i) * 70ms)}
[data-ag-overlay-link]:hover{letter-spacing:-0.03em}
[data-ag-eyebrow]::before{content:'';width:8px;height:8px;border-radius:50%;background:var(--ag-accent)}
[data-ag-work]{--ag-x:50%;--ag-y:50%}
[data-ag-work][data-active] [data-ag-preview]{opacity:1;transform:translate(calc(var(--ag-x) - 50%),calc(var(--ag-y) - 50%)) scale(1) rotate(-3deg)}
[data-ag-preview],[data-ag-thumb]{background:radial-gradient(40% 50% at 70% 30%,rgba(255,255,255,0.35),transparent 70%),linear-gradient(135deg,#3f5a3c,#a9c08e)}
[data-ag-preview][data-tone='1'],[data-ag-thumb][data-tone='1']{background:radial-gradient(30% 40% at 30% 60%,#f6e7cf,transparent 70%),linear-gradient(160deg,#6b3d23,#c58a52)}
[data-ag-preview][data-tone='2'],[data-ag-thumb][data-tone='2']{background:radial-gradient(50% 50% at 50% 100%,#ffd98a,transparent 70%),linear-gradient(180deg,#121733,#3a4a8f)}
[data-ag-preview][data-tone='3'],[data-ag-thumb][data-tone='3']{background:repeating-linear-gradient(90deg,rgba(0,0,0,0.12) 0 2px,transparent 2px 22px),linear-gradient(135deg,#e8d8c4,#d46f4d)}
[data-ag-preview][data-tone='4'],[data-ag-thumb][data-tone='4']{background:radial-gradient(60% 60% at 20% 20%,#ff6b3d,transparent 60%),linear-gradient(200deg,#161616,#3a3a3a)}
[data-ag-row][data-dim]{opacity:0.3}
[data-ag-row]:hover [data-ag-row-name]{transform:translateX(12px)}
[data-ag-services] [data-ag-eyebrow]{color:color-mix(in srgb,var(--ag-bg) 60%,transparent)}
[data-ag-picker-btn]{border:0;border-bottom:1px solid color-mix(in srgb,var(--ag-bg) 14%,transparent);font:inherit;font-size:clamp(2rem,8cqi,5rem);font-weight:800}
[data-ag-picker-btn][data-on]{color:var(--ag-bg)}
[data-ag-picker-btn][data-on] [data-ag-picker-num]{color:var(--ag-accent)}
[data-agency-template] [data-ag-step][data-shown]{transform:rotate(calc((var(--ag-i) - 1.5) * 1.6deg));transition:opacity 0.9s ease,transform 0.5s cubic-bezier(0.16,1,0.3,1)}
[data-agency-template] [data-ag-step][data-shown]:hover{transform:rotate(0deg) translateY(-6px)}
[data-ag-step]:nth-child(2){background:var(--ag-accent);color:var(--ag-ink)}
[data-ag-award]:hover{padding-left:12px;padding-right:12px;background-size:100% 100%;color:var(--ag-ink)}
[data-ag-magnet]{--ag-mx:0px;--ag-my:0px}
[data-ag-input]{border:0;border-bottom:1px solid var(--ag-line);font:inherit;font-size:18px}
[data-ag-input]:focus{border-color:var(--ag-accent);outline:none}
[data-ag-budget]{font:inherit;font-size:14px}
[data-ag-budget][data-on]{border-color:var(--ag-fg);background:var(--ag-fg);color:var(--ag-bg)}
[data-ag-submit]{font:inherit;font-size:16px;font-weight:700}
[data-ag-submit]:hover{gap:18px}
[data-ag-footer-link]:hover{text-decoration:underline}
@container (min-width:600px){[data-ag-talk]{display:inline-flex}[data-ag-process]{grid-template-columns:repeat(2,minmax(0,1fr))}[data-ag-award]{grid-template-columns:1.4fr 1fr auto}[data-ag-award-project],[data-ag-award-year]{grid-column:auto;grid-row:auto}[data-ag-footer-top]{grid-template-columns:repeat(3,minmax(0,1fr))}}
@container (min-width:900px){[data-ag-preview]{display:flex}[data-ag-thumb]{display:none}[data-ag-row]{grid-template-columns:1fr 14em 5em;grid-template-rows:auto;padding:26px 0}[data-ag-row-kind],[data-ag-row-year]{grid-column:auto;grid-row:auto}[data-ag-row-year]{text-align:right}[data-ag-picker]{grid-template-columns:minmax(0,1.1fr) minmax(0,0.9fr);gap:64px;align-items:center}[data-ag-process]{grid-template-columns:repeat(4,minmax(0,1fr))}[data-ag-contact-inner]{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:80px;align-items:start}}
@keyframes ag-line{from{transform:translateY(110%) rotate(3deg)}to{transform:none}}
@keyframes ag-fade{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes ag-bob{50%{transform:translateY(6px)}}
@keyframes ag-marquee{to{transform:translateX(-50%)}}
@keyframes ag-pop{from{opacity:0;transform:scale(0.7)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){[data-agency-template] *,[data-agency-template] *::before,[data-agency-template] *::after,[data-agency-template] [data-reveal]{animation:none !important;transition:none !important}[data-agency-template] [data-reveal]{opacity:1;transform:none}}`;

/**
 * AgencyTemplate — a whole site for a creative studio, with sections made
 * only for it: a navbar that opens a full-screen menu, a hero in huge type
 * with a sliding list of services, a project list with a preview that follows
 * the pointer, a service picker, playful process cards, a client quote, an
 * awards table, a contact block with a magnetic button and a budget picker,
 * and a footer with the studio name across the whole width. Change the words
 * right here to fit your studio. Dark or light theme, one accent colour.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface AgencyTemplateProps {
  /** Studio name, used in the navbar and the footer. */
  brand?: string;
  /** Colour theme for the whole page. */
  theme?: 'dark' | 'light';
  /** One accent colour for highlights and buttons. */
  accent?: string;
  /** Optional scrolling element. Defaults to the window. */
  scrollContainer?: RefObject<HTMLElement | null>;
  className?: string;
}

const SERVICES_LINE = ['Brand identity', 'Websites', 'Motion', 'Strategy', 'Packaging', 'Campaigns'];

const PROJECTS = [
  { name: 'Moss & Co', kind: 'Brand identity', year: '2026', tone: '0' },
  { name: 'Pilot Coffee', kind: 'Packaging', year: '2026', tone: '1' },
  { name: 'Northlight', kind: 'Website', year: '2025', tone: '2' },
  { name: 'Fable Books', kind: 'Campaign', year: '2025', tone: '3' },
  { name: 'Arc Running', kind: 'Brand and web', year: '2024', tone: '4' },
];

const SERVICES = [
  {
    name: 'Brand',
    text: 'Who you are, said in one look. We find the idea, then build the system around it.',
    items: ['Strategy and naming', 'Logo and type', 'Brand guidelines', 'Tone of voice'],
  },
  {
    name: 'Digital',
    text: 'Sites and products that feel as good as they look, and load fast everywhere.',
    items: ['Websites', 'E-commerce', 'Design systems', 'Prototypes'],
  },
  {
    name: 'Motion',
    text: 'Logos that move, launch films and the small animations that make a brand feel alive.',
    items: ['Logo animation', 'Launch films', 'Social content', 'UI motion'],
  },
  {
    name: 'Campaign',
    text: 'Ideas big enough for a billboard and small enough for a phone screen.',
    items: ['Campaign ideas', 'Art direction', 'Photo and film', 'Out of home'],
  },
];

const PROCESS = [
  { title: 'Listen', text: 'Two weeks of questions, workshops and coffee. We learn your business before we touch a pencil.' },
  { title: 'Explore', text: 'Three bold routes, shown in the real world, so you can pick with confidence.' },
  { title: 'Craft', text: 'We build the chosen route in detail, from the logo to the last button.' },
  { title: 'Launch', text: 'We ship it with you, then stay close for the first months to keep it sharp.' },
];

const AWARDS = [
  { name: 'Awwwards, Site of the Day', project: 'Northlight', year: '2025' },
  { name: 'D&AD, Wood Pencil', project: 'Pilot Coffee', year: '2025' },
  { name: 'Brand New, Best of the Year', project: 'Moss & Co', year: '2024' },
  { name: 'Type Directors Club', project: 'Fable Books', year: '2024' },
];

const BUDGETS = ['Under $25k', '$25k to $75k', '$75k to $150k', '$150k+'];

const SOCIAL = ['Instagram', 'Behance', 'LinkedIn', 'Vimeo'];

function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      items.forEach((i) => i.setAttribute('data-shown', ''));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-shown', '');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root]);
}

export default function AgencyTemplate({
  brand = 'Studio Atlas',
  theme = 'light', // 'dark' | 'light'
  accent = '#DC6B46',
  scrollContainer,
  className = '',
}: AgencyTemplateProps) {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const magnet = useRef<HTMLAnchorElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [hover, setHover] = useState(-1);
  const [service, setService] = useState(0);
  const [budget, setBudget] = useState('');
  const [sent, setSent] = useState(false);
  useReveal(root);

  useEffect(() => {
    const target: HTMLElement | Window = scrollContainer?.current ?? window;
    const read = () => setScrolled((target instanceof Window ? target.scrollY : target.scrollTop) > 24);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [scrollContainer]);

  useEffect(() => {
    if (!menu) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [menu]);

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    const el = list.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ag-x', `${e.clientX - r.left}px`);
    el.style.setProperty('--ag-y', `${e.clientY - r.top}px`);
  };

  const pull = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = magnet.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ag-mx', `${(e.clientX - r.left - r.width / 2) * 0.3}px`);
    el.style.setProperty('--ag-my', `${(e.clientY - r.top - r.height / 2) * 0.3}px`);
  };
  const release = () => {
    magnet.current?.style.setProperty('--ag-mx', '0px');
    magnet.current?.style.setProperty('--ag-my', '0px');
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const go = () => setMenu(false);
  const year = new Date().getFullYear();
  const s = SERVICES[service];
  const shown = PROJECTS[hover] ?? PROJECTS[0];
  const links = [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Studio', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div
      ref={root}
      data-agency-template=""
      className={`[container-type:inline-size] relative [overflow-x:clip] bg-[var(--ag-bg)] text-[color:var(--ag-fg)] ${className}`}
      data-theme={theme}
      style={{ '--ag-accent': accent } as CSSProperties}
    >
      <style>{STYLES}</style>
      <header
        data-ag-nav=""
        className="sticky top-[0] z-[30] flex items-center gap-[12px] p-[16px_clamp(16px,4cqi,48px)] [mix-blend-mode:normal] [transition:background_0.3s_ease]"
        data-scrolled={scrolled || undefined}
        data-open={menu || undefined}
      >
        <a
          data-ag-brand=""
          className="inline-flex items-start gap-[4px] mr-[auto] text-inherit [font-size:19px] font-extrabold tracking-[-0.04em] no-underline [transition:color_0.4s_ease]"
          href="#top"
          onClick={go}
        >
          {brand}
          <span className="w-[7px] h-[7px] mt-[3px] rounded-full bg-[var(--ag-accent)]" aria-hidden="true" />
        </a>
        <a
          data-ag-talk=""
          className="hidden p-[10px_18px] [border:1px_solid_var(--ag-line)] rounded-full text-inherit [font-size:14px] no-underline [transition:background_0.3s_ease,color_0.3s_ease]"
          href="#contact"
        >
          Start a project
        </a>
        <button
          data-ag-menu-btn=""
          className="inline-flex items-center gap-[12px] h-[44px] p-[0_8px_0_18px] border-0 rounded-full bg-[var(--ag-fg)] text-[color:var(--ag-bg)] cursor-pointer [transition:background_0.4s_ease,color_0.4s_ease]"
          type="button"
          aria-expanded={menu}
          onClick={() => setMenu((m) => !m)}
        >
          <span>{menu ? 'Close' : 'Menu'}</span>
          <span data-ag-menu-icon="" className="relative grid place-items-center w-[30px] h-[30px] rounded-full bg-[var(--ag-accent)]" aria-hidden="true" />
        </button>
        <div
          data-ag-overlay=""
          className="absolute top-[0] left-[0] right-[0] z-[-1] flex flex-col justify-between h-[100svh] [max-height:900px] p-[100px_clamp(16px,4cqi,48px)_32px] bg-[var(--ag-accent)] text-[color:var(--ag-ink)] [clip-path:circle(0_at_calc(100%_-_48px)_38px)] [visibility:hidden] [transition:clip-path_0.7s_cubic-bezier(0.7,0,0.2,1),visibility_0.7s] [box-sizing:border-box]"
          aria-hidden={!menu}
        >
          <nav className="flex flex-col" aria-label="Main">
            {links.map((l, i) => (
              <a
                key={l.href}
                data-ag-overlay-link=""
                className="flex items-start gap-[12px] overflow-hidden text-inherit [font-size:clamp(3rem,13cqi,8rem)] font-extrabold leading-none tracking-[-0.06em] no-underline opacity-[0] [transform:translateY(40%)] [transition:opacity_0.5s_ease,transform_0.6s_cubic-bezier(0.16,1,0.3,1),letter-spacing_0.4s_ease]"
                href={l.href}
                onClick={go}
                tabIndex={menu ? 0 : -1}
                style={{ '--ag-i': i } as CSSProperties}
              >
                <span className="mt-[0.6em] [font-size:13px] font-medium tracking-[0]">0{i + 1}</span>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-wrap justify-between gap-[8px] [font-size:14px] font-medium">
            <span>hello@studioatlas.co</span>
            <span>Lisbon · New York</span>
          </div>
        </div>
      </header>

      <section
        id="top"
        className="flex flex-col justify-end gap-[clamp(28px,5cqi,56px)] min-h-[min(88svh,900px)] p-[40px_clamp(16px,4cqi,48px)_clamp(28px,4cqi,48px)] [box-sizing:border-box]"
      >
        <h1 className="flex flex-col m-0 [font-size:clamp(3rem,13.5cqi,11rem)] font-extrabold leading-[0.9] tracking-[-0.065em]">
          <span className="block overflow-hidden pb-[0.08em]">
            <span
              className="block [animation:ag-line_1.1s_calc(0.1s_+_var(--ag-i)_*_120ms)_cubic-bezier(0.16,1,0.3,1)_both]"
              style={{ '--ag-i': 0 } as CSSProperties}
            >
              We make
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span
              className="block [animation:ag-line_1.1s_calc(0.1s_+_var(--ag-i)_*_120ms)_cubic-bezier(0.16,1,0.3,1)_both]"
              style={{ '--ag-i': 1 } as CSSProperties}
            >
              brands people
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span
              className="block [animation:ag-line_1.1s_calc(0.1s_+_var(--ag-i)_*_120ms)_cubic-bezier(0.16,1,0.3,1)_both]"
              style={{ '--ag-i': 2 } as CSSProperties}
            >
              <em className="text-[color:var(--ag-accent)] [font-family:var(--ag-serif)] font-normal tracking-[-0.04em]">remember.</em>
            </span>
          </span>
        </h1>
        <div className="flex items-end justify-between gap-[20px] [animation:ag-fade_1s_0.6s_ease_both]">
          <p className="max-w-[26em] m-0 text-[color:var(--ag-muted)] [font-size:clamp(1rem,2cqi,1.2rem)] leading-[1.55]">
            {brand} is an independent studio of twelve. We help bold companies find their voice and show it everywhere.
          </p>
          <a
            className="grid [flex-shrink:0] place-items-center w-[64px] h-[64px] [border:1px_solid_var(--ag-line)] rounded-full text-inherit [font-size:22px] no-underline [animation:ag-bob_2.4s_ease-in-out_infinite]"
            href="#work"
            aria-label="See our work"
          >
            ↓
          </a>
        </div>
      </section>

      <div className="overflow-hidden p-[18px_0] [border-top:1px_solid_var(--ag-line)] [border-bottom:1px_solid_var(--ag-line)]" aria-label="What we do">
        <div className="flex w-[max-content] [animation:ag-marquee_30s_linear_infinite]">
          {[...SERVICES_LINE, ...SERVICES_LINE].map((t, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-[28px] pr-[28px] [font-family:var(--ag-serif)] [font-size:clamp(1.6rem,4cqi,2.6rem)] italic whitespace-nowrap"
              aria-hidden={i >= SERVICES_LINE.length || undefined}
            >
              {t}
              <span className="text-[color:var(--ag-accent)] [font-size:0.6em] [font-style:normal]" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      <section id="work" className="max-w-[1320px] mx-auto p-[clamp(64px,10cqi,140px)_clamp(16px,4cqi,48px)]">
        <div className="flex flex-col gap-[10px] mb-[clamp(28px,5cqi,56px)]" data-reveal="">
          <span data-ag-eyebrow="" className="inline-flex items-center gap-[10px] text-[color:var(--ag-muted)] [font-size:13px]">
            Selected work
          </span>
          <h2 className="m-0 [font-size:clamp(2.2rem,7cqi,5rem)] font-extrabold leading-[0.95] tracking-[-0.055em]">Recent projects</h2>
        </div>
        <div
          ref={list}
          data-ag-work=""
          className="relative [border-top:1px_solid_var(--ag-line)]"
          onPointerMove={follow}
          onPointerLeave={() => setHover(-1)}
          data-active={hover >= 0 || undefined}
        >
          <div
            data-ag-preview=""
            className="absolute top-[0] left-[0] z-[2] hidden items-end w-[300px] aspect-[4/3] p-[14px] rounded-[14px] [box-sizing:border-box] pointer-events-none opacity-[0] [transform:translate(calc(var(--ag-x)_-_50%),calc(var(--ag-y)_-_50%))_scale(0.6)_rotate(-6deg)] [transition:opacity_0.3s_ease,transform_0.45s_cubic-bezier(0.16,1,0.3,1)]"
            data-tone={shown.tone}
            aria-hidden="true"
          >
            <span className="p-[6px_10px] rounded-full [background:rgba(0,0,0,0.5)] text-[#ffffff] [font-size:13px] font-semibold">{shown.name}</span>
          </div>
          {PROJECTS.map((p, i) => (
            <a
              key={p.name}
              data-ag-row=""
              className="relative grid grid-cols-[64px_1fr_auto] grid-rows-[auto_auto] items-center gap-[4px_16px] p-[18px_0] [border-bottom:1px_solid_var(--ag-line)] text-inherit no-underline [transition:opacity_0.35s_ease]"
              href="#contact"
              onPointerEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              data-dim={hover >= 0 && hover !== i ? '' : undefined}
              data-reveal=""
            >
              <span data-ag-thumb="" className="[grid-row:span_2] w-[64px] h-[64px] rounded-[10px]" data-tone={p.tone} aria-hidden="true" />
              <span
                data-ag-row-name=""
                className="[font-size:clamp(1.4rem,5cqi,3.6rem)] font-extrabold tracking-[-0.05em] [transition:transform_0.45s_cubic-bezier(0.16,1,0.3,1)]"
              >
                {p.name}
              </span>
              <span data-ag-row-kind="" className="[grid-column:2] text-[color:var(--ag-muted)] [font-size:14px]">
                {p.kind}
              </span>
              <span data-ag-row-year="" className="[grid-column:3] [grid-row:1/span_2] text-[color:var(--ag-muted)] [font-size:14px] tabular-nums">
                {p.year}
              </span>
            </a>
          ))}
        </div>
      </section>

      <section id="services" data-ag-services="" className="p-[clamp(64px,10cqi,140px)_clamp(16px,4cqi,48px)] bg-[var(--ag-fg)] text-[color:var(--ag-bg)]">
        <div className="max-w-[1320px] mx-auto">
          <div className="flex flex-col gap-[10px] mb-[clamp(28px,5cqi,56px)]" data-reveal="">
            <span data-ag-eyebrow="" className="inline-flex items-center gap-[10px] text-[color:var(--ag-muted)] [font-size:13px]">
              What we do
            </span>
            <h2 className="m-0 [font-size:clamp(2.2rem,7cqi,5rem)] font-extrabold leading-[0.95] tracking-[-0.055em]">Four ways we help</h2>
          </div>
          <div data-ag-picker="" className="grid gap-[28px]" data-reveal="">
            <div className="flex flex-col" role="tablist" aria-label="Services">
              {SERVICES.map((sv, i) => (
                <button
                  key={sv.name}
                  data-ag-picker-btn=""
                  className="flex items-start gap-[14px] p-[10px_0] bg-transparent [color:color-mix(in_srgb,var(--ag-bg)_32%,transparent)] tracking-[-0.055em] leading-none text-left cursor-pointer [transition:color_0.3s_ease]"
                  type="button"
                  role="tab"
                  aria-selected={service === i}
                  data-on={service === i || undefined}
                  onClick={() => setService(i)}
                  onPointerEnter={() => setService(i)}
                >
                  <span data-ag-picker-num="" className="mt-[0.4em] [font-size:13px] font-medium tracking-[0]">
                    0{i + 1}
                  </span>
                  {sv.name}
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-[22px] [animation:ag-fade_0.5s_ease_both]" role="tabpanel" key={service}>
              <p className="max-w-[24em] m-0 [font-family:var(--ag-serif)] [font-size:clamp(1.4rem,3cqi,2rem)] leading-[1.25]">{s.text}</p>
              <ul className="flex flex-wrap gap-[8px] m-0 p-0 list-none">
                {s.items.map((it, i) => (
                  <li
                    key={it}
                    className="p-[10px_16px] rounded-full bg-[var(--ag-bg)] text-[color:var(--ag-fg)] [font-size:14px] [animation:ag-pop_0.45s_calc(var(--ag-i)_*_60ms)_cubic-bezier(0.16,1,0.3,1)_both]"
                    style={{ '--ag-i': i } as CSSProperties}
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="max-w-[1320px] mx-auto p-[clamp(64px,10cqi,140px)_clamp(16px,4cqi,48px)]">
        <div className="flex flex-col gap-[10px] mb-[clamp(28px,5cqi,56px)]" data-reveal="">
          <span data-ag-eyebrow="" className="inline-flex items-center gap-[10px] text-[color:var(--ag-muted)] [font-size:13px]">
            How we work
          </span>
          <h2 className="m-0 [font-size:clamp(2.2rem,7cqi,5rem)] font-extrabold leading-[0.95] tracking-[-0.055em]">Four steps, no surprises</h2>
        </div>
        <ol data-ag-process="" className="grid gap-[16px] m-0 p-0 list-none">
          {PROCESS.map((p, i) => (
            <li
              key={p.title}
              data-ag-step=""
              className="flex flex-col gap-[12px] min-h-[240px] p-[26px] rounded-[26px] bg-[var(--ag-panel)] [box-sizing:border-box]"
              style={{ '--ag-i': i } as CSSProperties}
              data-reveal=""
            >
              <span className="grid place-items-center w-[48px] h-[48px] [border:1.5px_solid_currentColor] rounded-full [font-family:var(--ag-serif)] [font-size:22px] italic">
                {i + 1}
              </span>
              <h3 className="m-[auto_0_0] [font-size:30px] font-extrabold tracking-[-0.05em]">{p.title}</h3>
              <p className="m-0 [font-size:15px] leading-[1.55] opacity-[0.75]">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="relative max-w-[1100px] mx-auto p-[clamp(40px,8cqi,100px)_clamp(16px,4cqi,48px)] text-center" data-reveal="">
        <span
          className="block h-[0.5em] text-[color:var(--ag-accent)] [font-family:var(--ag-serif)] [font-size:clamp(6rem,18cqi,12rem)] leading-none"
          aria-hidden="true"
        >
          “
        </span>
        <blockquote className="m-0 [font-family:var(--ag-serif)] [font-size:clamp(1.6rem,5cqi,3.2rem)] leading-[1.18] tracking-[-0.02em] [text-wrap:balance]">
          They did not just give us a logo. They gave us a way to talk about ourselves that the whole team believes in.
        </blockquote>
        <p className="m-[28px_0_0] text-[color:var(--ag-muted)] [font-size:14px]">Lena Ortiz, founder of Moss & Co</p>
      </section>

      <section className="max-w-[1320px] mx-auto p-[clamp(64px,10cqi,140px)_clamp(16px,4cqi,48px)]">
        <div className="flex flex-col gap-[10px] mb-[clamp(28px,5cqi,56px)]" data-reveal="">
          <span data-ag-eyebrow="" className="inline-flex items-center gap-[10px] text-[color:var(--ag-muted)] [font-size:13px]">
            Recognition
          </span>
          <h2 className="m-0 [font-size:clamp(2.2rem,7cqi,5rem)] font-extrabold leading-[0.95] tracking-[-0.055em]">Awards</h2>
        </div>
        <ul className="m-0 p-0 list-none [border-top:1px_solid_var(--ag-line)]" data-reveal="">
          {AWARDS.map((a) => (
            <li
              key={a.name}
              data-ag-award=""
              className="grid grid-cols-[1fr_auto] gap-[4px_16px] p-[18px_0] [border-bottom:1px_solid_var(--ag-line)] [background:linear-gradient(var(--ag-accent),var(--ag-accent))_0_100%/0_100%_no-repeat] [transition:background-size_0.5s_cubic-bezier(0.16,1,0.3,1),color_0.3s_ease,padding_0.4s_ease]"
            >
              <span className="[font-size:18px] font-bold">{a.name}</span>
              <span data-ag-award-project="" className="[grid-column:1] [font-size:14px] opacity-[0.65]">
                {a.project}
              </span>
              <span data-ag-award-year="" className="[grid-column:2] [grid-row:1/span_2] [align-self:center] [font-size:14px] tabular-nums">
                {a.year}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" className="p-[clamp(64px,10cqi,140px)_clamp(16px,4cqi,48px)] [border-top:1px_solid_var(--ag-line)]">
        <div data-ag-contact-inner="" className="grid gap-[40px] max-w-[1320px] mx-auto">
          <div className="flex flex-col items-start gap-[32px]" data-reveal="">
            <h2 className="m-0 [font-size:clamp(2.8rem,10cqi,7rem)] font-extrabold leading-[0.92] tracking-[-0.06em]">
              Got an idea?
              <br />
              <em className="text-[color:var(--ag-accent)] [font-family:var(--ag-serif)] font-normal tracking-[-0.04em]">Let us talk.</em>
            </h2>
            <a
              ref={magnet}
              data-ag-magnet=""
              className="grid place-items-center w-[150px] h-[150px] rounded-full bg-[var(--ag-accent)] text-[color:var(--ag-ink)] [font-size:16px] font-bold no-underline [transform:translate(var(--ag-mx),var(--ag-my))] [transition:transform_0.35s_cubic-bezier(0.16,1,0.3,1)]"
              href="#contact-form"
              onPointerMove={pull}
              onPointerLeave={release}
            >
              <span className="[transform:translate(calc(var(--ag-mx)_*_0.4),calc(var(--ag-my)_*_0.4))] [transition:transform_0.35s_cubic-bezier(0.16,1,0.3,1)]">
                Say hello
              </span>
            </a>
          </div>
          {sent ? (
            <div
              className="flex flex-col gap-[8px] [align-self:center] text-[color:var(--ag-muted)] [font-size:16px] [animation:ag-fade_0.5s_ease_both]"
              role="status"
            >
              <strong className="text-[color:var(--ag-fg)] [font-family:var(--ag-serif)] [font-size:40px] font-normal">Thank you.</strong>
              <span>We will write back within two working days.</span>
            </div>
          ) : (
            <form id="contact-form" className="flex flex-col gap-[4px]" onSubmit={send} data-reveal="">
              <input
                data-ag-input=""
                className="w-full p-[18px_0] bg-transparent text-inherit resize-y [box-sizing:border-box] [transition:border-color_0.3s_ease]"
                required
                placeholder="Your name"
                aria-label="Your name"
              />
              <input
                data-ag-input=""
                className="w-full p-[18px_0] bg-transparent text-inherit resize-y [box-sizing:border-box] [transition:border-color_0.3s_ease]"
                type="email"
                required
                placeholder="Email"
                aria-label="Email"
              />
              <textarea
                data-ag-input=""
                className="w-full p-[18px_0] bg-transparent text-inherit resize-y [box-sizing:border-box] [transition:border-color_0.3s_ease]"
                rows={3}
                placeholder="Tell us about the project"
                aria-label="About the project"
              />
              <fieldset className="flex flex-wrap gap-[8px] m-[18px_0_8px] p-0 border-0">
                <legend className="w-full mb-[10px] p-0 text-[color:var(--ag-muted)] [font-size:14px]">Budget</legend>
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    data-ag-budget=""
                    className="p-[10px_16px] [border:1px_solid_var(--ag-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background_0.25s_ease,color_0.25s_ease,border-color_0.25s_ease]"
                    type="button"
                    data-on={budget === b || undefined}
                    aria-pressed={budget === b}
                    onClick={() => setBudget(b)}
                  >
                    {b}
                  </button>
                ))}
              </fieldset>
              <button
                data-ag-submit=""
                className="inline-flex self-start items-center gap-[10px] mt-[16px] p-[16px_26px] border-0 rounded-full bg-[var(--ag-fg)] text-[color:var(--ag-bg)] cursor-pointer [transition:gap_0.3s_ease]"
                type="submit"
              >
                Send message <span aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="p-[48px_clamp(16px,4cqi,48px)_24px] overflow-hidden bg-[var(--ag-accent)] text-[color:var(--ag-ink)]">
        <div data-ag-footer-top="" className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[28px] [font-size:15px]">
          <div className="flex flex-col gap-[6px]">
            <span className="[font-size:12px] font-bold tracking-[0.1em] uppercase opacity-[0.6]">Lisbon</span>
            <span>Rua das Flores 28</span>
          </div>
          <div className="flex flex-col gap-[6px]">
            <span className="[font-size:12px] font-bold tracking-[0.1em] uppercase opacity-[0.6]">New York</span>
            <span>41 Bond Street</span>
          </div>
          <div className="flex flex-col gap-[6px]">
            <span className="[font-size:12px] font-bold tracking-[0.1em] uppercase opacity-[0.6]">Follow</span>
            {SOCIAL.map((x) => (
              <a key={x} data-ag-footer-link="" className="text-inherit no-underline" href="#top">
                {x}
              </a>
            ))}
          </div>
        </div>
        <span className="block m-[40px_0_16px] [font-size:13cqi] font-extrabold leading-[0.8] tracking-[-0.07em] whitespace-nowrap" aria-hidden="true">
          {brand}
        </span>
        <div className="flex justify-between gap-[12px] pt-[16px] [border-top:1px_solid_rgba(0,0,0,0.2)] [font-size:13px]">
          <span>
            © {year} {brand}
          </span>
          <a data-ag-footer-link="" className="text-inherit no-underline" href="#top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
