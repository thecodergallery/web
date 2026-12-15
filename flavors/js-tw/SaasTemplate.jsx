import { useEffect, useRef, useState } from 'react';

const STYLES = `[data-saas-template]{--ss-bg:#0a141f;--ss-panel:#131513;--ss-panel-2:#1a1d1a;--ss-fg:#f0faff;--ss-muted:rgba(238,240,236,0.6);--ss-line:rgba(238,240,236,0.1);--ss-ink:#0b0c0b;--ss-ok:#6fd08c;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif}
[data-saas-template][data-theme='light']{--ss-bg:#f6f7f4;--ss-panel:#ffffff;--ss-panel-2:#eef0ea;--ss-fg:#111311;--ss-muted:rgba(17,19,17,0.6);--ss-line:rgba(17,19,17,0.1);--ss-ok:#1f9d4c}
[data-saas-template] [data-reveal]{opacity:0;transform:translateY(22px);transition:opacity 0.7s ease,transform 0.7s cubic-bezier(0.2,0.8,0.2,1)}
[data-saas-template] [data-reveal][data-shown]{opacity:1;transform:none}
[data-ss-nav][data-scrolled] [data-ss-pill],[data-ss-nav][data-open] [data-ss-pill]{max-width:860px;border-color:var(--ss-line);background:color-mix(in srgb,var(--ss-panel) 80%,transparent);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 12px 30px -16px rgba(0,0,0,0.5)}
[data-ss-logo-wave]:nth-child(2){width:70%;animation-delay:0.2s}
[data-ss-logo-wave]:nth-child(3){width:45%;animation-delay:0.4s}
[data-ss-nav][data-open] [data-ss-links]{opacity:1;visibility:visible;transform:none}
[data-ss-link]:hover{background:var(--ss-panel-2)}
[data-ss-nav][data-open] [data-ss-burger-line]:first-child{transform:translateY(3.25px) rotate(45deg)}
[data-ss-nav][data-open] [data-ss-burger-line]:last-child{transform:translateY(-3.25px) rotate(-45deg)}
[data-ss-hero]::before{content:'';position:absolute;top:-120px;left:50%;z-index:-1;width:min(900px,140%);aspect-ratio:2 / 1;background:radial-gradient(50% 50% at 50% 50%,color-mix(in srgb,var(--ss-accent) 30%,transparent),transparent 70%);transform:translateX(-50%);filter:blur(20px)}
[data-ss-hero-accent]{background:linear-gradient(100deg,var(--ss-accent),color-mix(in srgb,var(--ss-accent) 40%,var(--ss-fg)),var(--ss-accent));background-size:200% 100%;background-clip:text}
[data-ss-signup]:focus-within{border-color:var(--ss-accent)}
[data-ss-signup-input]{font:inherit;font-size:15px}
[data-ss-signup-btn]{font:inherit;font-size:15px;font-weight:650}
[data-ss-signup-btn]:hover{transform:translateY(-1px)}
[data-ss-window]{border:1px solid var(--ss-line);border-bottom:0}
[data-ss-side-item][data-on]{background:color-mix(in srgb,var(--ss-accent) 30%,transparent)}
[data-ss-node][data-on]{border-color:var(--ss-accent);background:color-mix(in srgb,var(--ss-accent) 16%,transparent);animation:ss-pulse 2s ease-in-out infinite}
[data-ss-wire]::after{content:'';position:absolute;inset:0;width:40%;background:var(--ss-accent);animation:ss-run 1.6s linear infinite}
[data-ss-logo-cell]:hover{background:var(--ss-panel);color:var(--ss-fg)}
[data-ss-stage]:hover{border-color:var(--ss-accent);transform:translateY(-3px)}
[data-ss-feature-icon]::after{content:'';position:absolute;inset:6px;border-radius:3px;background:var(--ss-accent);opacity:0.5}
[data-ss-switch-btn]{font:inherit;font-size:14px}
[data-ss-switch-btn][data-on]{background:var(--ss-fg);color:var(--ss-bg)}
[data-ss-plan][data-featured]{border-color:var(--ss-accent);box-shadow:0 30px 60px -30px color-mix(in srgb,var(--ss-accent) 60%,transparent)}
[data-ss-plan-item]::before{content:'';position:absolute;top:3px;left:0;width:14px;height:7px;border-left:2px solid var(--ss-accent);border-bottom:2px solid var(--ss-accent);transform:rotate(-45deg)}
[data-ss-plan-btn]:hover{background:var(--ss-panel-2)}
[data-ss-plan][data-featured] [data-ss-plan-btn]{border-color:transparent;background:var(--ss-accent);color:var(--ss-ink)}
[data-ss-arrow]:hover{background:var(--ss-fg);color:var(--ss-bg)}
[data-ss-faq-item][open]{border-color:color-mix(in srgb,var(--ss-accent) 60%,transparent)}
[data-ss-faq-q]::-webkit-details-marker{display:none}
[data-ss-faq-q]::after{content:'+';position:absolute;top:50%;right:20px;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--ss-panel-2);font-size:18px;font-weight:400;transform:translateY(-50%);transition:transform 0.3s ease}
[data-ss-faq-item][open] [data-ss-faq-q]::after{transform:translateY(-50%) rotate(45deg)}
[data-ss-final]{--ss-x:50%;--ss-y:0%}
[data-ss-footer-link]:hover{color:var(--ss-accent)}
@container (min-width:600px){[data-ss-flow]{flex-wrap:nowrap;justify-content:flex-start}[data-ss-side]{display:flex}[data-ss-logo-grid]{grid-template-columns:repeat(6,1fr)}[data-ss-features]{grid-template-columns:repeat(2,minmax(0,1fr))}[data-ss-metrics]{grid-template-columns:repeat(3,minmax(0,1fr))}[data-ss-metric] + [data-ss-metric]{border-left:1px solid var(--ss-line)}[data-ss-footer-bottom]{flex-direction:row;justify-content:space-between}}
@container (min-width:900px){[data-ss-burger],[data-ss-link][data-mobile]{display:none}[data-ss-links]{position:static;flex-direction:row;gap:2px;padding:0;border:0;background:transparent;box-shadow:none;opacity:1;visibility:visible;transform:none}[data-ss-link]{padding:8px 14px;border-radius:999px;color:var(--ss-muted);font-size:14px}[data-ss-link]:hover{color:var(--ss-fg)}[data-ss-signin]{display:inline}[data-ss-pipeline]{grid-template-columns:repeat(3,minmax(0,1fr))}[data-ss-pipeline]::before{content:'';position:absolute;top:42px;left:10%;right:10%;z-index:0;height:0;border-top:2px dashed color-mix(in srgb,var(--ss-accent) 50%,transparent)}[data-ss-stage]{z-index:1}[data-ss-features]{grid-template-columns:repeat(3,minmax(0,1fr))}[data-ss-plans]{grid-template-columns:repeat(3,minmax(0,1fr));align-items:stretch}[data-ss-faq]{grid-template-columns:minmax(0,0.8fr) minmax(0,1.2fr);gap:64px}[data-ss-faq] [data-ss-head]{align-items:flex-start;text-align:left}[data-ss-footer-inner]{grid-template-columns:1.6fr repeat(3,1fr)}[data-ss-footer-about]{grid-column:auto}}
@keyframes ss-wave{50%{transform:translateX(2px)}}
@keyframes ss-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes ss-shine{to{background-position:-200% 0}}
@keyframes ss-tilt{from{opacity:0;transform:perspective(1200px) rotateX(18deg) translateY(40px)}to{opacity:1;transform:none}}
@keyframes ss-grow{from{transform:scaleY(0)}to{transform:none}}
@keyframes ss-pulse{50%{box-shadow:0 0 0 6px color-mix(in srgb,var(--ss-accent) 20%,transparent)}}
@keyframes ss-run{from{transform:translateX(-100%)}to{transform:translateX(260%)}}
@keyframes ss-flip{from{opacity:0;transform:translateY(-40%)}to{opacity:1;transform:none}}
@keyframes ss-beat{to{box-shadow:0 0 0 8px transparent}}
@media (prefers-reduced-motion:reduce){[data-saas-template] *,[data-saas-template] *::before,[data-saas-template] *::after,[data-saas-template] [data-reveal]{animation:none !important;transition:none !important}[data-saas-template] [data-reveal]{opacity:1;transform:none}}`;

/**
 * SaasTemplate — a whole landing page for a software product, with sections
 * made only for it: a floating pill navbar that tightens as you scroll, a hero
 * with a sign-up field and a live product window, a logo wall, a three-step
 * pipeline with a feature grid, numbers that count up, pricing with a
 * monthly or yearly switch, a large quote slider, questions that open, a call
 * to action that glows under the pointer, and a footer with a status light.
 * Change the words right here to fit your product. Dark or light theme, one
 * accent colour. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const LOGOS = ['Lumen', 'Parcel', 'Quartz', 'Ember', 'Kestrel', 'Tandem'];

const PIPELINE = [
  { step: 'Connect', text: 'Plug in your tools in two clicks. Over 200 apps work out of the box.' },
  { step: 'Automate', text: 'Build flows that run on every new order, ticket or sign-up.' },
  { step: 'Measure', text: 'See what each flow saves you, in hours and in money.' },
];

const FEATURES = [
  { name: 'Visual builder', text: 'Drag steps into place. No code needed.' },
  { name: 'Smart retries', text: 'Failed steps try again, then tell you why.' },
  { name: 'Team spaces', text: 'Share flows with roles and approvals.' },
  { name: 'Audit log', text: 'Every run kept for a year, easy to search.' },
  { name: 'Single sign-on', text: 'Works with Google, Okta and Microsoft.' },
  { name: 'EU and US hosting', text: 'Keep your data where it has to live.' },
];

const METRICS = [
  { value: 12, suffix: 'M', label: 'flows run every day' },
  { value: 4800, suffix: '+', label: 'teams on board' },
  { value: 99.99, suffix: '%', label: 'uptime last year', decimals: 2 },
];

const PLANS = [
  {
    name: 'Starter',
    month: 0,
    text: 'For trying it out on your own.',
    items: ['5 flows', '1,000 runs a month', 'Email support'],
  },
  {
    name: 'Team',
    month: 39,
    text: 'For teams that run on it every day.',
    items: ['Unlimited flows', '50,000 runs a month', 'Team spaces', 'Chat support'],
    featured: true,
  },
  {
    name: 'Scale',
    month: 129,
    text: 'For companies with many teams.',
    items: ['Everything in Team', '1M runs a month', 'Single sign-on', 'A named contact'],
  },
];

const QUOTES = [
  {
    text: 'We replaced four tools and two spreadsheets with one flow. Our support team got back a full day every week.',
    name: 'Priya Nair',
    role: 'Head of Ops, Parcel',
  },
  {
    text: 'It is the first automation tool our whole team actually likes using. Setup took one afternoon.',
    name: 'Jonas Berg',
    role: 'CTO, Kestrel',
  },
  {
    text: 'The audit log alone sold our finance team. The time we save is the bonus.',
    name: 'Maya Chen',
    role: 'COO, Quartz',
  },
];

const FAQ = [
  { q: 'Is there a free plan?', a: 'Yes. Starter is free forever, with five flows and a thousand runs a month.' },
  {
    q: 'Do I need to know how to code?',
    a: 'No. Every flow is built by dragging steps into place. Developers can add code steps if they want.',
  },
  {
    q: 'Can I cancel at any time?',
    a: 'Yes. Plans run month to month, and yearly plans are refunded for the months you do not use.',
  },
  { q: 'Where is my data stored?', a: 'You choose the EU or the US when you sign up, and your data stays there.' },
];

const FOOTER = [
  { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog'] },
  { title: 'Company', links: ['About', 'Careers', 'Blog', 'Press'] },
  { title: 'Help', links: ['Docs', 'Guides', 'Status', 'Contact'] },
];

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

function Count({ value, suffix, decimals = 0 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const run = () => {
      let start = -1;
      const tick = (t) => {
        if (start < 0) start = t;
        const p = Math.min(1, Math.max(0, (t - start) / 1600));
        setShown(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) {
      setShown(value);
      return;
    }
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        io.disconnect();
        run();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return (
    <span ref={ref}>
      {shown.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

export default function SaasTemplate({
  brand = 'Northwind',
  theme = 'dark', // 'dark' | 'light'
  accent = '#6EDFC3',
  scrollContainer,
  className = '',
}) {
  const root = useRef(null);
  const glow = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [yearly, setYearly] = useState(true);
  const [quote, setQuote] = useState(0);
  const [runs, setRuns] = useState(48210);
  const [signed, setSigned] = useState(false);
  useReveal(root);

  useEffect(() => {
    const target = scrollContainer?.current ?? window;
    const read = () => setScrolled((target instanceof Window ? target.scrollY : target.scrollTop) > 24);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [scrollContainer]);

  useEffect(() => {
    const id = window.setInterval(() => setRuns((r) => r + Math.floor(Math.random() * 9) + 3), 900);
    return () => window.clearInterval(id);
  }, []);

  const move = (e) => {
    const el = glow.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ss-x', `${e.clientX - r.left}px`);
    el.style.setProperty('--ss-y', `${e.clientY - r.top}px`);
  };

  const sign = (e) => {
    e.preventDefault();
    setSigned(true);
  };

  const go = () => setMenu(false);
  const year = new Date().getFullYear();
  const q = QUOTES[quote];
  const links = [
    { label: 'Product', href: '#product' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Customers', href: '#customers' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <div
      ref={root}
      data-saas-template=""
      className={`[container-type:inline-size] relative [overflow-x:clip] bg-[var(--ss-bg)] text-[color:var(--ss-fg)] ${className}`}
      data-theme={theme}
      style={{ '--ss-accent': accent }}
    >
      <style>{STYLES}</style>
      <header
        data-ss-nav=""
        className="sticky top-[0] z-[20] flex justify-center p-[14px_12px]"
        data-scrolled={scrolled || undefined}
        data-open={menu || undefined}
      >
        <div
          data-ss-pill=""
          className="relative flex items-center gap-[8px] w-full max-w-[1120px] p-[8px_8px_8px_18px] [border:1px_solid_transparent] rounded-full [box-sizing:border-box] [transition:max-width_0.5s_cubic-bezier(0.2,0.8,0.2,1),background_0.4s_ease,border-color_0.4s_ease,box-shadow_0.4s_ease]"
        >
          <a
            className="inline-flex items-center gap-[10px] mr-[auto] text-inherit [font-size:16px] font-bold tracking-[-0.02em] no-underline"
            href="#top"
          >
            <span
              className="flex flex-col justify-center gap-[3px] w-[26px] h-[26px] p-[0_5px] rounded-[8px] bg-[var(--ss-accent)] [box-sizing:border-box]"
              aria-hidden="true"
            >
              <span
                data-ss-logo-wave=""
                className="h-[2.5px] rounded-[2px] bg-[var(--ss-ink)] [animation:ss-wave_2.4s_ease-in-out_infinite]"
              />
              <span
                data-ss-logo-wave=""
                className="h-[2.5px] rounded-[2px] bg-[var(--ss-ink)] [animation:ss-wave_2.4s_ease-in-out_infinite]"
              />
              <span
                data-ss-logo-wave=""
                className="h-[2.5px] rounded-[2px] bg-[var(--ss-ink)] [animation:ss-wave_2.4s_ease-in-out_infinite]"
              />
            </span>
            {brand}
          </a>
          <nav
            data-ss-links=""
            className="absolute top-[calc(100%_+_8px)] left-[0] right-[0] flex flex-col p-[10px] [border:1px_solid_var(--ss-line)] rounded-[22px] bg-[var(--ss-panel)] [box-shadow:0_20px_40px_-20px_rgba(0,0,0,0.5)] opacity-[0] [visibility:hidden] [transform:translateY(-6px)_scale(0.98)] [transform-origin:top] [transition:opacity_0.25s_ease,transform_0.25s_ease,visibility_0.25s]"
            aria-label="Main"
          >
            {links.map((l) => (
              <a
                key={l.href}
                data-ss-link=""
                className="p-[12px_14px] rounded-[12px] text-inherit [font-size:16px] no-underline"
                href={l.href}
                onClick={go}
              >
                {l.label}
              </a>
            ))}
            <a
              data-ss-link=""
              className="p-[12px_14px] rounded-[12px] text-inherit [font-size:16px] no-underline"
              data-mobile=""
              href="#top"
              onClick={go}
            >
              Sign in
            </a>
          </nav>
          <a
            data-ss-signin=""
            className="hidden p-[0_12px] text-[color:var(--ss-muted)] [font-size:14px] no-underline"
            href="#top"
          >
            Sign in
          </a>
          <a
            className="inline-flex items-center h-[38px] p-[0_16px] rounded-full bg-[var(--ss-fg)] text-[color:var(--ss-bg)] [font-size:14px] font-semibold no-underline whitespace-nowrap"
            href="#pricing"
          >
            Start free
          </a>
          <button
            data-ss-burger=""
            className="flex flex-col justify-center gap-[5px] w-[38px] h-[38px] p-[0_11px] border-0 rounded-full bg-[var(--ss-panel-2)] cursor-pointer [box-sizing:border-box]"
            type="button"
            aria-expanded={menu}
            aria-label="Menu"
            onClick={() => setMenu((m) => !m)}
          >
            <span data-ss-burger-line="" className="h-[1.5px] bg-[var(--ss-fg)] [transition:transform_0.3s_ease]" />
            <span data-ss-burger-line="" className="h-[1.5px] bg-[var(--ss-fg)] [transition:transform_0.3s_ease]" />
          </button>
        </div>
      </header>

      <section
        id="top"
        data-ss-hero=""
        className="relative flex flex-col items-center gap-[20px] p-[clamp(48px,9cqi,110px)_clamp(16px,4cqi,48px)_0] text-center [isolation:isolate]"
      >
        <a
          className="inline-flex items-center gap-[10px] p-[5px_14px_5px_5px] [border:1px_solid_var(--ss-line)] rounded-full bg-[var(--ss-panel)] text-inherit [font-size:13px] no-underline [animation:ss-in_0.7s_ease_both]"
          href="#product"
        >
          <span className="p-[3px_9px] rounded-full bg-[var(--ss-accent)] text-[color:var(--ss-ink)] [font-size:12px] font-bold">
            New
          </span>
          Flows 2.0 with AI steps
          <span aria-hidden="true">→</span>
        </a>
        <h1 className="max-w-[11em] m-0 [font-size:clamp(2.8rem,10cqi,6.4rem)] font-bold leading-[0.98] tracking-[-0.055em] [animation:ss-in_0.8s_0.1s_ease_both]">
          Busywork,{' '}
          <span
            data-ss-hero-accent=""
            className="[-webkit-background-clip:text] [color:transparent] [animation:ss-shine_5s_linear_infinite]"
          >
            handled.
          </span>
        </h1>
        <p className="max-w-[34em] m-0 text-[color:var(--ss-muted)] [font-size:clamp(1rem,2cqi,1.2rem)] leading-[1.6] [animation:ss-in_0.8s_0.2s_ease_both]">
          {brand} runs the repeat tasks between your apps, so your team can do the work that needs a person.
        </p>
        {signed ? (
          <p
            className="m-0 p-[14px_20px] rounded-full [background:color-mix(in_srgb,var(--ss-accent)_18%,transparent)] [font-size:15px] [animation:ss-in_0.5s_ease_both]"
            role="status"
          >
            Check your inbox. Your free workspace is ready.
          </p>
        ) : (
          <form
            data-ss-signup=""
            className="flex w-full max-w-[440px] p-[5px] [border:1px_solid_var(--ss-line)] rounded-full bg-[var(--ss-panel)] [box-sizing:border-box] [animation:ss-in_0.8s_0.3s_ease_both]"
            onSubmit={sign}
          >
            <input
              data-ss-signup-input=""
              className="flex-1 min-w-[0] p-[0_16px] border-0 bg-transparent text-inherit outline-none"
              type="email"
              required
              placeholder="you@company.com"
              aria-label="Work email"
            />
            <button
              data-ss-signup-btn=""
              className="inline-flex items-center justify-center h-[44px] p-[0_20px] border-0 rounded-full bg-[var(--ss-accent)] text-[color:var(--ss-ink)] no-underline whitespace-nowrap cursor-pointer [transition:transform_0.2s_ease]"
              type="submit"
            >
              Start free
            </button>
          </form>
        )}
        <p className="m-[-6px_0_0] text-[color:var(--ss-muted)] [font-size:13px]">Free forever plan. No card needed.</p>

        <div
          data-ss-window=""
          className="w-full max-w-[1040px] mt-[clamp(28px,5cqi,56px)] overflow-hidden rounded-[18px_18px_0_0] bg-[var(--ss-panel)] text-left [box-shadow:0_-30px_80px_-40px_color-mix(in_srgb,var(--ss-accent)_60%,transparent)] [animation:ss-tilt_1.2s_0.35s_cubic-bezier(0.2,0.8,0.2,1)_both]"
          aria-hidden="true"
        >
          <div className="flex items-center gap-[6px] p-[12px_14px] [border-bottom:1px_solid_var(--ss-line)]">
            <span className="w-[10px] h-[10px] rounded-full bg-[var(--ss-line)]" />
            <span className="w-[10px] h-[10px] rounded-full bg-[var(--ss-line)]" />
            <span className="w-[10px] h-[10px] rounded-full bg-[var(--ss-line)]" />
            <span className="ml-[12px] p-[4px_12px] rounded-[8px] bg-[var(--ss-panel-2)] text-[color:var(--ss-muted)] [font-size:12px] whitespace-nowrap overflow-hidden [text-overflow:ellipsis]">
              app.{brand.toLowerCase()}.com/flows
            </span>
          </div>
          <div className="flex">
            <div
              data-ss-side=""
              className="hidden flex-col gap-[10px] w-[150px] p-[18px_14px] [border-right:1px_solid_var(--ss-line)]"
            >
              <span data-ss-side-item="" className="h-[26px] rounded-[8px] bg-[var(--ss-panel-2)]" data-on="" />
              <span data-ss-side-item="" className="h-[26px] rounded-[8px] bg-[var(--ss-panel-2)]" />
              <span data-ss-side-item="" className="h-[26px] rounded-[8px] bg-[var(--ss-panel-2)]" />
              <span data-ss-side-item="" className="h-[26px] rounded-[8px] bg-[var(--ss-panel-2)]" />
            </div>
            <div className="flex flex-1 flex-col gap-[16px] min-w-[0] p-[18px]">
              <div className="grid grid-cols-[1fr_1fr] gap-[10px]">
                <div className="flex flex-col gap-[4px] p-[14px] [border:1px_solid_var(--ss-line)] rounded-[12px]">
                  <span className="text-[color:var(--ss-muted)] [font-size:12px]">Runs today</span>
                  <span className="[font-size:clamp(1.2rem,3cqi,1.7rem)] font-bold tracking-[-0.03em] tabular-nums">
                    {runs.toLocaleString('en-US')}
                  </span>
                </div>
                <div className="flex flex-col gap-[4px] p-[14px] [border:1px_solid_var(--ss-line)] rounded-[12px]">
                  <span className="text-[color:var(--ss-muted)] [font-size:12px]">Hours saved</span>
                  <span className="[font-size:clamp(1.2rem,3cqi,1.7rem)] font-bold tracking-[-0.03em] tabular-nums">
                    1,284
                  </span>
                </div>
              </div>
              <div className="flex items-end gap-[8px] h-[120px] p-[12px] [border:1px_solid_var(--ss-line)] rounded-[12px]">
                {[38, 52, 44, 68, 60, 82, 74, 96].map((v, i) => (
                  <span
                    key={i}
                    className="flex-1 h-[var(--ss-h)] rounded-[6px_6px_2px_2px] [background:linear-gradient(to_top,color-mix(in_srgb,var(--ss-accent)_40%,transparent),var(--ss-accent))] origin-bottom [animation:ss-grow_0.9s_calc(0.8s_+_var(--ss-i)_*_80ms)_cubic-bezier(0.2,0.8,0.2,1)_both]"
                    style={{ '--ss-h': `${v}%`, '--ss-i': i }}
                  />
                ))}
              </div>
              <div data-ss-flow="" className="flex flex-wrap justify-center items-center gap-[8px_6px] overflow-hidden">
                <span
                  data-ss-node=""
                  className="[flex-shrink:0] p-[8px_12px] [border:1px_solid_var(--ss-line)] rounded-[10px] [font-size:12px] whitespace-nowrap"
                >
                  New order
                </span>
                <span
                  data-ss-wire=""
                  className="relative flex-1 min-w-[14px] h-[2px] overflow-hidden bg-[var(--ss-line)]"
                />
                <span
                  data-ss-node=""
                  className="[flex-shrink:0] p-[8px_12px] [border:1px_solid_var(--ss-line)] rounded-[10px] [font-size:12px] whitespace-nowrap"
                >
                  Check stock
                </span>
                <span
                  data-ss-wire=""
                  className="relative flex-1 min-w-[14px] h-[2px] overflow-hidden bg-[var(--ss-line)]"
                />
                <span
                  data-ss-node=""
                  className="[flex-shrink:0] p-[8px_12px] [border:1px_solid_var(--ss-line)] rounded-[10px] [font-size:12px] whitespace-nowrap"
                  data-on=""
                >
                  Email customer
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="p-[clamp(40px,6cqi,64px)_clamp(16px,4cqi,48px)] [border-top:1px_solid_var(--ss-line)] [border-bottom:1px_solid_var(--ss-line)] text-center"
        aria-label="Teams using it"
      >
        <p className="m-[0_0_22px] text-[color:var(--ss-muted)] [font-size:13px]">Trusted by fast-moving teams</p>
        <ul
          data-ss-logo-grid=""
          className="grid grid-cols-[repeat(3,1fr)] gap-[1px] max-w-[1040px] mx-auto p-0 list-none [border:1px_solid_var(--ss-line)] rounded-[16px] overflow-hidden bg-[var(--ss-line)]"
        >
          {LOGOS.map((l) => (
            <li
              key={l}
              data-ss-logo-cell=""
              className="p-[22px_8px] bg-[var(--ss-bg)] text-[color:var(--ss-muted)] [font-size:18px] font-bold tracking-[-0.03em] [transition:color_0.3s_ease,background_0.3s_ease]"
            >
              {l}
            </li>
          ))}
        </ul>
      </section>

      <section id="product" className="max-w-[1120px] mx-auto p-[clamp(64px,10cqi,120px)_clamp(16px,4cqi,48px)]">
        <div
          data-ss-head=""
          className="flex flex-col items-center gap-[14px] mb-[clamp(32px,5cqi,56px)] text-center"
          data-reveal=""
        >
          <span className="p-[4px_12px] [border:1px_solid_var(--ss-line)] rounded-full text-[color:var(--ss-accent)] [font-size:12px] font-semibold">
            How it works
          </span>
          <h2 className="max-w-[16em] m-0 [font-size:clamp(2rem,6cqi,3.4rem)] font-bold leading-[1.05] tracking-[-0.045em]">
            Three steps. Then it runs itself.
          </h2>
        </div>
        <ol
          data-ss-pipeline=""
          className="relative grid gap-[14px] m-[0_0_18px] p-0 list-none [counter-reset:none]"
          data-reveal=""
        >
          {PIPELINE.map((p, i) => (
            <li
              key={p.step}
              data-ss-stage=""
              className="relative flex flex-col gap-[10px] p-[24px] [border:1px_solid_var(--ss-line)] rounded-[20px] bg-[var(--ss-panel)] [transition:border-color_0.3s_ease,transform_0.3s_ease]"
              style={{ '--ss-i': i }}
            >
              <span className="grid place-items-center w-[36px] h-[36px] rounded-[12px] bg-[var(--ss-accent)] text-[color:var(--ss-ink)] font-bold">
                {i + 1}
              </span>
              <h3 className="m-0 [font-size:20px] [font-weight:650] tracking-[-0.02em]">{p.step}</h3>
              <p className="m-0 text-[color:var(--ss-muted)] [font-size:15px] leading-[1.55]">{p.text}</p>
            </li>
          ))}
        </ol>
        <ul
          data-ss-features=""
          className="grid gap-[1px] m-0 p-0 list-none [border:1px_solid_var(--ss-line)] rounded-[20px] overflow-hidden bg-[var(--ss-line)]"
        >
          {FEATURES.map((f) => (
            <li key={f.name} className="flex flex-col gap-[8px] p-[22px] bg-[var(--ss-bg)]" data-reveal="">
              <span
                data-ss-feature-icon=""
                className="relative w-[28px] h-[28px] [border:1.5px_solid_var(--ss-accent)] rounded-[8px] [box-sizing:border-box]"
                aria-hidden="true"
              />
              <h3 className="m-[4px_0_0] [font-size:16px] [font-weight:650]">{f.name}</h3>
              <p className="m-0 text-[color:var(--ss-muted)] [font-size:14px] leading-[1.55]">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        data-ss-metrics=""
        className="grid max-w-[1120px] mx-auto p-[0_clamp(16px,4cqi,48px)]"
        aria-label="In numbers"
      >
        {METRICS.map((m) => (
          <div
            key={m.label}
            data-ss-metric=""
            className="flex flex-col gap-[6px] p-[28px_0] [border-top:1px_solid_var(--ss-line)] text-center"
          >
            <span className="[font-size:clamp(2.6rem,9cqi,4.6rem)] font-bold tracking-[-0.05em] tabular-nums">
              <Count value={m.value} suffix={m.suffix} decimals={m.decimals} />
            </span>
            <span className="text-[color:var(--ss-muted)] [font-size:14px]">{m.label}</span>
          </div>
        ))}
      </section>

      <section id="pricing" className="max-w-[1120px] mx-auto p-[clamp(64px,10cqi,120px)_clamp(16px,4cqi,48px)]">
        <div
          data-ss-head=""
          className="flex flex-col items-center gap-[14px] mb-[clamp(32px,5cqi,56px)] text-center"
          data-reveal=""
        >
          <span className="p-[4px_12px] [border:1px_solid_var(--ss-line)] rounded-full text-[color:var(--ss-accent)] [font-size:12px] font-semibold">
            Pricing
          </span>
          <h2 className="max-w-[16em] m-0 [font-size:clamp(2rem,6cqi,3.4rem)] font-bold leading-[1.05] tracking-[-0.045em]">
            Start free. Grow when you are ready.
          </h2>
          <div
            className="inline-flex gap-[4px] mt-[8px] p-[4px] [border:1px_solid_var(--ss-line)] rounded-full bg-[var(--ss-panel)]"
            role="group"
            aria-label="Billing period"
          >
            <button
              data-ss-switch-btn=""
              className="inline-flex items-center gap-[8px] h-[38px] p-[0_16px] border-0 rounded-full bg-transparent text-[color:var(--ss-muted)] cursor-pointer [transition:background_0.25s_ease,color_0.25s_ease]"
              type="button"
              data-on={!yearly || undefined}
              aria-pressed={!yearly}
              onClick={() => setYearly(false)}
            >
              Monthly
            </button>
            <button
              data-ss-switch-btn=""
              className="inline-flex items-center gap-[8px] h-[38px] p-[0_16px] border-0 rounded-full bg-transparent text-[color:var(--ss-muted)] cursor-pointer [transition:background_0.25s_ease,color_0.25s_ease]"
              type="button"
              data-on={yearly || undefined}
              aria-pressed={yearly}
              onClick={() => setYearly(true)}
            >
              Yearly{' '}
              <span className="p-[2px_7px] rounded-full bg-[var(--ss-accent)] text-[color:var(--ss-ink)] [font-size:11px] font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>
        <div data-ss-plans="" className="grid gap-[14px]">
          {PLANS.map((p) => {
            const price = yearly ? Math.round(p.month * 0.8) : p.month;
            return (
              <article
                key={p.name}
                data-ss-plan=""
                className="relative flex flex-col gap-[12px] p-[26px] [border:1px_solid_var(--ss-line)] rounded-[22px] bg-[var(--ss-panel)]"
                data-featured={p.featured || undefined}
                data-reveal=""
              >
                {p.featured && (
                  <span className="absolute top-[-12px] right-[22px] p-[4px_12px] rounded-full bg-[var(--ss-accent)] text-[color:var(--ss-ink)] [font-size:12px] font-bold">
                    Most popular
                  </span>
                )}
                <h3 className="m-0 [font-size:18px] [font-weight:650]">{p.name}</h3>
                <p className="m-0 text-[color:var(--ss-muted)] [font-size:14px]">{p.text}</p>
                <p className="flex items-baseline gap-[8px] m-[6px_0]">
                  <span
                    className="inline-block [font-size:46px] font-bold tracking-[-0.05em] [animation:ss-flip_0.45s_cubic-bezier(0.2,0.8,0.2,1)_both]"
                    key={`${p.name}${yearly}`}
                  >
                    ${price}
                  </span>
                  <span className="text-[color:var(--ss-muted)] [font-size:13px]">
                    {price === 0 ? 'forever' : yearly ? 'a month, billed yearly' : 'a month'}
                  </span>
                </p>
                <ul className="flex flex-col gap-[10px] m-[0_0_8px] p-[16px_0_0] [border-top:1px_solid_var(--ss-line)] list-none">
                  {p.items.map((it) => (
                    <li key={it} data-ss-plan-item="" className="relative pl-[26px] [font-size:14px]">
                      {it}
                    </li>
                  ))}
                </ul>
                <a
                  data-ss-plan-btn=""
                  className="flex items-center justify-center h-[46px] mt-[auto] [border:1px_solid_var(--ss-line)] rounded-full text-inherit [font-size:15px] font-semibold no-underline [transition:background_0.25s_ease]"
                  href="#top"
                >
                  {p.month === 0 ? 'Start free' : `Choose ${p.name}`}
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section
        id="customers"
        className="p-[clamp(64px,10cqi,120px)_clamp(16px,4cqi,48px)] bg-[var(--ss-panel)] [border-top:1px_solid_var(--ss-line)] [border-bottom:1px_solid_var(--ss-line)]"
      >
        <div className="flex flex-col gap-[30px] max-w-[960px] mx-auto" data-reveal="">
          <blockquote className="flex flex-col gap-[26px] m-0 [animation:ss-in_0.6s_ease_both]" key={quote}>
            <p className="m-0 [font-size:clamp(1.5rem,4.4cqi,2.6rem)] font-medium leading-[1.22] tracking-[-0.03em] [text-wrap:balance]">
              “{q.text}”
            </p>
            <footer className="flex items-center gap-[14px]">
              <span
                className="grid place-items-center w-[46px] h-[46px] rounded-full bg-[var(--ss-accent)] text-[color:var(--ss-ink)] font-bold"
                aria-hidden="true"
              >
                {q.name
                  .split(' ')
                  .map((w) => w[0])
                  .join('')}
              </span>
              <span>
                <strong className="block [font-size:15px]">{q.name}</strong>
                <span className="text-[color:var(--ss-muted)] [font-size:14px]">{q.role}</span>
              </span>
            </footer>
          </blockquote>
          <div className="flex items-center gap-[16px]">
            <button
              data-ss-arrow=""
              className="w-[46px] h-[46px] [border:1px_solid_var(--ss-line)] rounded-full bg-transparent text-inherit [font-size:18px] cursor-pointer [transition:background_0.25s_ease,color_0.25s_ease]"
              type="button"
              aria-label="Previous quote"
              onClick={() => setQuote((quote + QUOTES.length - 1) % QUOTES.length)}
            >
              ←
            </button>
            <span className="text-[color:var(--ss-muted)] [font-size:14px] tabular-nums">
              0{quote + 1} / 0{QUOTES.length}
            </span>
            <button
              data-ss-arrow=""
              className="w-[46px] h-[46px] [border:1px_solid_var(--ss-line)] rounded-full bg-transparent text-inherit [font-size:18px] cursor-pointer [transition:background_0.25s_ease,color_0.25s_ease]"
              type="button"
              aria-label="Next quote"
              onClick={() => setQuote((quote + 1) % QUOTES.length)}
            >
              →
            </button>
          </div>
        </div>
      </section>

      <section id="faq" className="max-w-[1120px] mx-auto p-[clamp(64px,10cqi,120px)_clamp(16px,4cqi,48px)]">
        <div data-ss-faq="" className="grid gap-[8px]">
          <div
            data-ss-head=""
            className="flex flex-col items-center gap-[14px] mb-[clamp(32px,5cqi,56px)] text-center"
            data-reveal=""
          >
            <span className="p-[4px_12px] [border:1px_solid_var(--ss-line)] rounded-full text-[color:var(--ss-accent)] [font-size:12px] font-semibold">
              FAQ
            </span>
            <h2 className="max-w-[16em] m-0 [font-size:clamp(2rem,6cqi,3.4rem)] font-bold leading-[1.05] tracking-[-0.045em]">
              Questions, answered.
            </h2>
          </div>
          <div className="flex flex-col gap-[10px]" data-reveal="">
            {FAQ.map((f, i) => (
              <details
                key={f.q}
                data-ss-faq-item=""
                className="[border:1px_solid_var(--ss-line)] rounded-[18px] bg-[var(--ss-panel)] [transition:border-color_0.3s_ease]"
                open={i === 0}
              >
                <summary
                  data-ss-faq-q=""
                  className="relative p-[20px_56px_20px_22px] [font-size:16px] font-semibold list-none cursor-pointer"
                >
                  {f.q}
                </summary>
                <p className="m-0 p-[0_22px_20px] text-[color:var(--ss-muted)] [font-size:15px] leading-[1.6] [animation:ss-in_0.4s_ease_both]">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1120px] mx-auto p-[clamp(64px,10cqi,120px)_clamp(16px,4cqi,48px)]">
        <div
          ref={glow}
          data-ss-final=""
          className="relative flex flex-col items-center gap-[16px] p-[clamp(48px,8cqi,96px)_clamp(20px,4cqi,48px)] overflow-hidden [border:1px_solid_var(--ss-line)] rounded-[28px] [background:radial-gradient(420px_circle_at_var(--ss-x)_var(--ss-y),color-mix(in_srgb,var(--ss-accent)_32%,transparent),transparent_70%),var(--ss-panel)] text-center"
          onPointerMove={move}
          data-reveal=""
        >
          <h2 className="max-w-[13em] m-0 [font-size:clamp(2rem,7cqi,4rem)] font-bold leading-none tracking-[-0.05em]">
            Give your team its Fridays back.
          </h2>
          <p className="m-0 text-[color:var(--ss-muted)] [font-size:16px]">
            Set up your first flow in ten minutes. Free forever for small teams.
          </p>
          <div className="flex flex-wrap justify-center gap-[10px] mt-[8px]">
            <a
              data-ss-signup-btn=""
              className="inline-flex items-center justify-center h-[44px] p-[0_20px] border-0 rounded-full bg-[var(--ss-accent)] text-[color:var(--ss-ink)] no-underline whitespace-nowrap cursor-pointer [transition:transform_0.2s_ease]"
              href="#top"
            >
              Start free
            </a>
            <a
              className="inline-flex items-center h-[44px] p-[0_20px] [border:1px_solid_var(--ss-line)] rounded-full text-inherit [font-size:15px] no-underline"
              href="#faq"
            >
              Talk to sales
            </a>
          </div>
        </div>
      </section>

      <footer className="[border-top:1px_solid_var(--ss-line)]">
        <div
          data-ss-footer-inner=""
          className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[32px] max-w-[1120px] mx-auto p-[clamp(48px,7cqi,80px)_clamp(16px,4cqi,48px)_32px]"
        >
          <div data-ss-footer-about="" className="flex flex-col items-start [grid-column:1/-1] gap-[14px]">
            <span className="inline-flex items-center gap-[10px] mr-[auto] text-inherit [font-size:16px] font-bold tracking-[-0.02em] no-underline">
              <span
                className="flex flex-col justify-center gap-[3px] w-[26px] h-[26px] p-[0_5px] rounded-[8px] bg-[var(--ss-accent)] [box-sizing:border-box]"
                aria-hidden="true"
              >
                <span
                  data-ss-logo-wave=""
                  className="h-[2.5px] rounded-[2px] bg-[var(--ss-ink)] [animation:ss-wave_2.4s_ease-in-out_infinite]"
                />
                <span
                  data-ss-logo-wave=""
                  className="h-[2.5px] rounded-[2px] bg-[var(--ss-ink)] [animation:ss-wave_2.4s_ease-in-out_infinite]"
                />
                <span
                  data-ss-logo-wave=""
                  className="h-[2.5px] rounded-[2px] bg-[var(--ss-ink)] [animation:ss-wave_2.4s_ease-in-out_infinite]"
                />
              </span>
              {brand}
            </span>
            <p className="m-0 text-[color:var(--ss-muted)] [font-size:14px] leading-[1.6]">
              Automation for teams who would rather be doing something else.
            </p>
            <a
              className="inline-flex items-center gap-[8px] p-[6px_12px] [border:1px_solid_var(--ss-line)] rounded-full text-inherit [font-size:13px] no-underline"
              href="#top"
            >
              <span
                className="w-[8px] h-[8px] rounded-full bg-[var(--ss-ok)] [box-shadow:0_0_0_0_var(--ss-ok)] [animation:ss-beat_2s_ease-out_infinite]"
                aria-hidden="true"
              />
              All systems normal
            </a>
          </div>
          {FOOTER.map((c) => (
            <div key={c.title} className="flex flex-col gap-[10px]">
              <h3 className="m-[0_0_4px] text-[color:var(--ss-muted)] [font-size:13px] font-medium">{c.title}</h3>
              {c.links.map((l) => (
                <a key={l} data-ss-footer-link="" className="text-inherit [font-size:14px] no-underline" href="#top">
                  {l}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div
          data-ss-footer-bottom=""
          className="flex flex-col gap-[6px] max-w-[1120px] mx-auto p-[20px_clamp(16px,4cqi,48px)_32px] [border-top:1px_solid_var(--ss-line)] text-[color:var(--ss-muted)] [font-size:13px]"
        >
          <span>
            © {year} {brand}, Inc.
          </span>
          <span>Privacy · Terms · Security</span>
        </div>
      </footer>
    </div>
  );
}
