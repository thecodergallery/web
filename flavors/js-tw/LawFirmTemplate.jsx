import { useEffect, useRef, useState } from 'react';

const STYLES = `[data-law-template]{--lw-bg:#0d1c2f;--lw-band:#191712;--lw-fg:#f9efd9;--lw-muted:rgba(239,233,220,0.62);--lw-line:rgba(239,233,220,0.14);--lw-card:#1d1b16;--lw-ink:#12110e;--lw-serif:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif}
[data-law-template][data-theme='light']{--lw-bg:#f6f2ea;--lw-band:#eee8dc;--lw-fg:#1a1814;--lw-muted:rgba(26,24,20,0.64);--lw-line:rgba(26,24,20,0.14);--lw-card:#ffffff;--lw-ink:#1a1814}
[data-law-template] [data-reveal]{opacity:0;transform:translateY(24px);transition:opacity 0.8s ease,transform 0.8s cubic-bezier(0.2,0.7,0.2,1)}
[data-law-template] [data-reveal][data-shown]{opacity:1;transform:none}
[data-lw-nav][data-scrolled]{padding-top:12px;padding-bottom:12px;border-bottom-color:var(--lw-line)}
[data-lw-nav][data-open] [data-lw-links]{opacity:1;pointer-events:auto;transform:none}
[data-lw-link]:hover{color:var(--lw-fg)}
[data-lw-nav-cta]:hover{background:var(--lw-accent);color:var(--lw-ink)}
[data-lw-nav][data-open] [data-lw-burger-line]:first-child{transform:translateY(4.25px) rotate(45deg)}
[data-lw-nav][data-open] [data-lw-burger-line]:last-child{transform:translateY(-4.25px) rotate(-45deg)}
[data-lw-eyebrow]::before{content:'';width:28px;height:1px;background:currentColor}
[data-lw-btn]{font:inherit;font-size:15px;font-weight:600}
[data-lw-btn]:hover{filter:brightness(1.08);transform:translateY(-1px)}
[data-lw-ghost]:hover{border-color:var(--lw-accent)}
[data-lw-review]{border:1px solid var(--lw-line);border-top:2px solid var(--lw-accent)}
[data-lw-chip]{font:inherit;font-size:13px}
[data-lw-chip][data-on]{border-color:var(--lw-accent);background:var(--lw-accent);color:var(--lw-ink)}
[data-lw-input],[data-lw-textarea]{width:100%;min-height:48px;padding:12px 14px;border:1px solid var(--lw-line);background:var(--lw-bg);color:var(--lw-fg);font:inherit;font-size:15px;box-sizing:border-box;transition:border-color 0.2s ease}
[data-lw-input]:focus,[data-lw-textarea]:focus{border-color:var(--lw-accent);outline:none}
[data-lw-area-head]:hover [data-lw-area-name]{transform:translateX(8px)}
[data-lw-area-icon]::before,[data-lw-area-icon]::after{content:'';position:absolute;top:50%;left:0;width:100%;height:1.5px;background:var(--lw-accent);transition:transform 0.35s ease}
[data-lw-area-icon]::after{transform:rotate(90deg)}
[data-lw-area][data-open] [data-lw-area-icon]::after{transform:rotate(0deg)}
[data-lw-area][data-open] [data-lw-area-body]{grid-template-rows:1fr}
[data-lw-verdicts] > *{max-width:1240px;margin-left:auto;margin-right:auto}
[data-lw-lawyer]:hover [data-lw-lawyer-quote],[data-lw-lawyer]:focus-visible [data-lw-lawyer-quote]{opacity:1;transform:none}
[data-lw-lawyer]:hover [data-lw-initials],[data-lw-lawyer]:focus-visible [data-lw-initials]{opacity:0;transform:scale(0.9)}
[data-lw-word][data-on]{opacity:1;transform:none;pointer-events:auto}
[data-lw-dot][data-on]{background:var(--lw-accent)}
[data-lw-footer-text],[data-lw-office-text]{margin:0;color:var(--lw-muted);font-size:15px;line-height:1.7}
@container (min-width:560px){[data-lw-util-hours]{display:inline}[data-lw-row]{grid-template-columns:1fr 1fr}[data-lw-verdict-grid]{grid-template-columns:repeat(2,minmax(0,1fr))}[data-lw-footer-bottom]{flex-direction:row;justify-content:space-between}}
@container (min-width:900px){[data-lw-burger]{display:none}[data-lw-links]{position:static;flex-direction:row;align-items:center;gap:30px;padding:0;border:0;background:transparent;opacity:1;pointer-events:auto;transform:none}[data-lw-nav-cta]{margin-top:0}[data-lw-hero]{grid-template-columns:minmax(0,1.35fr) minmax(320px,1fr);gap:clamp(40px,6cqi,96px)}[data-lw-verdict-grid]{grid-template-columns:repeat(4,minmax(0,1fr))}[data-lw-principles]{grid-template-columns:repeat(3,minmax(0,1fr))}[data-lw-lawyers]{grid-template-columns:repeat(4,minmax(0,1fr))}[data-lw-consult]{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);align-items:start;gap:clamp(40px,6cqi,96px)}[data-lw-footer-top]{grid-template-columns:1.4fr 1fr 1fr}}
@keyframes lw-rise{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
@keyframes lw-underline{to{background-size:100% 2px}}
@media (prefers-reduced-motion:reduce){[data-law-template] [data-reveal],[data-lw-hero-copy],[data-lw-review],[data-lw-word]{animation:none;transition:none;transform:none}[data-law-template] [data-reveal]{opacity:1}[data-lw-hero-em]{animation:none;background-size:100% 2px}}
[data-law-template][data-theme='dark'] {--lw-band: #152943; --lw-card: #182b40;}`;

/**
 * LawFirmTemplate — a whole site for a law firm, with sections made only for
 * it: a phone and hours bar, a classic serif navbar, a hero with a quick case
 * review card, practice areas that open one at a time, verdicts that count
 * up, three principles, the lawyers with their admissions, client words that
 * turn on their own, a consultation form and a footer with both offices.
 * Change the words right here to fit your firm. Dark or light theme, one
 * accent colour. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const PRACTICE = [
  {
    name: 'Personal injury',
    text: 'Road accidents, injuries at work and medical negligence. We visit you at home or in hospital and arrange the medical experts.',
    fee: 'No win, no fee',
  },
  {
    name: 'Family law',
    text: 'Divorce, separation, child arrangements and prenups. We try mediation first and keep every meeting calm and private.',
    fee: 'Fixed fee from $450',
  },
  {
    name: 'Employment',
    text: 'Unfair dismissal, discrimination and settlement agreements, for staff and for employers. We reply within one working day.',
    fee: 'Fixed fee from $350',
  },
  {
    name: 'Property',
    text: 'Buying, selling, leases and boundary disputes, with an online tracker so you always know where your case stands.',
    fee: 'Fixed fee from $900',
  },
  {
    name: 'Wills and estates',
    text: 'Wills, power of attorney, probate and trusts. Free storage for your will and home visits when you need them.',
    fee: 'Fixed fee from $280',
  },
];

const VERDICTS = [
  {
    value: 4.2,
    decimals: 1,
    prefix: '$',
    suffix: 'M',
    kind: 'Personal injury',
    text: 'Settlement for a cyclist hit by a delivery truck.',
    year: '2025',
  },
  {
    value: 1.8,
    decimals: 1,
    prefix: '$',
    suffix: 'M',
    kind: 'Medical negligence',
    text: 'Award after a missed diagnosis at a county hospital.',
    year: '2024',
  },
  {
    value: 640,
    decimals: 0,
    prefix: '$',
    suffix: 'K',
    kind: 'Employment',
    text: 'Settlement for a manager dismissed after raising safety concerns.',
    year: '2025',
  },
  {
    value: 94,
    decimals: 0,
    prefix: '',
    suffix: '%',
    kind: 'All cases',
    text: 'Of our cases are settled without going to court.',
    year: 'Since 2015',
  },
];

const PRINCIPLES = [
  {
    mark: 'I',
    title: 'Straight answers',
    text: 'In your first call we tell you honestly whether you have a case, and what it is likely to be worth.',
  },
  {
    mark: 'II',
    title: 'One named lawyer',
    text: 'The partner you meet is the lawyer who runs your case and returns your calls, every time.',
  },
  {
    mark: 'III',
    title: 'Fees in writing',
    text: 'A fixed fee, or no fee at all if we lose an injury claim. Never a bill you did not expect.',
  },
];

const LAWYERS = [
  {
    initials: 'EH',
    name: 'Eleanor Hale',
    role: 'Founding partner',
    area: 'Personal injury',
    bar: 'State Bar, 1994',
    quote: 'I take every case as if it were my own family’s.',
  },
  {
    initials: 'JM',
    name: 'James Mercer',
    role: 'Founding partner',
    area: 'Business disputes',
    bar: 'State Bar, 1996',
    quote: 'Court is the last resort. A good deal is usually the first.',
  },
  {
    initials: 'AO',
    name: 'Amara Osei',
    role: 'Partner',
    area: 'Family law',
    bar: 'State Bar, 2008',
    quote: 'Children come first in every family case I handle.',
  },
  {
    initials: 'LB',
    name: 'Lucas Brandt',
    role: 'Senior associate',
    area: 'Employment',
    bar: 'State Bar, 2014',
    quote: 'Most people only need one clear letter. I write it.',
  },
];

const WORDS = [
  {
    quote:
      'They returned every call within the hour and settled my claim without a day in court. I never once felt like a file number.',
    name: 'Daniel R.',
    case: 'Personal injury client',
  },
  {
    quote:
      'Amara made the hardest year of my life manageable. Clear fees, clear advice and real kindness when I needed it.',
    name: 'Priya S.',
    case: 'Family law client',
  },
  {
    quote: 'Fixed fee, done in three weeks, and the settlement was double what my employer first offered.',
    name: 'Marcus T.',
    case: 'Employment client',
  },
];

const CASE_TYPES = ['Injury', 'Family', 'Employment', 'Property', 'Other'];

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

function Count({ value, decimals, prefix, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const run = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(value);
      let start = -1;
      const tick = (t) => {
        if (start < 0) start = t;
        const p = Math.min(1, Math.max(0, (t - start) / 1600));
        setN(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) return run();
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        run();
        io.disconnect();
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span
      ref={ref}
      className="text-[color:var(--lw-accent)] [font-family:var(--lw-serif)] [font-size:clamp(2.6rem,8cqi,4.2rem)] leading-none tabular-nums"
    >
      {prefix}
      {n.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function LawFirmTemplate({
  brand = 'Hale & Mercer',
  theme = 'dark', // 'dark' | 'light'
  accent = '#D6B477',
  height = '100svh',
  scrollContainer,
  className = '',
}) {
  const root = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState(0);
  const [kind, setKind] = useState(CASE_TYPES[0]);
  const [asked, setAsked] = useState(false);
  const [sent, setSent] = useState(false);
  const [word, setWord] = useState(0);
  const [paused, setPaused] = useState(false);
  useReveal(root);

  useEffect(() => {
    const target = scrollContainer?.current ?? window;
    const read = () => setScrolled((target instanceof Window ? target.scrollY : target.scrollTop) > 24);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [scrollContainer]);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setWord((w) => (w + 1) % WORDS.length), 6000);
    return () => window.clearInterval(id);
  }, [paused]);

  const ask = (e) => {
    e.preventDefault();
    setAsked(true);
  };
  const send = (e) => {
    e.preventDefault();
    setSent(true);
  };
  const go = () => setMenu(false);
  const year = new Date().getFullYear();
  const links = [
    { label: 'Practice areas', href: '#practice' },
    { label: 'Results', href: '#results' },
    { label: 'Our lawyers', href: '#lawyers' },
    { label: 'Offices', href: '#offices' },
  ];

  return (
    <div
      ref={root}
      data-law-template=""
      className={`[container-type:inline-size] relative bg-[var(--lw-bg)] text-[color:var(--lw-fg)] ${className}`}
      data-theme={theme}
      style={{ '--lw-accent': accent }}
    >
      <style>{STYLES}</style>
      <div className="flex items-center justify-center gap-[24px] p-[9px_20px] bg-[var(--lw-accent)] text-[color:var(--lw-ink)] [font-size:13px]">
        <a className="text-inherit no-underline" href="tel:+15550142290">
          Call us 24/7 <strong className="font-bold">(555) 014-2290</strong>
        </a>
        <span data-lw-util-hours="" className="hidden opacity-[0.75]">
          Offices open Mon to Fri, 8 am to 6 pm
        </span>
      </div>

      <header
        data-lw-nav=""
        className="sticky top-[0] z-[20] flex items-center justify-between gap-[20px] p-[18px_clamp(20px,5cqi,56px)] bg-[var(--lw-bg)] [border-bottom:1px_solid_transparent] [transition:padding_0.3s_ease,border-color_0.3s_ease]"
        data-scrolled={scrolled || undefined}
        data-open={menu || undefined}
      >
        <a className="inline-flex items-center gap-[12px] text-inherit no-underline" href="#top">
          <span
            className="grid place-items-center flex-none w-[38px] h-[38px] [border:1px_solid_var(--lw-accent)] text-[color:var(--lw-accent)] [font-family:var(--lw-serif)] [font-size:20px] [transform:rotate(45deg)]"
            aria-hidden="true"
          >
            <span className="[transform:rotate(-45deg)]">{brand.charAt(0)}</span>
          </span>
          <span className="[font-family:var(--lw-serif)] [font-size:21px] tracking-[0.01em]">{brand}</span>
        </a>
        <nav
          data-lw-links=""
          className="absolute top-[100%] left-[0] right-[0] flex flex-col gap-[4px] p-[12px_20px_22px] bg-[var(--lw-bg)] [border-bottom:1px_solid_var(--lw-line)] opacity-[0] pointer-events-none [transform:translateY(-8px)] [transition:opacity_0.25s_ease,transform_0.25s_ease]"
          aria-label="Main"
        >
          {links.map((l) => (
            <a
              key={l.href}
              data-lw-link=""
              className="p-[10px_0] text-[color:var(--lw-muted)] [font-size:15px] no-underline [transition:color_0.2s_ease]"
              href={l.href}
              onClick={go}
            >
              {l.label}
            </a>
          ))}
          <a
            data-lw-nav-cta=""
            className="mt-[8px] p-[12px_18px] [border:1px_solid_var(--lw-accent)] text-[color:var(--lw-accent)] [font-size:14px] font-semibold text-center no-underline [transition:background_0.2s_ease,color_0.2s_ease]"
            href="#consult"
            onClick={go}
          >
            Free case review
          </a>
        </nav>
        <button
          data-lw-burger=""
          className="flex flex-col justify-center gap-[7px] w-[44px] h-[44px] p-[0_10px] [border:1px_solid_var(--lw-line)] bg-transparent cursor-pointer"
          type="button"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          aria-expanded={menu}
          onClick={() => setMenu((m) => !m)}
        >
          <span data-lw-burger-line="" className="block h-[1.5px] bg-[var(--lw-fg)] [transition:transform_0.3s_ease]" />
          <span data-lw-burger-line="" className="block h-[1.5px] bg-[var(--lw-fg)] [transition:transform_0.3s_ease]" />
        </button>
      </header>

      <main>
        <section
          id="top"
          data-lw-hero=""
          className="grid items-center gap-[40px] p-[clamp(40px,7cqi,96px)_clamp(20px,5cqi,56px)] [background:radial-gradient(60%_50%_at_85%_20%,color-mix(in_srgb,var(--lw-accent)_16%,transparent),transparent_70%),var(--lw-bg)]"
          style={{ minHeight: height }}
        >
          <div
            data-lw-hero-copy=""
            className="flex flex-col items-start gap-[22px] max-w-[680px] [animation:lw-rise_1s_cubic-bezier(0.2,0.7,0.2,1)_both]"
          >
            <span
              data-lw-eyebrow=""
              className="inline-flex items-center gap-[12px] text-[color:var(--lw-accent)] [font-size:12px] font-semibold tracking-[0.18em] uppercase"
            >
              Trial lawyers since 1994
            </span>
            <h1 className="m-0 [font-family:var(--lw-serif)] [font-size:clamp(2.4rem,9cqi,5.2rem)] font-normal leading-[1.02] tracking-[-0.02em] [text-wrap:balance]">
              When it matters most, we stand{' '}
              <em
                data-lw-hero-em=""
                className="text-[color:var(--lw-accent)] italic [background:linear-gradient(currentColor,currentColor)_left_92%/0%_2px_no-repeat] [animation:lw-underline_1.2s_0.6s_cubic-bezier(0.6,0,0.2,1)_forwards]"
              >
                beside you.
              </em>
            </h1>
            <p className="max-w-[34em] m-0 text-[color:var(--lw-muted)] [font-size:clamp(1rem,1.6cqi,1.15rem)] leading-[1.6]">
              Straight answers from lawyers who return your calls. Thirty years of winning cases for people and small
              businesses across the county.
            </p>
            <div className="flex flex-wrap gap-[12px]">
              <a
                data-lw-btn=""
                className="inline-flex items-center justify-center min-h-[50px] p-[0_24px] border-0 bg-[var(--lw-accent)] text-[color:var(--lw-ink)] no-underline cursor-pointer [transition:filter_0.2s_ease,transform_0.2s_ease]"
                href="#consult"
              >
                Book a free consultation
              </a>
              <a
                data-lw-ghost=""
                className="inline-flex items-center min-h-[50px] p-[0_22px] [border:1px_solid_var(--lw-line)] text-inherit [font-size:15px] no-underline [transition:border-color_0.2s_ease]"
                href="#results"
              >
                See our results
              </a>
            </div>
            <ul className="flex flex-wrap gap-[10px_28px] m-[8px_0_0] p-[18px_0_0] [border-top:1px_solid_var(--lw-line)] list-none text-[color:var(--lw-muted)] [font-size:14px]">
              <li>
                <strong className="text-[color:var(--lw-fg)] font-semibold">4.9 / 5</strong> from 600+ client reviews
              </li>
              <li>
                <strong className="text-[color:var(--lw-fg)] font-semibold">No fee</strong> unless we win your injury
                claim
              </li>
            </ul>
          </div>

          <form
            data-lw-review=""
            className="flex flex-col gap-[14px] p-[clamp(22px,3cqi,32px)] bg-[var(--lw-card)] [animation:lw-rise_1s_0.2s_cubic-bezier(0.2,0.7,0.2,1)_both]"
            onSubmit={ask}
          >
            {asked ? (
              <div
                className="flex flex-col items-start gap-[10px] p-[12px_0] [animation:lw-rise_0.6s_ease_both]"
                role="status"
              >
                <span
                  className="grid place-items-center w-[44px] h-[44px] rounded-full bg-[var(--lw-accent)] text-[color:var(--lw-ink)] [font-size:20px]"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <strong className="[font-family:var(--lw-serif)] [font-size:26px] font-normal">Thank you.</strong>
                <p className="m-0 text-[color:var(--lw-muted)] [font-size:13px] leading-[1.5]">
                  A lawyer will call you back within the hour, in office hours.
                </p>
              </div>
            ) : (
              <>
                <span className="text-[color:var(--lw-accent)] [font-size:12px] font-semibold tracking-[0.16em] uppercase">
                  Free case review
                </span>
                <strong className="[font-family:var(--lw-serif)] [font-size:26px] font-normal">What happened?</strong>
                <div className="flex flex-wrap gap-[8px]" role="radiogroup" aria-label="Type of case">
                  {CASE_TYPES.map((c) => (
                    <button
                      key={c}
                      data-lw-chip=""
                      className="p-[8px_14px] [border:1px_solid_var(--lw-line)] rounded-full bg-transparent text-[color:var(--lw-muted)] cursor-pointer [transition:background_0.2s_ease,color_0.2s_ease,border-color_0.2s_ease]"
                      type="button"
                      role="radio"
                      aria-checked={kind === c}
                      data-on={kind === c || undefined}
                      onClick={() => setKind(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <input data-lw-input="" name="name" placeholder="Your name" required autoComplete="name" />
                <input
                  data-lw-input=""
                  name="phone"
                  type="tel"
                  placeholder="Phone number"
                  required
                  autoComplete="tel"
                />
                <button
                  data-lw-btn=""
                  className="inline-flex items-center justify-center min-h-[50px] p-[0_24px] border-0 bg-[var(--lw-accent)] text-[color:var(--lw-ink)] no-underline cursor-pointer [transition:filter_0.2s_ease,transform_0.2s_ease]"
                  type="submit"
                >
                  Request a call back
                </button>
                <span className="m-0 text-[color:var(--lw-muted)] [font-size:13px] leading-[1.5]">
                  Confidential. No obligation.
                </span>
              </>
            )}
          </form>
        </section>

        <section id="practice" className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">
          <div className="flex flex-col gap-[16px] max-w-[760px] mb-[clamp(32px,5cqi,56px)]" data-reveal="">
            <span
              data-lw-eyebrow=""
              className="inline-flex items-center gap-[12px] text-[color:var(--lw-accent)] [font-size:12px] font-semibold tracking-[0.18em] uppercase"
            >
              Practice areas
            </span>
            <h2 className="m-0 [font-family:var(--lw-serif)] [font-size:clamp(1.9rem,6cqi,3.4rem)] font-normal leading-[1.08] tracking-[-0.015em] [text-wrap:balance]">
              Five areas of law, one team that knows your case.
            </h2>
          </div>
          <ol className="m-0 p-0 [border-top:1px_solid_var(--lw-line)] list-none">
            {PRACTICE.map((p, i) => (
              <li
                key={p.name}
                data-lw-area=""
                className="[border-bottom:1px_solid_var(--lw-line)]"
                data-open={open === i || undefined}
                data-reveal=""
              >
                <button
                  data-lw-area-head=""
                  className="flex items-center gap-[clamp(14px,3cqi,36px)] w-full p-[clamp(20px,3cqi,30px)_0] border-0 bg-transparent text-inherit [font:inherit] text-left cursor-pointer"
                  type="button"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  <span className="flex-none text-[color:var(--lw-accent)] [font-family:var(--lw-serif)] [font-size:15px] italic">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    data-lw-area-name=""
                    className="flex-1 [font-family:var(--lw-serif)] [font-size:clamp(1.35rem,4.4cqi,2.4rem)] leading-[1.1] [transition:transform_0.4s_cubic-bezier(0.2,0.7,0.2,1)]"
                  >
                    {p.name}
                  </span>
                  <span data-lw-area-icon="" className="relative flex-none w-[18px] h-[18px]" aria-hidden="true" />
                </button>
                <div
                  data-lw-area-body=""
                  className="grid grid-rows-[0fr] [transition:grid-template-rows_0.45s_cubic-bezier(0.2,0.7,0.2,1)]"
                >
                  <div className="flex flex-col items-start gap-[14px] overflow-hidden pl-[clamp(30px,6cqi,72px)]">
                    <p className="max-w-[40em] m-0 text-[color:var(--lw-muted)] [font-size:16px] leading-[1.6]">
                      {p.text}
                    </p>
                    <span className="mb-[26px] p-[6px_12px] [border:1px_solid_var(--lw-accent)] text-[color:var(--lw-accent)] [font-size:13px] font-semibold">
                      {p.fee}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="results"
          data-lw-verdicts=""
          className="p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)] bg-[var(--lw-band)]"
        >
          <div className="flex flex-col gap-[16px] max-w-[760px] mb-[clamp(32px,5cqi,56px)]" data-reveal="">
            <span
              data-lw-eyebrow=""
              className="inline-flex items-center gap-[12px] text-[color:var(--lw-accent)] [font-size:12px] font-semibold tracking-[0.18em] uppercase"
            >
              Results
            </span>
            <h2 className="m-0 [font-family:var(--lw-serif)] [font-size:clamp(1.9rem,6cqi,3.4rem)] font-normal leading-[1.08] tracking-[-0.015em] [text-wrap:balance]">
              Thirty years of standing our ground.
            </h2>
          </div>
          <div data-lw-verdict-grid="" className="grid gap-[1px] bg-[var(--lw-line)] [border:1px_solid_var(--lw-line)]">
            {VERDICTS.map((v) => (
              <article
                key={v.kind}
                className="flex flex-col gap-[10px] p-[clamp(24px,3cqi,36px)] bg-[var(--lw-band)]"
                data-reveal=""
              >
                <Count value={v.value} decimals={v.decimals} prefix={v.prefix} suffix={v.suffix} />
                <span className="[font-size:12px] font-semibold tracking-[0.14em] uppercase">{v.kind}</span>
                <p className="m-0 text-[color:var(--lw-muted)] [font-size:15px] leading-[1.55]">{v.text}</p>
                <span className="mt-[auto] text-[color:var(--lw-muted)] [font-family:var(--lw-serif)] [font-size:14px] italic">
                  {v.year}
                </span>
              </article>
            ))}
          </div>
          <p className="mt-[18px] text-[color:var(--lw-muted)] [font-size:12px]">
            Past results do not guarantee a similar outcome in your case.
          </p>
        </section>

        <section className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">
          <div data-lw-principles="" className="grid gap-[clamp(32px,5cqi,56px)]">
            {PRINCIPLES.map((p) => (
              <div
                key={p.mark}
                className="flex flex-col gap-[12px] pt-[24px] [border-top:1px_solid_var(--lw-accent)]"
                data-reveal=""
              >
                <span className="text-[color:var(--lw-accent)] [font-family:var(--lw-serif)] [font-size:40px] leading-none">
                  {p.mark}
                </span>
                <h3 className="m-0 [font-family:var(--lw-serif)] [font-size:26px] font-normal">{p.title}</h3>
                <p className="m-0 text-[color:var(--lw-muted)] [font-size:16px] leading-[1.6]">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="lawyers" className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">
          <div className="flex flex-col gap-[16px] max-w-[760px] mb-[clamp(32px,5cqi,56px)]" data-reveal="">
            <span
              data-lw-eyebrow=""
              className="inline-flex items-center gap-[12px] text-[color:var(--lw-accent)] [font-size:12px] font-semibold tracking-[0.18em] uppercase"
            >
              Our lawyers
            </span>
            <h2 className="m-0 [font-family:var(--lw-serif)] [font-size:clamp(1.9rem,6cqi,3.4rem)] font-normal leading-[1.08] tracking-[-0.015em] [text-wrap:balance]">
              The people who will take your call.
            </h2>
          </div>
          <div data-lw-lawyers="" className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[clamp(14px,2.5cqi,28px)]">
            {LAWYERS.map((l) => (
              <article
                key={l.name}
                data-lw-lawyer=""
                className="flex flex-col gap-[4px] outline-none"
                data-reveal=""
                tabIndex={0}
              >
                <div className="relative grid place-items-center aspect-[4/5] mb-[12px] overflow-hidden [background:linear-gradient(160deg,color-mix(in_srgb,var(--lw-accent)_28%,transparent),transparent_60%),var(--lw-card)] [border:1px_solid_var(--lw-line)]">
                  <span
                    data-lw-initials=""
                    className="[font-family:var(--lw-serif)] [font-size:clamp(2.4rem,8cqi,4.4rem)] text-[color:var(--lw-accent)] [transition:opacity_0.4s_ease,transform_0.5s_cubic-bezier(0.2,0.7,0.2,1)]"
                    aria-hidden="true"
                  >
                    {l.initials}
                  </span>
                  <p
                    data-lw-lawyer-quote=""
                    className="absolute inset-0 flex items-end m-0 p-[18px] [background:linear-gradient(to_top,var(--lw-accent),color-mix(in_srgb,var(--lw-accent)_70%,transparent))] text-[color:var(--lw-ink)] [font-family:var(--lw-serif)] [font-size:clamp(15px,2cqi,19px)] leading-[1.35] opacity-[0] [transform:translateY(12px)] [transition:opacity_0.4s_ease,transform_0.4s_ease]"
                  >
                    “{l.quote}”
                  </p>
                </div>
                <strong className="[font-family:var(--lw-serif)] [font-size:20px] font-normal">{l.name}</strong>
                <span className="text-[color:var(--lw-muted)] [font-size:14px]">
                  {l.role}, {l.area}
                </span>
                <span className="text-[color:var(--lw-accent)] [font-size:12px] tracking-[0.08em]">{l.bar}</span>
              </article>
            ))}
          </div>
        </section>

        <section
          className="relative flex flex-col items-center gap-[28px] p-[clamp(72px,10cqi,130px)_clamp(20px,5cqi,56px)] [border-top:1px_solid_var(--lw-line)] [border-bottom:1px_solid_var(--lw-line)] text-center"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
        >
          <span
            className="text-[color:var(--lw-accent)] [font-family:var(--lw-serif)] [font-size:96px] leading-[0.6]"
            aria-hidden="true"
          >
            “
          </span>
          <div className="grid max-w-[900px]" aria-live="polite">
            {WORDS.map((w, i) => (
              <figure
                key={w.name}
                data-lw-word=""
                className="[grid-area:1/1] m-0 opacity-[0] [transform:translateY(14px)] [transition:opacity_0.7s_ease,transform_0.7s_ease] pointer-events-none"
                data-on={word === i || undefined}
                aria-hidden={word !== i}
              >
                <blockquote className="m-[0_0_22px] [font-family:var(--lw-serif)] [font-size:clamp(1.4rem,4.2cqi,2.4rem)] leading-[1.3]">
                  {w.quote}
                </blockquote>
                <figcaption className="text-[color:var(--lw-muted)] [font-size:14px]">
                  <strong className="text-[color:var(--lw-fg)] font-semibold">{w.name}</strong> · {w.case}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="flex gap-[10px]">
            {WORDS.map((w, i) => (
              <button
                key={w.name}
                data-lw-dot=""
                className="w-[30px] h-[3px] p-0 border-0 bg-[var(--lw-line)] cursor-pointer [transition:background_0.3s_ease]"
                type="button"
                aria-label={`Show review ${i + 1}`}
                data-on={word === i || undefined}
                onClick={() => setWord(i)}
              />
            ))}
          </div>
        </section>

        <section
          id="consult"
          data-lw-consult=""
          className="grid gap-[36px] max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]"
        >
          <div className="flex flex-col gap-[16px]" data-reveal="">
            <span
              data-lw-eyebrow=""
              className="inline-flex items-center gap-[12px] text-[color:var(--lw-accent)] [font-size:12px] font-semibold tracking-[0.18em] uppercase"
            >
              Free consultation
            </span>
            <h2 className="m-0 [font-family:var(--lw-serif)] [font-size:clamp(1.9rem,6cqi,3.4rem)] font-normal leading-[1.08] tracking-[-0.015em] [text-wrap:balance]">
              Tell us what happened. We will tell you where you stand.
            </h2>
            <p className="max-w-[32em] m-0 text-[color:var(--lw-muted)] [font-size:16px] leading-[1.6]">
              Thirty minutes with a partner, by phone or in person, at no cost. Everything you say stays confidential.
            </p>
          </div>
          <form
            className="flex flex-col gap-[14px] p-[clamp(22px,3cqi,34px)] [border:1px_solid_var(--lw-line)] bg-[var(--lw-card)]"
            onSubmit={send}
            data-reveal=""
          >
            {sent ? (
              <div
                className="flex flex-col items-start gap-[10px] p-[12px_0] [animation:lw-rise_0.6s_ease_both]"
                role="status"
              >
                <span
                  className="grid place-items-center w-[44px] h-[44px] rounded-full bg-[var(--lw-accent)] text-[color:var(--lw-ink)] [font-size:20px]"
                  aria-hidden="true"
                >
                  ✓
                </span>
                <strong className="[font-family:var(--lw-serif)] [font-size:26px] font-normal">
                  Your message is with us.
                </strong>
                <p className="m-0 text-[color:var(--lw-muted)] [font-size:13px] leading-[1.5]">
                  We will reply within one working day.
                </p>
              </div>
            ) : (
              <>
                <div data-lw-row="" className="grid gap-[14px]">
                  <input data-lw-input="" name="name" placeholder="Full name" required autoComplete="name" />
                  <input data-lw-input="" name="email" type="email" placeholder="Email" required autoComplete="email" />
                </div>
                <textarea
                  data-lw-textarea=""
                  className="resize-y"
                  name="message"
                  rows={4}
                  placeholder="A few lines about your situation"
                  required
                />
                <button
                  data-lw-btn=""
                  className="inline-flex items-center justify-center min-h-[50px] p-[0_24px] border-0 bg-[var(--lw-accent)] text-[color:var(--lw-ink)] no-underline cursor-pointer [transition:filter_0.2s_ease,transform_0.2s_ease]"
                  type="submit"
                >
                  Send to a lawyer
                </button>
              </>
            )}
          </form>
        </section>
      </main>

      <footer
        id="offices"
        className="p-[clamp(56px,8cqi,96px)_clamp(20px,5cqi,56px)_28px] bg-[var(--lw-band)] [border-top:1px_solid_var(--lw-accent)]"
      >
        <div
          data-lw-footer-top=""
          className="grid gap-[36px] max-w-[1240px] mx-auto pb-[40px] [border-bottom:1px_solid_var(--lw-line)]"
        >
          <div className="flex flex-col items-start gap-[16px]">
            <span
              className="grid place-items-center flex-none w-[38px] h-[38px] [border:1px_solid_var(--lw-accent)] text-[color:var(--lw-accent)] [font-family:var(--lw-serif)] [font-size:20px] [transform:rotate(45deg)]"
              aria-hidden="true"
            >
              <span className="[transform:rotate(-45deg)]">{brand.charAt(0)}</span>
            </span>
            <strong className="[font-family:var(--lw-serif)] [font-size:clamp(2rem,6cqi,3rem)] font-normal leading-none">
              {brand}
            </strong>
            <p data-lw-footer-text="">Attorneys at law. Serving the county since 1994.</p>
          </div>
          <div className="flex flex-col gap-[12px]">
            <span
              data-lw-eyebrow=""
              className="inline-flex items-center gap-[12px] text-[color:var(--lw-accent)] [font-size:12px] font-semibold tracking-[0.18em] uppercase"
            >
              Downtown office
            </span>
            <p data-lw-office-text="">
              210 Court Street, Suite 400
              <br />
              Mon to Fri, 8 am to 6 pm
            </p>
          </div>
          <div className="flex flex-col gap-[12px]">
            <span
              data-lw-eyebrow=""
              className="inline-flex items-center gap-[12px] text-[color:var(--lw-accent)] [font-size:12px] font-semibold tracking-[0.18em] uppercase"
            >
              Riverside office
            </span>
            <p data-lw-office-text="">
              48 Mill Lane
              <br />
              Mon to Thu, 9 am to 5 pm
            </p>
          </div>
        </div>
        <div data-lw-footer-bottom="" className="flex flex-col gap-[8px] max-w-[1240px] mx-auto pt-[22px]">
          <span className="text-[color:var(--lw-muted)] [font-size:12px]">
            © {year} {brand}. All rights reserved.
          </span>
          <span className="text-[color:var(--lw-muted)] [font-size:12px]">
            This site is general information, not legal advice.
          </span>
        </div>
      </footer>
    </div>
  );
}
