var e=`import { useEffect, useRef, useState } from 'react';

const STYLES = \`[data-build-template]{--bt-bg:var(--cg-bg, #121212);--bt-band:#1a1a19;--bt-fg:var(--cg-fg, #f1eee8);--bt-muted:var(--cg-muted, rgba(241,238,232,0.62));--bt-line:var(--cg-border, rgba(241,238,232,0.14));--bt-card:var(--cg-card, #1d1d1b);--bt-ink:#121212;--bt-mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif}
[data-build-template][data-theme='light']{--bt-bg:var(--cg-bg, #f3f1ec);--bt-band:#e9e6df;--bt-fg:var(--cg-fg, #151513);--bt-muted:var(--cg-muted, rgba(21,21,19,0.64));--bt-line:var(--cg-border, rgba(21,21,19,0.16));--bt-card:var(--cg-card, #ffffff)}
[data-build-template] [data-reveal]{opacity:0;transform:translateY(26px);transition:opacity 0.7s ease,transform 0.7s cubic-bezier(0.25,0.8,0.25,1)}
[data-build-template] [data-reveal][data-shown]{opacity:1;transform:none}
[data-bt-licence-text]:last-child{display:none}
[data-bt-stripe]{background:var(--cg-decoration, repeating-linear-gradient(-45deg,var(--bt-accent) 0 14px,var(--bt-ink) 14px 28px));background-size:40px 8px}
[data-bt-beam]:last-child{width:60%}
[data-bt-nav][data-open] [data-bt-links]{clip-path:inset(0 0 0 0)}
[data-bt-link]:hover{background:var(--bt-accent);color:var(--bt-ink)}
[data-bt-burger]{border:0;border-left:1px solid var(--bt-line)}
[data-bt-cross]::before,[data-bt-cross]::after{content:'';position:absolute;background:var(--bt-accent)}
[data-bt-cross]::before{top:50%;left:-30px;right:-30px;height:1px}
[data-bt-cross]::after{left:50%;top:-30px;bottom:-30px;width:1px}
[data-bt-btn]{font:inherit;font-size:14px;font-weight:800}
[data-bt-btn]:hover{transform:translate(2px,2px);box-shadow:3px 3px 0 var(--bt-fg)}
[data-bt-line-btn]{font:inherit;font-size:14px;font-weight:700}
[data-bt-service]::before{content:'';position:absolute;inset:0;z-index:-1;background:var(--bt-accent);transform:scaleY(0);transform-origin:bottom;transition:transform 0.45s cubic-bezier(0.7,0,0.2,1)}
[data-bt-service]:hover::before{transform:scaleY(1)}
[data-bt-service]:hover{color:var(--bt-ink)}
[data-bt-service]:hover [data-bt-service-arrow]{transform:translate(4px,-4px)}
[data-bt-projects] > *{max-width:1280px;margin-left:auto;margin-right:auto}
[data-bt-projects-head] [data-bt-head]{margin-bottom:0}
[data-bt-filter][data-on]{border-color:var(--bt-accent);background:var(--bt-accent);color:var(--bt-ink)}
[data-bt-photo]::before{content:'';position:absolute;left:14%;right:22%;bottom:30%;height:46%;background:var(--cg-decoration, repeating-linear-gradient(90deg,transparent 0 18%,rgba(255,255,255,0.55) 18% 30%)) 0 30% / 100% 34% no-repeat,#3a3833;clip-path:polygon(0 26%,50% 0,100% 26%,100% 100%,0 100%)}
[data-bt-photo]::after{content:'';position:absolute;inset:0;background:var(--cg-decoration, linear-gradient(to top,rgba(0,0,0,0.35),transparent 60%))}
[data-bt-photo][data-tone='1']{background:var(--cg-decoration, linear-gradient(to top,#24231f 0 22%,transparent 22%)),var(--cg-decoration, linear-gradient(180deg,#a4b4c0,#efe3c9))}
[data-bt-photo][data-tone='1']::before{left:18%;right:18%;height:64%;bottom:22%;clip-path:none;background:var(--cg-decoration, repeating-linear-gradient(0deg,transparent 0 14px,rgba(255,236,190,0.75) 14px 22px)),#4a3f36}
[data-bt-photo][data-tone='2']{background:var(--cg-decoration, linear-gradient(135deg,#e8dfcf,#c9b99c))}
[data-bt-photo][data-tone='2']::before{left:8%;right:8%;bottom:12%;height:30%;clip-path:none;background:var(--cg-decoration, linear-gradient(var(--bt-accent),var(--bt-accent))) 0 0 / 100% 12% no-repeat,var(--cg-decoration, repeating-linear-gradient(90deg,#6f5e4a 0 24%,#5a4b3a 24% 25%))}
[data-bt-photo][data-tone='3']{background:var(--cg-decoration, linear-gradient(to top,#1e1d1b 0 18%,transparent 18%)),var(--cg-decoration, linear-gradient(180deg,#6f8aa0,#c6d3dc))}
[data-bt-photo][data-tone='3']::before{left:10%;right:30%;bottom:18%;height:52%;clip-path:none;background:var(--cg-decoration, repeating-linear-gradient(90deg,rgba(210,230,240,0.85) 0 12%,#2c3237 12% 14%))}
[data-bt-photo][data-tone='4']{background:var(--cg-decoration, linear-gradient(to top,#3b4a2f 0 26%,transparent 26%)),var(--cg-decoration, linear-gradient(180deg,#b7c9d6,#f0e6cf))}
[data-bt-photo][data-tone='5']{background:var(--cg-decoration, linear-gradient(160deg,#6b4632,#b4774d))}
[data-bt-photo][data-tone='5']::before{left:0;right:0;bottom:0;height:100%;clip-path:none;background:var(--cg-decoration, repeating-linear-gradient(0deg,transparent 0 18px,rgba(0,0,0,0.18) 18px 20px)),var(--cg-decoration, repeating-linear-gradient(90deg,transparent 0 38px,rgba(0,0,0,0.18) 38px 40px))}
[data-bt-project]:hover [data-bt-photo]{transform:scale(0.98)}
[data-bt-compare-after],[data-bt-compare-before]{position:absolute;inset:0}
[data-bt-compare-after] [data-bt-compare-label]{right:14px;background:var(--bt-accent);color:var(--bt-ink)}
[data-bt-compare-before] [data-bt-compare-label]{left:14px}
[data-bt-compare-handle]::after{content:'⇆';position:absolute;top:50%;left:50%;display:grid;place-items:center;width:44px;height:44px;background:var(--bt-accent);color:var(--bt-ink);font-size:20px;font-weight:800;transform:translate(-50%,-50%)}
[data-bt-timeline]::before,[data-bt-timeline]::after{content:'';position:absolute;top:6px;bottom:6px;left:5px;width:2px;background:var(--bt-line)}
[data-bt-timeline]::after{background:var(--bt-accent);transform:scaleY(0);transform-origin:top;transition:transform 1.6s 0.2s cubic-bezier(0.25,0.8,0.25,1)}
[data-bt-timeline][data-shown]::after{transform:scaleY(1)}
[data-bt-timeline][data-shown] [data-bt-phase]{opacity:1}
[data-bt-progress-step][data-on]{background:var(--bt-accent)}
[data-bt-type]{font:inherit;font-size:15px;font-weight:700}
[data-bt-type][data-on]{border-color:var(--bt-accent);background:var(--bt-accent);color:var(--bt-ink)}
[data-bt-input]{font:inherit;font-size:15px}
[data-bt-input]:focus{border-color:var(--bt-accent);outline:none}
[data-bt-done]{padding:12px 0;padding-left:18px}
[data-bt-footer-link]:hover{color:var(--bt-accent)}
@container (min-width:600px){[data-bt-licence-text]:last-child{display:inline}[data-bt-nav-cta]{display:flex}[data-bt-services]{grid-template-columns:repeat(2,minmax(0,1fr))}[data-bt-project-grid]{grid-template-columns:repeat(2,minmax(0,1fr))}[data-bt-footer-cols]{grid-template-columns:repeat(3,minmax(0,1fr))}[data-bt-footer-bottom]{flex-direction:row;justify-content:space-between}}
@container (min-width:960px){[data-bt-burger]{display:none}[data-bt-links]{position:static;flex-direction:row;border:0;background:transparent;clip-path:none}[data-bt-link]{padding:0 20px;border-top:0;border-left:1px solid var(--bt-line);font-size:13px;letter-spacing:0.04em}[data-bt-stats]{grid-template-columns:repeat(4,minmax(0,1fr))}[data-bt-services]{grid-template-columns:repeat(3,minmax(0,1fr))}[data-bt-projects-head]{flex-direction:row;align-items:flex-end;justify-content:space-between}[data-bt-project-grid]{grid-template-columns:repeat(3,minmax(0,1fr))}[data-bt-timeline]{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:24px;padding:34px 0 0}[data-bt-timeline]::before,[data-bt-timeline]::after{top:5px;bottom:auto;left:0;right:0;width:auto;height:2px}[data-bt-timeline]::after{transform:scaleX(0);transform-origin:left}[data-bt-timeline][data-shown]::after{transform:scaleX(1)}[data-bt-phase-pin]{top:-34px;left:0}[data-bt-quote]{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:start;gap:64px}}
@keyframes bt-stripe{to{background-position:40px 0}}
@keyframes bt-pan{to{background-position:48px 48px,48px 48px,0 0,0 0}}
@keyframes bt-spin{to{transform:rotate(360deg)}}
@keyframes bt-blink{50%{opacity:0.2}}
@keyframes bt-rise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
@keyframes bt-marquee{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){[data-build-template] *,[data-build-template] [data-reveal]{animation:none !important;transition:none !important}[data-build-template] [data-reveal],[data-bt-phase]{opacity:1;transform:none}[data-bt-timeline]::after{transform:none}}\`;

/**
 * ConstructionTemplate — a whole site for a builder, with sections made only
 * for it: a licence bar and a hazard stripe, a block navbar, a hero with a
 * video (or a moving blueprint grid) and a live strip of numbers, numbered
 * service tiles, projects you can filter, a before and after slider, a build
 * timeline that draws itself, safety badges, a three step quote form and a
 * striped footer. Change the words right here to fit your company. Dark or
 * light theme, one accent colour. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const STATS = [
  { value: '420+', label: 'Projects handed over' },
  { value: '28', label: 'Years building' },
  { value: '0', label: 'Lost-time injuries in 2025' },
  { value: '5 yr', label: 'Guarantee on our work' },
];

const SERVICES = [
  { name: 'New homes', text: 'Custom homes from bare land to keys in the door, with one fixed price.' },
  { name: 'Extensions', text: 'Single and double storey additions, planning and permits handled.' },
  { name: 'Commercial fit-out', text: 'Offices, shops and restaurants built around your opening date.' },
  { name: 'Renovations', text: 'Kitchens, bathrooms and whole-house refits, lived-in or empty.' },
  { name: 'Roofing and structure', text: 'New roofs, steel beams and foundation repairs by our own crews.' },
  { name: 'Project management', text: 'We run your architect, trades and inspections on one schedule.' },
];

const PROJECTS = [
  { name: 'Cedar Ridge House', kind: 'Homes', place: 'North Hills', size: '3,400 sq ft', weeks: '38 weeks', tone: 0 },
  { name: 'Foundry Lofts', kind: 'Commercial', place: 'Old Town', size: '18 units', weeks: '64 weeks', tone: 1 },
  { name: 'Lakeview Kitchen', kind: 'Renovation', place: 'Westlake', size: '420 sq ft', weeks: '6 weeks', tone: 2 },
  {
    name: 'Harbor Clinic',
    kind: 'Commercial',
    place: 'Harbor District',
    size: '9,800 sq ft',
    weeks: '22 weeks',
    tone: 3,
  },
  { name: 'Maple Street Addition', kind: 'Homes', place: 'Elm Park', size: '850 sq ft', weeks: '14 weeks', tone: 4 },
  { name: 'Brickworks Café', kind: 'Renovation', place: 'Riverside', size: '1,900 sq ft', weeks: '9 weeks', tone: 5 },
];

const KINDS = ['All', 'Homes', 'Commercial', 'Renovation'];

const TIMELINE = [
  {
    week: 'Week 0',
    title: 'Site visit and quote',
    text: 'We walk the site with you and send a fixed, itemised quote within five days.',
  },
  {
    week: 'Week 2',
    title: 'Drawings and permits',
    text: 'Our architects draw it up and we file every permit for you.',
  },
  {
    week: 'Week 6',
    title: 'Groundwork and frame',
    text: 'Foundations poured, frame up, with a photo update every Friday.',
  },
  {
    week: 'Week 14',
    title: 'Fit-out and finish',
    text: 'Trades in, finishes chosen with you, snag list cleared as we go.',
  },
  {
    week: 'Handover',
    title: 'Keys and guarantee',
    text: 'A final walk-through, a clean site and a five year guarantee in writing.',
  },
];

const BADGES = [
  'Licensed and insured',
  'OSHA 30 certified crews',
  'Green building partner',
  'BBB A+ rated',
  '$5M liability cover',
];

const TYPES = ['New home', 'Extension', 'Renovation', 'Commercial'];

function useReveal(root) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll('[data-reveal]'));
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

export default function ConstructionTemplate({
  brand = 'Northbeam Build',
  theme = 'dark', // 'dark' | 'light'
  decoration = 'default',
  accent = '#E8A13A',
  video = '',
  height = '100svh',
  scrollContainer,
  className = '',
}) {
  const root = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [kind, setKind] = useState('All');
  const [split, setSplit] = useState(50);
  const [step, setStep] = useState(0);
  const [type, setType] = useState(TYPES[0]);
  const [budget, setBudget] = useState(150);
  const [sent, setSent] = useState(false);
  useReveal(root);

  useEffect(() => {
    const target = scrollContainer?.current ?? window;
    const read = () => setScrolled((target instanceof Window ? target.scrollY : target.scrollTop) > 24);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [scrollContainer]);

  const list = PROJECTS.filter((p) => kind === 'All' || p.kind === kind);
  const next = (e) => {
    e.preventDefault();
    if (step < 2) setStep(step + 1);
    else setSent(true);
  };
  const go = () => setMenu(false);
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(frame);
  }, []);
  const links = [
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'How we build', href: '#process' },
    { label: 'Contact', href: '#quote' },
  ];

  return (
    <div
      ref={root}
      data-build-template=""
      className={\`[container-type:inline-size] relative bg-[var(--bt-bg)] text-[color:var(--bt-fg)] \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, revert-layer)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--bt-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <style>{STYLES}</style>
      <div
        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
        className="flex justify-between gap-[16px] p-[8px_clamp(16px,4cqi,48px)] text-[color:var(--bt-muted)] [font-family:var(--bt-mono)] [font-size:11px] tracking-[0.08em] uppercase"
      >
        <span data-bt-licence-text="">Licensed and insured · Lic. CB-204417</span>
        <span data-bt-licence-text="">Mon to Sat, 7 am to 5 pm</span>
      </div>
      <div data-bt-stripe="" className="h-[8px] [animation:bt-stripe_1.6s_linear_infinite]" aria-hidden="true" />

      <header
        data-bt-nav=""
        className="sticky top-[0] z-[20] flex items-stretch [border-bottom:1px_solid_var(--bt-line)] bg-[var(--bt-bg)]"
        data-scrolled={scrolled || undefined}
        data-open={menu || undefined}
      >
        <a
          className="flex flex-1 items-center gap-[12px] p-[14px_clamp(16px,4cqi,48px)] text-inherit no-underline"
          href="#top"
        >
          <span
            className="flex flex-col justify-center gap-[4px] w-[30px] h-[30px] p-[0_4px] bg-[var(--bt-accent)] [box-sizing:border-box]"
            aria-hidden="true"
          >
            <span data-bt-beam="" className="block h-[5px] bg-[var(--bt-ink)]" />
            <span data-bt-beam="" className="block h-[5px] bg-[var(--bt-ink)]" />
          </span>
          <span
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="[font-size:18px] font-extrabold tracking-[-0.02em] uppercase"
          >
            {brand}
          </span>
        </a>
        <nav
          data-bt-links=""
          className="absolute top-[100%] left-[0] right-[0] flex flex-col [border-bottom:1px_solid_var(--bt-line)] bg-[var(--bt-bg)] [clip-path:inset(0_0_100%_0)] [transition:clip-path_0.4s_cubic-bezier(0.7,0,0.2,1)]"
          aria-label="Main"
        >
          {links.map((l, i) => (
            <a
              key={l.href}
              data-bt-link=""
              className="flex items-center gap-[14px] p-[18px_clamp(16px,4cqi,48px)] [border-top:1px_solid_var(--bt-line)] text-inherit [font-size:22px] font-bold no-underline uppercase [transition:background_0.2s_ease,color_0.2s_ease]"
              href={l.href}
              onClick={go}
            >
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="[font-family:var(--bt-mono)] [font-size:11px] font-normal opacity-[0.6]"
              >
                0{i + 1}
              </span>
              {l.label}
            </a>
          ))}
        </nav>
        <a
          data-bt-nav-cta=""
          className="hidden items-center p-[0_28px] bg-[var(--bt-accent)] text-[color:var(--bt-ink)] [font-size:14px] font-extrabold no-underline uppercase tracking-[0.04em]"
          href="#quote"
          onClick={go}
        >
          Get a quote
        </a>
        <button
          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
          data-bt-burger=""
          className="w-[84px] bg-transparent text-inherit [font-family:var(--bt-mono)] [font-size:12px] tracking-[0.1em] uppercase cursor-pointer"
          type="button"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          aria-expanded={menu}
          onClick={() => setMenu((m) => !m)}
        >
          {menu ? 'Close' : 'Menu'}
        </button>
      </header>

      <main>
        <section
          id="top"
          className="relative flex flex-col justify-end overflow-hidden [box-sizing:border-box]"
          style={{ minHeight: height }}
        >
          {video ? (
            <video
              className="absolute inset-0 w-full h-full object-cover"
              src={video}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            />
          ) : (
            <div
              className="absolute inset-0 [background:var(--cg-decoration, linear-gradient(var(--bt-line)_1px,transparent_1px))_0_0/48px_48px,var(--cg-decoration, linear-gradient(90deg,var(--bt-line)_1px,transparent_1px))_0_0/48px_48px,var(--cg-decoration, radial-gradient(70%_60%_at_75%_35%,color-mix(in_srgb,var(--bt-accent)_24%,transparent),transparent_70%)),var(--bt-band)] [animation:bt-pan_30s_linear_infinite]"
              aria-hidden="true"
            >
              <span
                data-bt-cross=""
                className="absolute top-[34%] right-[22%] w-[120px] h-[120px] [border:1px_dashed_var(--bt-accent)] rounded-full [animation:bt-spin_18s_linear_infinite]"
              />
            </div>
          )}
          <div
            className="absolute inset-0 [background:var(--cg-decoration, linear-gradient(to_top,var(--bt-bg)_8%,transparent_70%))]"
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start gap-[22px] p-[clamp(80px,12cqi,160px)_clamp(16px,4cqi,48px)_clamp(28px,4cqi,48px)]">
            <span
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="inline-flex items-center gap-[10px] p-[8px_12px] [border:1px_solid_var(--bt-line)] [background:color-mix(in_srgb,var(--bt-bg)_70%,transparent)] [font-family:var(--bt-mono)] [font-size:11px] tracking-[0.08em] uppercase"
            >
              <span
                className="w-[8px] h-[8px] bg-[var(--bt-accent)] [animation:bt-blink_1.2s_steps(2)_infinite]"
                aria-hidden="true"
              />
              Now on site: 6 projects across the county
            </span>
            <h1
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="m-0 [font-size:clamp(3.2rem,15cqi,9.5rem)] [font-weight:900] leading-[0.86] tracking-[-0.05em] uppercase [animation:bt-rise_0.9s_cubic-bezier(0.2,0.8,0.2,1)_both]"
            >
              We build
              <br />
              what <span className="text-[color:var(--bt-accent)]">lasts.</span>
            </h1>
            <p className="max-w-[30em] m-0 text-[color:var(--bt-muted)] [font-size:clamp(1rem,1.6cqi,1.15rem)] leading-[1.6]">
              Homes, extensions and commercial builds with one fixed price, one site lead and a five year guarantee.
            </p>
            <div className="flex flex-wrap gap-[10px]">
              <a
                data-bt-btn=""
                className="inline-flex items-center justify-center min-h-[52px] p-[0_26px] border-0 bg-[var(--bt-accent)] text-[color:var(--bt-ink)] tracking-[0.04em] no-underline uppercase cursor-pointer [box-shadow:5px_5px_0_var(--bt-fg)] [transition:transform_0.15s_ease,box-shadow_0.15s_ease]"
                href="#quote"
              >
                Get a fixed quote
              </a>
              <a
                data-bt-line-btn=""
                className="inline-flex items-center min-h-[52px] p-[0_24px] [border:1px_solid_var(--bt-fg)] bg-transparent text-inherit tracking-[0.04em] no-underline uppercase cursor-pointer"
                href="#projects"
              >
                See our projects
              </a>
            </div>
          </div>
          <dl
            data-bt-stats=""
            className="relative grid grid-cols-[repeat(2,minmax(0,1fr))] m-0 [border-top:1px_solid_var(--bt-line)]"
          >
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="flex flex-col-reverse gap-[6px] p-[18px_clamp(16px,4cqi,48px)] [border-right:1px_solid_var(--bt-line)] [border-bottom:1px_solid_var(--bt-line)] [animation:bt-rise_0.7s_calc(0.3s_+_var(--bt-i)_*_90ms)_cubic-bezier(0.2,0.8,0.2,1)_both]"
                style={{ '--bt-i': i }}
              >
                <dt
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  className="text-[color:var(--bt-muted)] [font-family:var(--bt-mono)] [font-size:11px] tracking-[0.06em] uppercase"
                >
                  {s.label}
                </dt>
                <dd className="m-0 [font-size:clamp(1.8rem,5cqi,2.8rem)] [font-weight:900] tracking-[-0.04em]">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="services" className="max-w-[1280px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(16px,4cqi,48px)]">
          <div data-bt-head="" className="flex flex-col gap-[14px] mb-[clamp(28px,4cqi,48px)]" data-reveal="">
            <span
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="text-[color:var(--bt-accent)] [font-family:var(--bt-mono)] [font-size:12px] tracking-[0.1em] uppercase"
            >
              01 / Services
            </span>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="m-0 [font-size:clamp(2rem,8cqi,4.6rem)] [font-weight:900] leading-[0.92] tracking-[-0.045em] uppercase [text-wrap:balance]"
            >
              One crew. Every trade.
            </h2>
          </div>
          <div
            data-bt-services=""
            className="grid [border-top:1px_solid_var(--bt-line)] [border-left:1px_solid_var(--bt-line)]"
          >
            {SERVICES.map((s, i) => (
              <a
                key={s.name}
                data-bt-service=""
                className="relative flex flex-col gap-[12px] min-h-[220px] p-[26px] [border-right:1px_solid_var(--bt-line)] [border-bottom:1px_solid_var(--bt-line)] text-inherit no-underline overflow-hidden [isolation:isolate]"
                href="#quote"
                data-reveal=""
              >
                <span
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  className="[font-family:var(--bt-mono)] [font-size:13px] opacity-[0.7]"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3
                  style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                  className="m-[auto_0_0] [font-size:24px] font-extrabold tracking-[-0.02em] uppercase"
                >
                  {s.name}
                </h3>
                <p className="m-0 [font-size:15px] leading-[1.55] opacity-[0.75]">{s.text}</p>
                <span
                  data-bt-service-arrow=""
                  className="absolute top-[22px] right-[24px] [font-size:22px] [transition:transform_0.35s_ease]"
                  aria-hidden="true"
                >
                  ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        <section
          id="projects"
          data-bt-projects=""
          className="p-[clamp(64px,9cqi,120px)_clamp(16px,4cqi,48px)] bg-[var(--bt-band)]"
        >
          <div data-bt-projects-head="" className="flex flex-col gap-[20px] mb-[28px]" data-reveal="">
            <div data-bt-head="" className="flex flex-col gap-[14px] mb-[clamp(28px,4cqi,48px)]">
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="text-[color:var(--bt-accent)] [font-family:var(--bt-mono)] [font-size:12px] tracking-[0.1em] uppercase"
              >
                02 / Projects
              </span>
              <h2
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                className="m-0 [font-size:clamp(2rem,8cqi,4.6rem)] [font-weight:900] leading-[0.92] tracking-[-0.045em] uppercase [text-wrap:balance]"
              >
                Built, signed off, lived in.
              </h2>
            </div>
            <div className="flex flex-wrap gap-[6px]" role="tablist" aria-label="Project type">
              {KINDS.map((k) => (
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  key={k}
                  data-bt-filter=""
                  className="p-[10px_16px] [border:1px_solid_var(--bt-line)] bg-transparent text-[color:var(--bt-muted)] [font-family:var(--bt-mono)] [font-size:12px] tracking-[0.06em] uppercase cursor-pointer [transition:background_0.2s_ease,color_0.2s_ease]"
                  type="button"
                  role="tab"
                  aria-selected={kind === k}
                  data-on={kind === k || undefined}
                  onClick={() => setKind(k)}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
          <div data-bt-project-grid="" className="grid gap-[18px]" key={kind}>
            {list.map((p, i) => (
              <article
                key={p.name}
                data-bt-project=""
                className="flex flex-col gap-[14px] [animation:bt-rise_0.6s_calc(var(--bt-i)_*_70ms)_cubic-bezier(0.2,0.8,0.2,1)_both]"
                style={{ '--bt-i': i }}
              >
                <div
                  data-bt-photo=""
                  className="relative aspect-[4/3] overflow-hidden [background:var(--cg-decoration, linear-gradient(to_top,#2b2a27_0_30%,transparent_30%)),var(--cg-decoration, linear-gradient(180deg,#8fa3b3,#d9c8a8))] [transition:transform_0.6s_cubic-bezier(0.2,0.8,0.2,1)]"
                  data-tone={p.tone}
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-[4px]">
                  <span
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    className="text-[color:var(--bt-accent)] [font-family:var(--bt-mono)] [font-size:11px] tracking-[0.1em] uppercase"
                  >
                    {p.kind}
                  </span>
                  <h3
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    className="m-0 [font-size:21px] font-extrabold tracking-[-0.02em]"
                  >
                    {p.name}
                  </h3>
                  <span className="text-[color:var(--bt-muted)] [font-size:14px]">
                    {p.place} · {p.size} · {p.weeks}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div
            className="relative aspect-[16/10] mt-[clamp(40px,6cqi,72px)] overflow-hidden [border:1px_solid_var(--bt-line)]"
            data-reveal=""
            style={{ '--bt-split': \`\${split}%\` }}
          >
            <div
              data-bt-compare-after=""
              className="[background:var(--cg-decoration, linear-gradient(var(--bt-accent),var(--bt-accent)))_8%_62%/84%_4%_no-repeat,var(--cg-decoration, repeating-linear-gradient(90deg,#7a6248_0_16%,#66523c_16%_16.4%))_8%_100%/84%_34%_no-repeat,var(--cg-decoration, radial-gradient(40%_30%_at_70%_20%,rgba(255,238,200,0.9),transparent_70%)),var(--cg-decoration, linear-gradient(180deg,#efe6d6,#d8c9b0))]"
              aria-hidden="true"
            >
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-bt-compare-label=""
                className="absolute top-[14px] p-[6px_10px] bg-[var(--bt-ink)] text-[#f1eee8] [font-family:var(--bt-mono)] [font-size:11px] tracking-[0.1em] uppercase"
              >
                After
              </span>
            </div>
            <div
              data-bt-compare-before=""
              className="[background:var(--cg-decoration, linear-gradient(#6d6a63,#6d6a63))_8%_62%/84%_4%_no-repeat,var(--cg-decoration, repeating-linear-gradient(90deg,#5c5a54_0_16%,#4a4843_16%_16.6%))_8%_100%/84%_34%_no-repeat,var(--cg-decoration, repeating-linear-gradient(45deg,rgba(0,0,0,0.05)_0_6px,transparent_6px_12px)),var(--cg-decoration, linear-gradient(180deg,#a19d94,#7d7a73))] [clip-path:inset(0_calc(100%_-_var(--bt-split))_0_0)]"
              aria-hidden="true"
            >
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                data-bt-compare-label=""
                className="absolute top-[14px] p-[6px_10px] bg-[var(--bt-ink)] text-[#f1eee8] [font-family:var(--bt-mono)] [font-size:11px] tracking-[0.1em] uppercase"
              >
                Before
              </span>
            </div>
            <span
              data-bt-compare-handle=""
              className="absolute top-[0] bottom-[0] left-[var(--bt-split)] w-[3px] bg-[var(--bt-accent)] [transform:translateX(-50%)] pointer-events-none"
              aria-hidden="true"
            />
            <input
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="absolute inset-0 w-full h-full m-0 opacity-[0] [cursor:ew-resize]"
              type="range"
              min={0}
              max={100}
              value={split}
              aria-label="Drag to compare before and after"
              onChange={(e) => setSplit(Number(e.target.value))}
            />
            <span className="absolute left-[14px] bottom-[14px] p-[6px_10px] [background:rgba(0,0,0,0.55)] text-[#ffffff] [font-size:13px] pointer-events-none">
              Lakeview Kitchen, Westlake. Drag to compare.
            </span>
          </div>
        </section>

        <section id="process" className="max-w-[1280px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(16px,4cqi,48px)]">
          <div data-bt-head="" className="flex flex-col gap-[14px] mb-[clamp(28px,4cqi,48px)]" data-reveal="">
            <span
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="text-[color:var(--bt-accent)] [font-family:var(--bt-mono)] [font-size:12px] tracking-[0.1em] uppercase"
            >
              03 / How we build
            </span>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="m-0 [font-size:clamp(2rem,8cqi,4.6rem)] [font-weight:900] leading-[0.92] tracking-[-0.045em] uppercase [text-wrap:balance]"
            >
              A schedule you can hold us to.
            </h2>
          </div>
          <ol
            data-bt-timeline=""
            className="relative flex flex-col gap-[30px] m-0 p-[0_0_0_28px] list-none"
            data-reveal=""
          >
            {TIMELINE.map((t, i) => (
              <li
                key={t.title}
                data-bt-phase=""
                className="relative grid gap-[6px] opacity-[0.25] [transition:opacity_0.5s_calc(0.2s_+_var(--bt-i)_*_300ms)_ease]"
                style={{ '--bt-i': i }}
              >
                <span
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  className="text-[color:var(--bt-accent)] [font-family:var(--bt-mono)] [font-size:12px] tracking-[0.08em] uppercase"
                >
                  {t.week}
                </span>
                <span
                  data-bt-phase-pin=""
                  className="absolute top-[4px] left-[-28px] w-[12px] h-[12px] bg-[var(--bt-accent)]"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-[6px]">
                  <h3
                    style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                    className="m-0 [font-size:22px] font-extrabold tracking-[-0.02em] uppercase"
                  >
                    {t.title}
                  </h3>
                  <p className="max-w-[36em] m-0 text-[color:var(--bt-muted)] [font-size:15px] leading-[1.6]">
                    {t.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          className="overflow-hidden p-[22px_0] bg-[var(--bt-accent)] text-[color:var(--bt-ink)]"
          aria-label="Safety and accreditations"
        >
          <div className="flex gap-[48px] w-[max-content] [animation:bt-marquee_26s_linear_infinite]">
            {[...BADGES, ...BADGES].map((b, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-[14px] [font-size:20px] [font-weight:900] tracking-[-0.01em] uppercase whitespace-nowrap"
                aria-hidden={i >= BADGES.length || undefined}
              >
                <span className="[font-size:12px]" aria-hidden="true">
                  ◆
                </span>
                {b}
              </span>
            ))}
          </div>
        </section>

        <section id="quote" className="max-w-[1280px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(16px,4cqi,48px)]">
          <div data-bt-quote="" className="grid gap-[32px]" data-reveal="">
            <div className="flex flex-col gap-[14px]">
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="text-[color:var(--bt-accent)] [font-family:var(--bt-mono)] [font-size:12px] tracking-[0.1em] uppercase"
              >
                04 / Fixed quote
              </span>
              <h2
                style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                className="m-0 [font-size:clamp(2rem,8cqi,4.6rem)] [font-weight:900] leading-[0.92] tracking-[-0.045em] uppercase [text-wrap:balance]"
              >
                Tell us what you want to build.
              </h2>
              <p className="m-0 text-[color:var(--bt-muted)] [font-size:15px] leading-[1.6]">
                Three quick steps. A site lead calls you within one working day to book a free visit.
              </p>
            </div>
            <form
              className="flex flex-col gap-[16px] p-[clamp(22px,3cqi,34px)] [border:1px_solid_var(--bt-line)] bg-[var(--bt-card)]"
              onSubmit={next}
            >
              {sent ? (
                <div
                  data-bt-done=""
                  className="flex flex-col gap-[10px] [border-left:6px_solid_var(--bt-accent)] [animation:bt-rise_0.5s_ease_both]"
                  role="status"
                >
                  <strong className="[font-size:26px] [font-weight:900] uppercase">Request received.</strong>
                  <p className="m-0 text-[color:var(--bt-muted)] [font-size:15px] leading-[1.6]">
                    {type}, around \${budget}k. We will call you tomorrow to book your site visit.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-[repeat(3,1fr)] gap-[6px]" aria-hidden="true">
                    {[0, 1, 2].map((s) => (
                      <span
                        key={s}
                        data-bt-progress-step=""
                        className="h-[4px] bg-[var(--bt-line)] [transition:background_0.3s_ease]"
                        data-on={step >= s || undefined}
                      />
                    ))}
                  </div>
                  <span
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    className="text-[color:var(--bt-muted)] [font-family:var(--bt-mono)] [font-size:11px] tracking-[0.1em] uppercase"
                  >
                    Step {step + 1} of 3
                  </span>
                  {step === 0 && (
                    <fieldset className="flex flex-col gap-[12px] min-w-[0] m-0 p-0 border-0 [animation:bt-rise_0.45s_ease_both]">
                      <legend className="mb-[12px] p-0 [font-size:22px] font-extrabold tracking-[-0.02em]">
                        What are we building?
                      </legend>
                      <div className="grid grid-cols-[1fr_1fr] gap-[8px]">
                        {TYPES.map((t) => (
                          <button
                            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                            key={t}
                            data-bt-type=""
                            className="min-h-[60px] [border:1px_solid_var(--bt-line)] bg-transparent text-inherit cursor-pointer [transition:background_0.2s_ease,color_0.2s_ease]"
                            type="button"
                            aria-pressed={type === t}
                            data-on={type === t || undefined}
                            onClick={() => setType(t)}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}
                  {step === 1 && (
                    <fieldset className="flex flex-col gap-[12px] min-w-[0] m-0 p-0 border-0 [animation:bt-rise_0.45s_ease_both]">
                      <legend className="mb-[12px] p-0 [font-size:22px] font-extrabold tracking-[-0.02em]">
                        Rough budget
                      </legend>
                      <output className="[font-size:clamp(2.6rem,8cqi,4rem)] [font-weight:900] tracking-[-0.04em] tabular-nums">
                        \${budget}k
                      </output>
                      <input
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        className="w-full [accent-color:var(--bt-accent)]"
                        type="range"
                        min={20}
                        max={900}
                        step={10}
                        value={budget}
                        aria-label="Budget in thousands of dollars"
                        onChange={(e) => setBudget(Number(e.target.value))}
                      />
                      <div
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        className="flex justify-between text-[color:var(--bt-muted)] [font-family:var(--bt-mono)] [font-size:12px]"
                      >
                        <span>$20k</span>
                        <span>$900k+</span>
                      </div>
                    </fieldset>
                  )}
                  {step === 2 && (
                    <fieldset className="flex flex-col gap-[12px] min-w-[0] m-0 p-0 border-0 [animation:bt-rise_0.45s_ease_both]">
                      <legend className="mb-[12px] p-0 [font-size:22px] font-extrabold tracking-[-0.02em]">
                        Where can we reach you?
                      </legend>
                      <input
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        data-bt-input=""
                        className="w-full h-[52px] p-[0_14px] [border:1px_solid_var(--bt-line)] bg-[var(--bt-bg)] text-[color:var(--bt-fg)] [box-sizing:border-box]"
                        name="name"
                        placeholder="Name"
                        required
                        autoComplete="name"
                      />
                      <input
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        data-bt-input=""
                        className="w-full h-[52px] p-[0_14px] [border:1px_solid_var(--bt-line)] bg-[var(--bt-bg)] text-[color:var(--bt-fg)] [box-sizing:border-box]"
                        name="phone"
                        type="tel"
                        placeholder="Phone"
                        required
                        autoComplete="tel"
                      />
                      <input
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        data-bt-input=""
                        className="w-full h-[52px] p-[0_14px] [border:1px_solid_var(--bt-line)] bg-[var(--bt-bg)] text-[color:var(--bt-fg)] [box-sizing:border-box]"
                        name="postcode"
                        placeholder="Site postcode"
                        required
                        autoComplete="postal-code"
                      />
                    </fieldset>
                  )}
                  <div className="flex justify-end gap-[10px]">
                    {step > 0 && (
                      <button
                        style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                        data-bt-line-btn=""
                        className="inline-flex items-center min-h-[52px] p-[0_24px] [border:1px_solid_var(--bt-fg)] bg-transparent text-inherit tracking-[0.04em] no-underline uppercase cursor-pointer"
                        type="button"
                        onClick={() => setStep(step - 1)}
                      >
                        Back
                      </button>
                    )}
                    <button
                      style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                      data-bt-btn=""
                      className="inline-flex items-center justify-center min-h-[52px] p-[0_26px] border-0 bg-[var(--bt-accent)] text-[color:var(--bt-ink)] tracking-[0.04em] no-underline uppercase cursor-pointer [box-shadow:5px_5px_0_var(--bt-fg)] [transition:transform_0.15s_ease,box-shadow_0.15s_ease]"
                      type="submit"
                    >
                      {step < 2 ? 'Next' : 'Send request'}
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--bt-band)]">
        <div data-bt-stripe="" className="h-[8px] [animation:bt-stripe_1.6s_linear_infinite]" aria-hidden="true" />
        <div className="max-w-[1280px] mx-auto p-[clamp(48px,8cqi,96px)_clamp(16px,4cqi,48px)_24px]">
          <strong
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="block mb-[40px] [font-size:clamp(2.6rem,12cqi,8rem)] [font-weight:900] leading-[0.85] tracking-[-0.06em] uppercase"
          >
            {brand}
          </strong>
          <div data-bt-footer-cols="" className="grid gap-[28px] pb-[36px] [border-bottom:1px_solid_var(--bt-line)]">
            <div className="flex flex-col items-start gap-[10px]">
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="text-[color:var(--bt-accent)] [font-family:var(--bt-mono)] [font-size:12px] tracking-[0.1em] uppercase"
              >
                Yard
              </span>
              <p className="m-0 text-[color:var(--bt-muted)] [font-size:15px] leading-[1.6]">
                900 Industrial Way, Unit 4
                <br />
                Mon to Sat, 7 am to 5 pm
              </p>
            </div>
            <div className="flex flex-col items-start gap-[10px]">
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="text-[color:var(--bt-accent)] [font-family:var(--bt-mono)] [font-size:12px] tracking-[0.1em] uppercase"
              >
                Talk to us
              </span>
              <a
                data-bt-footer-link=""
                className="text-inherit [font-size:15px] font-semibold no-underline"
                href="tel:+15550188300"
              >
                (555) 018-8300
              </a>
              <a
                data-bt-footer-link=""
                className="text-inherit [font-size:15px] font-semibold no-underline"
                href="#quote"
              >
                Request a quote
              </a>
            </div>
            <div className="flex flex-col items-start gap-[10px]">
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                className="text-[color:var(--bt-accent)] [font-family:var(--bt-mono)] [font-size:12px] tracking-[0.1em] uppercase"
              >
                Pages
              </span>
              {links.map((l) => (
                <a
                  key={l.href}
                  data-bt-footer-link=""
                  className="text-inherit [font-size:15px] font-semibold no-underline"
                  href={l.href}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div data-bt-footer-bottom="" className="flex flex-col gap-[6px] pt-[20px]">
            <span
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="text-[color:var(--bt-muted)] [font-family:var(--bt-mono)] [font-size:11px] tracking-[0.06em] uppercase"
            >
              © {year} {brand}. Lic. CB-204417.
            </span>
            <span
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="text-[color:var(--bt-muted)] [font-family:var(--bt-mono)] [font-size:11px] tracking-[0.06em] uppercase"
            >
              Built to code. Built to last.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
`;export{e as default};