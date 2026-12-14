import { useEffect, useMemo, useRef, useState } from 'react';

const STYLES = `[data-dental-template]{--dt-bg:#f4f8f7;--dt-band:#e8f1ee;--dt-fg:#10211d;--dt-muted:rgba(16,33,29,0.64);--dt-line:rgba(16,33,29,0.1);--dt-card:#ffffff;--dt-ink:#0d1a17;--dt-soft:color-mix(in srgb,var(--dt-accent) 22%,var(--dt-card));font-family:ui-rounded,'SF Pro Rounded',ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif}
[data-dental-template][data-theme='dark']{--dt-bg:#0e1514;--dt-band:#131c1b;--dt-fg:#e7f1ee;--dt-muted:rgba(231,241,238,0.64);--dt-line:rgba(231,241,238,0.12);--dt-card:#172221;--dt-soft:color-mix(in srgb,var(--dt-accent) 18%,var(--dt-card))}
[data-dental-template] [data-reveal]{opacity:0;transform:translateY(22px) scale(0.98);transition:opacity 0.7s ease,transform 0.7s cubic-bezier(0.2,0.8,0.2,1)}
[data-dental-template] [data-reveal][data-shown]{opacity:1;transform:none}
[data-dt-nav][data-scrolled] [data-dt-bar]{box-shadow:0 12px 32px -18px rgba(13,26,23,0.35)}
[data-dt-nav][data-open] [data-dt-links]{opacity:1;pointer-events:auto;transform:none}
[data-dt-link]:hover{background:var(--dt-soft);color:var(--dt-fg)}
[data-dt-pulse]::after{content:'';position:absolute;inset:0;border-radius:50%;background:#e5484d;animation:dt-ping 1.6s ease-out infinite}
[data-dt-nav][data-open] [data-dt-burger-line]:first-child{transform:translateY(3.5px) rotate(45deg)}
[data-dt-nav][data-open] [data-dt-burger-line]:last-child{transform:translateY(-3.5px) rotate(-45deg)}
[data-dt-btn]{font:inherit;font-size:15px;font-weight:700}
[data-dt-btn]:hover{transform:translateY(-2px)}
[data-dt-btn]:disabled{opacity:0.5;cursor:default;transform:none}
[data-dt-blob]:nth-child(1){top:-10%;left:-10%}
[data-dt-blob]:nth-child(2){right:-15%;bottom:-10%;background:#f6f1e7;animation-duration:18s}
[data-dt-blob]:nth-child(3){top:30%;left:30%;width:40%;background:color-mix(in srgb,var(--dt-accent) 50%,#7aa7ff);animation-duration:11s}
[data-dt-tab]{font:inherit;font-size:14px;font-weight:600}
[data-dt-tab][data-on]{background:var(--dt-accent);color:var(--dt-ink)}
[data-dt-card]:hover{transform:translateY(-4px)}
[data-dt-visit] > *{max-width:1200px;margin-left:auto;margin-right:auto}
[data-dt-steps][data-shown] [data-dt-step]{opacity:1;transform:none}
[data-dt-day][data-on]{border-color:var(--dt-accent);background:var(--dt-soft)}
[data-dt-time-btn]{font:inherit;font-size:14px;font-weight:600}
[data-dt-time-btn][data-on]{border-color:var(--dt-fg);background:var(--dt-fg);color:var(--dt-bg)}
[data-dt-time-btn]:disabled{opacity:0.35;text-decoration:line-through;cursor:not-allowed}
[data-dt-input]{font:inherit;font-size:15px}
[data-dt-input]:focus{border-color:var(--dt-accent);outline:none}
[data-dt-person]:hover [data-dt-avatar]{transform:translateY(-6px) rotate(-6deg)}
[data-dt-summary] [data-dt-muted]{color:inherit;opacity:0.7}
[data-dt-summary][data-shown] [data-dt-bar-fill]{width:var(--dt-share)}
[data-dt-status][data-open]{background:var(--dt-soft)}
[data-dt-status][data-open] [data-dt-status-dot]{background:#2fa36b;box-shadow:0 0 0 4px rgba(47,163,107,0.2)}
[data-dt-week-row][data-today]{background:var(--dt-accent);color:var(--dt-ink);font-weight:700}
[data-dt-footer] [data-dt-muted]{color:inherit;opacity:0.65}
[data-dt-footer-link]:hover{opacity:1}
@container (min-width:600px){[data-dt-sos]{display:inline-flex}[data-dt-cards],[data-dt-quotes]{grid-template-columns:repeat(3,minmax(0,1fr))}[data-dt-fields]{grid-template-columns:1fr 1fr}[data-dt-times]{grid-template-columns:repeat(6,minmax(0,1fr))}[data-dt-footer-grid]{grid-template-columns:repeat(3,minmax(0,1fr))}[data-dt-footer-cta]{flex-direction:row;align-items:center;justify-content:space-between}}
@container (min-width:900px){[data-dt-burger]{display:none}[data-dt-links]{position:static;flex-direction:row;padding:0;border:0;background:transparent;opacity:1;pointer-events:auto;transform:none}[data-dt-link]{padding:8px 12px;font-size:14px}[data-dt-hero]{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr)}[data-dt-media]{min-height:520px}[data-dt-steps]{grid-template-columns:repeat(4,minmax(0,1fr))}[data-dt-steps]::before{content:'';position:absolute;top:24px;left:24px;right:24px;height:2px;background:var(--dt-line)}[data-dt-steps]::after{content:'';position:absolute;top:24px;left:24px;right:24px;height:2px;background:var(--dt-accent);transform:scaleX(0);transform-origin:left;transition:transform 1.4s 0.2s cubic-bezier(0.2,0.8,0.2,1)}[data-dt-steps][data-shown]::after{transform:scaleX(1)}[data-dt-step]{z-index:1;grid-template-columns:1fr;gap:12px}[data-dt-step-num]{grid-row:auto}[data-dt-booking]{grid-template-columns:minmax(0,0.8fr) minmax(0,1.2fr);align-items:start;gap:48px}[data-dt-team]{grid-template-columns:repeat(4,minmax(0,1fr))}[data-dt-reviews]{grid-template-columns:minmax(260px,0.8fr) minmax(0,2.2fr)}[data-dt-hours]{grid-template-columns:1fr 1fr;align-items:start}}
@keyframes dt-pop{from{opacity:0;transform:translateY(20px) scale(0.97)}to{opacity:1;transform:none}}
@keyframes dt-drift{to{transform:translate(18%,12%) scale(1.15)}}
@keyframes dt-float{50%{transform:translateY(-6px)}}
@keyframes dt-ping{to{transform:scale(2.6);opacity:0}}
@media (prefers-reduced-motion:reduce){[data-dental-template] *,[data-dental-template] [data-reveal]{animation:none !important;transition:none !important}[data-dental-template] [data-reveal],[data-dt-step]{opacity:1;transform:none}[data-dt-bar-fill]{width:var(--dt-share)}}`;

/**
 * DentalClinicTemplate — a whole site for a dental clinic, with sections made
 * only for it: a floating rounded navbar with an emergency line, a hero with a
 * video (or soft moving light) and the next free slot, treatments in tabs
 * with prices, a first visit timeline, a day and time booking picker, the
 * dentists, a rating summary with reviews, accepted insurance, opening hours
 * that show whether the clinic is open now, and a rounded footer. Change the
 * words right here to fit your clinic. Dark or light theme, one accent colour.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */

const TREATMENTS = {
  General: [
    {
      name: 'Check-up and clean',
      text: 'A full exam, X-rays when needed and a gentle hygienist clean.',
      price: '$95',
      time: '45 min',
    },
    { name: 'White fillings', text: 'Tooth-coloured fillings that match your smile.', price: '$140', time: '30 min' },
    { name: 'Root canal', text: 'Calm, numbed treatment that saves the tooth.', price: '$690', time: '90 min' },
  ],
  Cosmetic: [
    { name: 'Teeth whitening', text: 'Custom trays and a whiter smile in two weeks.', price: '$390', time: '2 visits' },
    {
      name: 'Clear aligners',
      text: 'Straighter teeth with nearly invisible aligners.',
      price: '$2,900',
      time: '6 to 12 months',
    },
    { name: 'Veneers', text: 'Thin porcelain shells, shaped by hand for you.', price: '$850', time: 'per tooth' },
  ],
  Children: [
    { name: 'First visit', text: 'A fun ride in the chair and a count of every tooth.', price: 'Free', time: '20 min' },
    {
      name: 'Fissure sealants',
      text: 'A clear coat that keeps back teeth safe from decay.',
      price: '$45',
      time: 'per tooth',
    },
    { name: 'Kids check-up', text: 'Exam, clean and a sticker on the way out.', price: '$60', time: '30 min' },
  ],
};

const STEPS = [
  { title: 'Book online', text: 'Pick a time that suits you. It takes one minute.' },
  { title: 'A warm welcome', text: 'Coffee, Wi-Fi and a short chat about what worries you.' },
  { title: 'Your check-up', text: 'A full exam with photos so you see what we see.' },
  { title: 'A clear plan', text: 'Options and prices in writing before any treatment.' },
];

const TIMES = ['9:00', '10:20', '11:40', '1:30', '2:50', '4:10'];

const DENTISTS = [
  { initials: 'SL', name: 'Dr Sara Lind', role: 'Principal dentist', note: 'Nervous patients' },
  { initials: 'RK', name: 'Dr Ravi Kumar', role: 'Implant dentist', note: 'Implants and crowns' },
  { initials: 'MO', name: 'Dr Mia Okafor', role: 'Orthodontist', note: 'Clear aligners' },
  { initials: 'TB', name: 'Tom Byrne', role: 'Hygienist', note: 'Deep cleans' },
];

const STARS = [
  { stars: 5, share: 88 },
  { stars: 4, share: 9 },
  { stars: 3, share: 2 },
  { stars: 2, share: 1 },
  { stars: 1, share: 0 },
];

const REVIEWS = [
  {
    text: 'I have been scared of dentists for twenty years. Dr Lind was so patient that I actually booked my next visit on the way out.',
    name: 'Hannah W.',
  },
  {
    text: 'Clear prices before anything started, and my kids now ask when they can go back. That says it all.',
    name: 'Carlos M.',
  },
  {
    text: 'Booked online at 8 am with toothache and was out of pain by lunch. Friendly, quick and spotless.',
    name: 'Grace P.',
  },
];

const INSURERS = ['Delta Dental', 'Cigna', 'MetLife', 'Aetna', 'Guardian', 'Humana', 'United Concordia'];

const HOURS = [
  { day: 'Sunday', open: null, close: null },
  { day: 'Monday', open: 8, close: 18 },
  { day: 'Tuesday', open: 8, close: 18 },
  { day: 'Wednesday', open: 8, close: 20 },
  { day: 'Thursday', open: 8, close: 18 },
  { day: 'Friday', open: 8, close: 16 },
  { day: 'Saturday', open: 9, close: 13 },
];

const hour = (h) => `${h > 12 ? h - 12 : h} ${h >= 12 ? 'pm' : 'am'}`;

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

export default function DentalClinicTemplate({
  brand = 'Brightside Dental',
  theme = 'light', // 'dark' | 'light'
  accent = '#8CC7B5',
  video = '',
  height = '100svh',
  scrollContainer,
  className = '',
}) {
  const root = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [tab, setTab] = useState('General');
  const [day, setDay] = useState(0);
  const [time, setTime] = useState('');
  const [booked, setBooked] = useState(false);
  const [now, setNow] = useState(null);
  useReveal(root);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 60000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const target = scrollContainer?.current ?? window;
    const read = () => setScrolled((target instanceof Window ? target.scrollY : target.scrollTop) > 24);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [scrollContainer]);

  // the next five days the clinic is open, starting today
  const days = useMemo(() => {
    const out = [];
    const d = new Date(now ?? Date.UTC(2026, 0, 5));
    while (out.length < 5) {
      if (HOURS[d.getDay()].open !== null) {
        out.push({
          label:
            out.length === 0 && now && d.toDateString() === now.toDateString()
              ? 'Today'
              : d.toLocaleDateString('en-US', { weekday: 'short' }),
          date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        });
      }
      d.setDate(d.getDate() + 1);
    }
    return out;
  }, [now]);

  const today = now ? now.getDay() : -1;
  const h = now ? now.getHours() + now.getMinutes() / 60 : -1;
  const slot = HOURS[today];
  const isOpen = !!slot && slot.open !== null && slot.close !== null && h >= slot.open && h < slot.close;

  const book = (e) => {
    e.preventDefault();
    if (time) setBooked(true);
  };
  const go = () => setMenu(false);
  const year = new Date().getFullYear();
  const links = [
    { label: 'Treatments', href: '#treatments' },
    { label: 'Your first visit', href: '#visit' },
    { label: 'Our team', href: '#team' },
    { label: 'Hours', href: '#hours' },
  ];

  return (
    <div
      ref={root}
      data-dental-template=""
      className={`[container-type:inline-size] relative bg-[var(--dt-bg)] text-[color:var(--dt-fg)] ${className}`}
      data-theme={theme}
      style={{ '--dt-accent': accent }}
    >
      <style>{STYLES}</style>
      <header
        data-dt-nav=""
        className="sticky top-[0] z-[20] p-[14px_clamp(12px,3cqi,32px)_0]"
        data-scrolled={scrolled || undefined}
        data-open={menu || undefined}
      >
        <div
          data-dt-bar=""
          className="relative flex items-center justify-between gap-[16px] max-w-[1200px] mx-auto p-[8px_8px_8px_18px] [border:1px_solid_var(--dt-line)] rounded-full [background:color-mix(in_srgb,var(--dt-card)_88%,transparent)] [backdrop-filter:blur(14px)] [transition:box-shadow_0.3s_ease]"
        >
          <a className="inline-flex items-center gap-[10px] text-inherit no-underline" href="#top">
            <span
              className="grid place-items-center w-[34px] h-[34px] rounded-[12px] bg-[var(--dt-accent)]"
              aria-hidden="true"
            >
              <svg className="w-[18px] h-[18px] [fill:var(--dt-ink)]" viewBox="0 0 24 24">
                <path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7.5.4 2.5 1 6 2.5 6s1.5-4 2.5-6c.5-1 1.5-1 2 0 1 2 1 6 2.5 6s2.1-3.5 2.5-6c.5-3 2-4.5 2-7.5C21 5 19.5 3 17 3c-2 0-3 1.2-5 1.2S9 3 7 3z" />
              </svg>
            </span>
            <span className="[font-size:17px] font-bold tracking-[-0.02em]">{brand}</span>
          </a>
          <nav
            data-dt-links=""
            className="absolute top-[calc(100%_+_8px)] left-[0] right-[0] flex flex-col p-[10px] [border:1px_solid_var(--dt-line)] rounded-[24px] bg-[var(--dt-card)] opacity-[0] pointer-events-none [transform:translateY(-6px)_scale(0.98)] [transition:opacity_0.25s_ease,transform_0.25s_ease]"
            aria-label="Main"
          >
            {links.map((l) => (
              <a
                key={l.href}
                data-dt-link=""
                className="p-[12px_14px] rounded-[14px] text-[color:var(--dt-muted)] [font-size:15px] font-medium no-underline [transition:background_0.2s_ease,color_0.2s_ease]"
                href={l.href}
                onClick={go}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-[8px]">
            <a
              data-dt-sos=""
              className="hidden items-center gap-[8px] p-[0_14px] h-[40px] rounded-full bg-[var(--dt-soft)] text-inherit [font-size:13px] font-semibold no-underline"
              href="tel:+15550104477"
            >
              <span
                data-dt-pulse=""
                className="relative w-[8px] h-[8px] rounded-full bg-[#e5484d]"
                aria-hidden="true"
              />
              Toothache? Call now
            </a>
            <a
              className="inline-flex items-center h-[40px] p-[0_18px] rounded-full bg-[var(--dt-fg)] text-[color:var(--dt-bg)] [font-size:14px] font-semibold no-underline"
              href="#book"
              onClick={go}
            >
              Book
            </a>
            <button
              data-dt-burger=""
              className="flex flex-col justify-center gap-[5px] w-[40px] h-[40px] p-[0_11px] border-0 rounded-full bg-[var(--dt-soft)] cursor-pointer"
              type="button"
              aria-label={menu ? 'Close menu' : 'Open menu'}
              aria-expanded={menu}
              onClick={() => setMenu((m) => !m)}
            >
              <span
                data-dt-burger-line=""
                className="block h-[2px] rounded-[2px] bg-[var(--dt-fg)] [transition:transform_0.3s_ease]"
              />
              <span
                data-dt-burger-line=""
                className="block h-[2px] rounded-[2px] bg-[var(--dt-fg)] [transition:transform_0.3s_ease]"
              />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section
          id="top"
          data-dt-hero=""
          className="grid items-center gap-[32px] max-w-[1200px] mx-auto p-[clamp(36px,6cqi,80px)_clamp(16px,4cqi,40px)_clamp(40px,6cqi,72px)] [box-sizing:border-box]"
          style={{ minHeight: height }}
        >
          <div className="flex flex-col items-start gap-[20px] [animation:dt-pop_0.9s_cubic-bezier(0.2,0.8,0.2,1)_both]">
            <span className="inline-flex items-center gap-[8px] p-[7px_14px] rounded-full bg-[var(--dt-soft)] [font-size:13px] font-semibold">
              <span
                className="w-[8px] h-[8px] rounded-full bg-[var(--dt-accent)] [box-shadow:0_0_0_4px_color-mix(in_srgb,var(--dt-accent)_35%,transparent)]"
                aria-hidden="true"
              />
              New patients welcome
            </span>
            <h1 className="m-0 [font-size:clamp(2.5rem,9.5cqi,5.4rem)] font-bold leading-[0.98] tracking-[-0.045em] [text-wrap:balance]">
              Healthy smiles,{' '}
              <span className="[color:color-mix(in_srgb,var(--dt-accent)_70%,var(--dt-fg))]">gentle hands.</span>
            </h1>
            <p className="max-w-[30em] m-0 text-[color:var(--dt-muted)] [font-size:clamp(1rem,1.6cqi,1.15rem)] leading-[1.6]">
              Family dentistry with clear prices, evening hours and a team that is known for being kind to nervous
              patients.
            </p>
            <div className="flex flex-wrap gap-[10px]">
              <a
                data-dt-btn=""
                className="inline-flex items-center justify-center min-h-[50px] p-[0_24px] border-0 rounded-full bg-[var(--dt-accent)] text-[color:var(--dt-ink)] no-underline cursor-pointer [transition:transform_0.2s_ease,opacity_0.2s_ease]"
                href="#book"
              >
                Book a check-up
              </a>
              <a
                className="inline-flex items-center min-h-[50px] p-[0_22px] rounded-full bg-[var(--dt-card)] [border:1px_solid_var(--dt-line)] text-inherit [font-size:15px] font-semibold no-underline"
                href="#treatments"
              >
                See prices
              </a>
            </div>
            <div className="flex items-center gap-[10px]">
              <span className="text-[#f2b53c] [font-size:15px] tracking-[2px]" aria-hidden="true">
                ★★★★★
              </span>
              <span className="text-[color:var(--dt-muted)] [font-size:14px]">
                <strong className="text-[color:var(--dt-fg)]">4.9</strong> from 1,240 reviews
              </span>
            </div>
          </div>
          <div
            data-dt-media=""
            className="relative min-h-[340px] h-full rounded-[32px] overflow-hidden bg-[var(--dt-soft)] [animation:dt-pop_0.9s_0.15s_cubic-bezier(0.2,0.8,0.2,1)_both]"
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
              <div className="absolute inset-0 overflow-hidden [filter:blur(40px)]" aria-hidden="true">
                <span
                  data-dt-blob=""
                  className="absolute w-[60%] aspect-[1] rounded-full bg-[var(--dt-accent)] opacity-[0.8] [animation:dt-drift_14s_ease-in-out_infinite_alternate]"
                />
                <span
                  data-dt-blob=""
                  className="absolute w-[60%] aspect-[1] rounded-full bg-[var(--dt-accent)] opacity-[0.8] [animation:dt-drift_14s_ease-in-out_infinite_alternate]"
                />
                <span
                  data-dt-blob=""
                  className="absolute w-[60%] aspect-[1] rounded-full bg-[var(--dt-accent)] opacity-[0.8] [animation:dt-drift_14s_ease-in-out_infinite_alternate]"
                />
              </div>
            )}
            <div className="absolute left-[16px] right-[16px] bottom-[16px] grid grid-cols-[1fr_auto] items-center gap-[2px_12px] p-[16px_18px] rounded-[22px] bg-[var(--dt-card)] [box-shadow:0_18px_40px_-22px_rgba(13,26,23,0.5)] [animation:dt-float_5s_ease-in-out_infinite]">
              <span className="text-[color:var(--dt-muted)] [font-size:12px] font-semibold tracking-[0.06em] uppercase">
                Next free slot
              </span>
              <strong className="[grid-column:1] [font-size:17px]">{days[0]?.label ?? 'Today'}, 3:40 pm</strong>
              <a
                className="[grid-row:1/span_2] [grid-column:2] p-[10px_16px] rounded-full bg-[var(--dt-accent)] text-[color:var(--dt-ink)] [font-size:14px] font-bold no-underline"
                href="#book"
              >
                Take it →
              </a>
            </div>
          </div>
        </section>

        <section id="treatments" className="max-w-[1200px] mx-auto p-[clamp(56px,8cqi,104px)_clamp(16px,4cqi,40px)]">
          <div className="flex flex-col gap-[14px] max-w-[720px] mb-[clamp(28px,4cqi,44px)]" data-reveal="">
            <span className="[color:color-mix(in_srgb,var(--dt-accent)_60%,var(--dt-fg))] [font-size:13px] font-bold tracking-[0.06em] uppercase">
              Treatments and prices
            </span>
            <h2 className="m-0 [font-size:clamp(1.9rem,6.5cqi,3.4rem)] font-bold leading-[1.04] tracking-[-0.035em] [text-wrap:balance]">
              Every price, before you sit down.
            </h2>
          </div>
          <div
            className="inline-flex gap-[4px] mb-[22px] p-[5px] rounded-full bg-[var(--dt-card)] [border:1px_solid_var(--dt-line)]"
            role="tablist"
            aria-label="Treatment groups"
          >
            {Object.keys(TREATMENTS).map((t) => (
              <button
                key={t}
                data-dt-tab=""
                className="p-[10px_18px] border-0 rounded-full bg-transparent text-[color:var(--dt-muted)] cursor-pointer [transition:background_0.25s_ease,color_0.25s_ease]"
                type="button"
                role="tab"
                aria-selected={tab === t}
                data-on={tab === t || undefined}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div data-dt-cards="" className="grid gap-[14px]" key={tab} role="tabpanel">
            {TREATMENTS[tab].map((t, i) => (
              <article
                key={t.name}
                data-dt-card=""
                className="flex flex-col gap-[10px] p-[24px] rounded-[26px] bg-[var(--dt-card)] [border:1px_solid_var(--dt-line)] [animation:dt-pop_0.55s_calc(var(--dt-i)_*_80ms)_cubic-bezier(0.2,0.8,0.2,1)_both] [transition:transform_0.3s_ease]"
                style={{ '--dt-i': i }}
              >
                <div className="flex items-start justify-between gap-[12px]">
                  <h3 className="m-0 [font-size:19px] font-bold tracking-[-0.02em]">{t.name}</h3>
                  <span className="flex-none p-[5px_12px] rounded-full bg-[var(--dt-soft)] [font-size:15px] font-bold">
                    {t.price}
                  </span>
                </div>
                <p className="m-0 text-[color:var(--dt-muted)] [font-size:15px] leading-[1.55]">{t.text}</p>
                <span className="mt-[auto] text-[color:var(--dt-muted)] [font-size:13px] font-semibold">{t.time}</span>
              </article>
            ))}
          </div>
        </section>

        <section
          id="visit"
          data-dt-visit=""
          className="p-[clamp(56px,8cqi,104px)_clamp(16px,4cqi,40px)] bg-[var(--dt-band)]"
        >
          <div className="flex flex-col gap-[14px] max-w-[720px] mb-[clamp(28px,4cqi,44px)]" data-reveal="">
            <span className="[color:color-mix(in_srgb,var(--dt-accent)_60%,var(--dt-fg))] [font-size:13px] font-bold tracking-[0.06em] uppercase">
              Your first visit
            </span>
            <h2 className="m-0 [font-size:clamp(1.9rem,6.5cqi,3.4rem)] font-bold leading-[1.04] tracking-[-0.035em] [text-wrap:balance]">
              Four calm steps, no surprises.
            </h2>
          </div>
          <ol data-dt-steps="" className="relative grid gap-[26px] p-0 list-none" data-reveal="">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                data-dt-step=""
                className="relative grid grid-cols-[48px_1fr] gap-[4px_16px] opacity-[0] [transform:translateY(16px)] [transition:opacity_0.6s_calc(var(--dt-i)_*_140ms)_ease,transform_0.6s_calc(var(--dt-i)_*_140ms)_ease]"
                style={{ '--dt-i': i }}
              >
                <span
                  data-dt-step-num=""
                  className="[grid-row:1/span_2] grid place-items-center w-[48px] h-[48px] rounded-full bg-[var(--dt-accent)] text-[color:var(--dt-ink)] [font-size:18px] font-extrabold"
                >
                  {i + 1}
                </span>
                <strong className="[align-self:end] [font-size:18px]">{s.title}</strong>
                <p className="m-0 text-[color:var(--dt-muted)] [font-size:15px] leading-[1.55]">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="book" className="max-w-[1200px] mx-auto p-[clamp(56px,8cqi,104px)_clamp(16px,4cqi,40px)]">
          <div
            data-dt-booking=""
            className="grid gap-[28px] p-[clamp(24px,4cqi,48px)] rounded-[36px] bg-[var(--dt-card)] [border:1px_solid_var(--dt-line)]"
            data-reveal=""
          >
            <div className="flex flex-col gap-[14px]">
              <span className="[color:color-mix(in_srgb,var(--dt-accent)_60%,var(--dt-fg))] [font-size:13px] font-bold tracking-[0.06em] uppercase">
                Book online
              </span>
              <h2 className="m-0 [font-size:clamp(1.9rem,6.5cqi,3.4rem)] font-bold leading-[1.04] tracking-[-0.035em] [text-wrap:balance]">
                Pick a day and a time.
              </h2>
              <p data-dt-muted="" className="m-0 text-[color:var(--dt-muted)] [font-size:15px] leading-[1.6]">
                We confirm by text within ten minutes. Free to cancel up to 24 hours before.
              </p>
            </div>
            <form className="flex flex-col gap-[14px]" onSubmit={book}>
              {booked ? (
                <div className="flex flex-col items-start gap-[10px] [animation:dt-pop_0.5s_ease_both]" role="status">
                  <span
                    className="grid place-items-center w-[52px] h-[52px] rounded-full bg-[var(--dt-accent)] text-[color:var(--dt-ink)] [font-size:22px] font-extrabold"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <strong className="[font-size:22px]">You are booked in.</strong>
                  <p data-dt-muted="" className="m-0 text-[color:var(--dt-muted)] [font-size:15px] leading-[1.6]">
                    {days[day]?.label} {days[day]?.date} at {time}. We will text you a reminder the day before.
                  </p>
                </div>
              ) : (
                <>
                  <div
                    className="grid grid-cols-[repeat(5,minmax(0,1fr))] gap-[6px]"
                    role="radiogroup"
                    aria-label="Day"
                  >
                    {days.map((d, i) => (
                      <button
                        key={d.date}
                        data-dt-day=""
                        className="flex flex-col items-center gap-[2px] p-[12px_4px] [border:1px_solid_var(--dt-line)] rounded-[18px] bg-transparent text-inherit [font:inherit] cursor-pointer [transition:background_0.2s_ease,border-color_0.2s_ease]"
                        type="button"
                        role="radio"
                        aria-checked={day === i}
                        data-on={day === i || undefined}
                        onClick={() => setDay(i)}
                      >
                        <span className="[font-size:14px] font-bold">{d.label}</span>
                        <span className="text-[color:var(--dt-muted)] [font-size:12px]">{d.date}</span>
                      </button>
                    ))}
                  </div>
                  <div
                    data-dt-times=""
                    className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[6px]"
                    role="radiogroup"
                    aria-label="Time"
                  >
                    {TIMES.map((t, i) => (
                      <button
                        key={t}
                        data-dt-time-btn=""
                        className="h-[44px] [border:1px_solid_var(--dt-line)] rounded-[14px] bg-transparent text-inherit cursor-pointer [transition:background_0.2s_ease,color_0.2s_ease]"
                        type="button"
                        role="radio"
                        aria-checked={time === t}
                        disabled={(day + i) % 4 === 1}
                        data-on={time === t || undefined}
                        onClick={() => setTime(t)}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <div data-dt-fields="" className="grid gap-[8px]">
                    <input
                      data-dt-input=""
                      className="w-full h-[50px] p-[0_16px] [border:1px_solid_var(--dt-line)] rounded-[16px] bg-[var(--dt-bg)] text-[color:var(--dt-fg)] [box-sizing:border-box]"
                      name="name"
                      placeholder="Your name"
                      required
                      autoComplete="name"
                    />
                    <input
                      data-dt-input=""
                      className="w-full h-[50px] p-[0_16px] [border:1px_solid_var(--dt-line)] rounded-[16px] bg-[var(--dt-bg)] text-[color:var(--dt-fg)] [box-sizing:border-box]"
                      name="phone"
                      type="tel"
                      placeholder="Mobile number"
                      required
                      autoComplete="tel"
                    />
                  </div>
                  <button
                    data-dt-btn=""
                    className="inline-flex items-center justify-center min-h-[50px] p-[0_24px] border-0 rounded-full bg-[var(--dt-accent)] text-[color:var(--dt-ink)] no-underline cursor-pointer [transition:transform_0.2s_ease,opacity_0.2s_ease]"
                    type="submit"
                    disabled={!time}
                  >
                    {time ? `Book ${days[day]?.label} at ${time}` : 'Choose a time'}
                  </button>
                </>
              )}
            </form>
          </div>
        </section>

        <section id="team" className="max-w-[1200px] mx-auto p-[clamp(56px,8cqi,104px)_clamp(16px,4cqi,40px)]">
          <div className="flex flex-col gap-[14px] max-w-[720px] mb-[clamp(28px,4cqi,44px)]" data-reveal="">
            <span className="[color:color-mix(in_srgb,var(--dt-accent)_60%,var(--dt-fg))] [font-size:13px] font-bold tracking-[0.06em] uppercase">
              Our team
            </span>
            <h2 className="m-0 [font-size:clamp(1.9rem,6.5cqi,3.4rem)] font-bold leading-[1.04] tracking-[-0.035em] [text-wrap:balance]">
              Friendly faces, fifty years of care between them.
            </h2>
          </div>
          <div data-dt-team="" className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-[14px]">
            {DENTISTS.map((d) => (
              <article
                key={d.name}
                data-dt-person=""
                className="flex flex-col items-center gap-[4px] p-[26px_14px] rounded-[28px] bg-[var(--dt-card)] [border:1px_solid_var(--dt-line)] text-center"
                data-reveal=""
              >
                <span
                  data-dt-avatar=""
                  className="grid place-items-center w-[clamp(72px,12cqi,104px)] aspect-[1] mb-[10px] rounded-full [background:radial-gradient(circle_at_30%_25%,#ffffff,var(--dt-accent))] text-[color:var(--dt-ink)] [font-size:clamp(22px,3cqi,30px)] font-extrabold [transition:transform_0.4s_cubic-bezier(0.2,0.8,0.2,1)]"
                  aria-hidden="true"
                >
                  {d.initials}
                </span>
                <strong className="[font-size:16px]">{d.name}</strong>
                <span className="text-[color:var(--dt-muted)] [font-size:14px]">{d.role}</span>
                <span className="mt-[8px] p-[4px_10px] rounded-full bg-[var(--dt-soft)] [font-size:12px] font-semibold">
                  {d.note}
                </span>
              </article>
            ))}
          </div>
        </section>

        <section
          data-dt-reviews=""
          className="grid gap-[16px] max-w-[1200px] mx-auto p-[0_clamp(16px,4cqi,40px)_clamp(56px,8cqi,104px)]"
        >
          <div
            data-dt-summary=""
            className="flex flex-col gap-[8px] p-[28px] rounded-[28px] bg-[var(--dt-fg)] text-[color:var(--dt-bg)]"
            data-reveal=""
          >
            <strong className="[font-size:64px] font-extrabold leading-none tracking-[-0.04em]">4.9</strong>
            <span className="text-[#f2b53c] [font-size:15px] tracking-[2px]" aria-hidden="true">
              ★★★★★
            </span>
            <span data-dt-muted="" className="m-0 text-[color:var(--dt-muted)] [font-size:15px] leading-[1.6]">
              1,240 reviews on Google
            </span>
            <ul className="flex flex-col gap-[8px] m-[12px_0_0] p-0 list-none">
              {STARS.map((s) => (
                <li key={s.stars} className="grid grid-cols-[34px_1fr_38px] items-center gap-[10px]">
                  <span className="[font-size:12px] opacity-[0.75]">{s.stars} ★</span>
                  <span className="h-[8px] rounded-[8px] [background:color-mix(in_srgb,var(--dt-bg)_18%,transparent)] overflow-hidden">
                    <span
                      data-dt-bar-fill=""
                      className="block w-[0] h-full rounded-[8px] bg-[var(--dt-accent)] [transition:width_1.2s_0.2s_cubic-bezier(0.2,0.8,0.2,1)]"
                      style={{ '--dt-share': `${s.share}%` }}
                    />
                  </span>
                  <span className="[font-size:12px] opacity-[0.75]">{s.share}%</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-dt-quotes="" className="grid gap-[16px]">
            {REVIEWS.map((r) => (
              <figure
                key={r.name}
                className="flex flex-col gap-[12px] m-0 p-[26px] rounded-[28px] bg-[var(--dt-card)] [border:1px_solid_var(--dt-line)]"
                data-reveal=""
              >
                <span className="text-[#f2b53c] [font-size:15px] tracking-[2px]" aria-hidden="true">
                  ★★★★★
                </span>
                <blockquote className="m-0 [font-size:16px] leading-[1.55]">{r.text}</blockquote>
                <figcaption className="mt-[auto] text-[color:var(--dt-muted)] [font-size:14px] font-semibold">
                  {r.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="flex flex-col items-center gap-[18px] p-[36px_clamp(16px,4cqi,40px)] [border-top:1px_solid_var(--dt-line)] [border-bottom:1px_solid_var(--dt-line)] text-center">
          <span className="[color:color-mix(in_srgb,var(--dt-accent)_60%,var(--dt-fg))] [font-size:13px] font-bold tracking-[0.06em] uppercase">
            We work with most insurers
          </span>
          <div className="flex flex-wrap justify-center gap-[8px] max-w-[900px]">
            {INSURERS.map((i) => (
              <span
                key={i}
                className="p-[9px_16px] rounded-full bg-[var(--dt-card)] [border:1px_solid_var(--dt-line)] [font-size:14px] font-semibold"
              >
                {i}
              </span>
            ))}
          </div>
        </section>

        <section id="hours" className="max-w-[1200px] mx-auto p-[clamp(56px,8cqi,104px)_clamp(16px,4cqi,40px)]">
          <div data-dt-hours="" className="grid gap-[28px]" data-reveal="">
            <div className="flex flex-col items-start gap-[16px]">
              <span className="[color:color-mix(in_srgb,var(--dt-accent)_60%,var(--dt-fg))] [font-size:13px] font-bold tracking-[0.06em] uppercase">
                Opening hours
              </span>
              <h2 className="m-0 [font-size:clamp(1.9rem,6.5cqi,3.4rem)] font-bold leading-[1.04] tracking-[-0.035em] [text-wrap:balance]">
                Early mornings, late Wednesdays.
              </h2>
              {now && (
                <span
                  data-dt-status=""
                  className="inline-flex items-center gap-[8px] p-[8px_14px] rounded-full [background:color-mix(in_srgb,#e5484d_14%,var(--dt-card))] [font-size:14px] font-bold"
                  data-open={isOpen || undefined}
                >
                  <span
                    data-dt-status-dot=""
                    className="w-[8px] h-[8px] rounded-full bg-[#e5484d]"
                    aria-hidden="true"
                  />
                  {isOpen ? `Open now, until ${hour(slot.close)}` : 'Closed right now'}
                </span>
              )}
              <p data-dt-muted="" className="m-0 text-[color:var(--dt-muted)] [font-size:15px] leading-[1.6]">
                14 Harbour Road, second floor
                <br />
                Free parking behind the building
              </p>
            </div>
            <ul className="flex flex-col m-0 p-[8px] rounded-[28px] bg-[var(--dt-card)] [border:1px_solid_var(--dt-line)] list-none">
              {[...HOURS.slice(1), HOURS[0]].map((d) => (
                <li
                  key={d.day}
                  data-dt-week-row=""
                  className="flex justify-between gap-[12px] p-[13px_16px] rounded-[18px] [font-size:15px]"
                  data-today={HOURS[today]?.day === d.day || undefined}
                >
                  <span className="font-semibold">{d.day}</span>
                  <span className="opacity-[0.8]">
                    {d.open === null || d.close === null ? 'Closed' : `${hour(d.open)} to ${hour(d.close)}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer
        data-dt-footer=""
        className="m-[0_clamp(8px,2cqi,20px)_clamp(8px,2cqi,20px)] p-[clamp(32px,6cqi,64px)_clamp(20px,4cqi,48px)_24px] rounded-[36px] bg-[var(--dt-fg)] text-[color:var(--dt-bg)]"
      >
        <div
          data-dt-footer-cta=""
          className="flex flex-col items-start gap-[18px] pb-[32px] [border-bottom:1px_solid_color-mix(in_srgb,var(--dt-bg)_18%,transparent)]"
        >
          <strong className="[font-size:clamp(1.8rem,6cqi,3rem)] font-bold leading-[1.05] tracking-[-0.035em]">
            Your smile, looked after.
          </strong>
          <a
            data-dt-btn=""
            className="inline-flex items-center justify-center min-h-[50px] p-[0_24px] border-0 rounded-full bg-[var(--dt-accent)] text-[color:var(--dt-ink)] no-underline cursor-pointer [transition:transform_0.2s_ease,opacity_0.2s_ease]"
            href="#book"
          >
            Book a visit
          </a>
        </div>
        <div data-dt-footer-grid="" className="grid gap-[26px] p-[32px_0]">
          <div className="flex flex-col items-start gap-[10px]">
            <span className="[font-size:17px] font-bold tracking-[-0.02em]">{brand}</span>
            <p data-dt-muted="" className="m-0 text-[color:var(--dt-muted)] [font-size:15px] leading-[1.6]">
              14 Harbour Road, second floor
            </p>
          </div>
          <div className="flex flex-col items-start gap-[10px]">
            <span className="[font-size:12px] font-bold tracking-[0.08em] uppercase opacity-[0.55]">Visit</span>
            {links.map((l) => (
              <a
                key={l.href}
                data-dt-footer-link=""
                className="text-inherit [font-size:15px] no-underline opacity-[0.85]"
                href={l.href}
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col items-start gap-[10px]">
            <span className="[font-size:12px] font-bold tracking-[0.08em] uppercase opacity-[0.55]">Emergencies</span>
            <a
              data-dt-footer-link=""
              className="text-inherit [font-size:15px] no-underline opacity-[0.85]"
              href="tel:+15550104477"
            >
              (555) 010-4477
            </a>
            <span data-dt-muted="" className="m-0 text-[color:var(--dt-muted)] [font-size:15px] leading-[1.6]">
              Same day help for pain and broken teeth.
            </span>
          </div>
        </div>
        <span className="[font-size:13px] opacity-[0.55]">
          © {year} {brand}
        </span>
      </footer>
    </div>
  );
}
