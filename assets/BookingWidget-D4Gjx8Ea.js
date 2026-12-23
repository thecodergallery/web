var e=`import { useEffect, useMemo, useState, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='booking-widget'] {
  --m-a: var(--bk-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='booking-widget'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Key: raised on a solid edge, goes down when pressed, stays down when selected. */
[data-mech] [data-m~='key'] {
  border: 1px solid var(--m-rim);
  border-radius: 10px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 4px 0 var(--m-edge);
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s, color 0.18s;
}
@media (hover: hover) {
  [data-mech] [data-m~='key']:hover {
    background: color-mix(in oklab, var(--m-face), var(--m-ink) 9%);
    color: var(--m-ink);
  }
}
[data-mech] [data-m~='key']:active {
  box-shadow: 0 1px 0 var(--m-edge);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) {
  border-color: var(--m-a);
  background: var(--m-a);
  color: var(--m-on);
  box-shadow: 0 1px 0 color-mix(in oklab, var(--m-a), #000 48%);
  translate: 0 3px;
}
[data-mech] [data-m~='key']:is([aria-pressed="true"], [aria-selected="true"], [aria-checked="true"], [aria-current="true"], [aria-current="page"], [aria-current="step"], [data-on]:not([data-on="false"]), [data-current]:not([data-current="false"]), :has(> input:checked)) :is(span, small, strong, b, em, time) {
  color: inherit;
}
[data-mech] [data-m~='key']:is(:disabled, [aria-disabled='true']) {
  box-shadow: none;
  translate: 0 3px;
}
/* Flap: turns over into place, one after another. */
[data-mech] [data-m~='flap'] {
  transform-origin: top;
  backface-visibility: hidden;
  animation: m-flap 0.5s var(--m-snap) backwards;
}
[data-mech] [data-m~='flap']:nth-child(2) {
  animation-delay: 0.06s;
}
[data-mech] [data-m~='flap']:nth-child(3) {
  animation-delay: 0.12s;
}
[data-mech] [data-m~='flap']:nth-child(4) {
  animation-delay: 0.18s;
}
[data-mech] [data-m~='flap']:nth-child(5) {
  animation-delay: 0.24s;
}
[data-mech] [data-m~='flap']:nth-child(n + 6) {
  animation-delay: 0.3s;
}
@keyframes m-flap {
  from {
    transform: perspective(800px) rotateX(-90deg);
  }
}
[data-mech='booking-widget'] [data-m~='key']:disabled:not([data-on]) {
  border-color: transparent;
  background: transparent;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-booking-widget]{--bk-bg:var(--cg-bg, #0b0b0c);--bk-fg:var(--cg-fg, #f4f4f5);--bk-muted:var(--cg-muted, #a3a3ab);--bk-faint:rgba(244, 244, 245,0.26);--bk-line:var(--cg-border, #2f2f35);--bk-card:var(--cg-card, #232328);--bk-soft:rgba(244, 244, 245,0.06);--bk-bad:#e0876a}
[data-booking-widget][data-theme='light']{--bk-bg:var(--cg-bg, #f0f0ef);--bk-fg:var(--cg-fg, #101011);--bk-muted:var(--cg-muted, #57575c);--bk-faint:rgba(16,16,17,0.26);--bk-line:var(--cg-border, #d2d2d1);--bk-card:var(--cg-card, #ffffff);--bk-soft:rgba(16,16,17,0.05);--bk-bad:#b5482a}
[data-bk-service]:hover:not(:disabled){background:var(--bk-soft)}
[data-bk-service][data-on]{border-color:var(--bk-accent);background:var(--bk-soft)}
[data-bk-service]:disabled{cursor:default}
[data-bk-service]:focus-visible{outline:2px solid var(--cg-focus,var(--bk-fg));outline-offset:2px}
[data-bk-radio]::after{content:'';position:absolute;inset:4px;border-radius:50%;background:var(--bk-accent);transform:scale(0);transition:transform 0.25s cubic-bezier(0.3,1.5,0.5,1)}
[data-bk-service][data-on] [data-bk-radio]{border-color:var(--bk-accent)}
[data-bk-service][data-on] [data-bk-radio]::after{transform:scale(1)}
[data-bk-arrow]{font:inherit;font-size:16px}
[data-bk-arrow]:hover:not(:disabled){background:var(--bk-soft)}
[data-bk-arrow]:disabled{opacity:0.3;cursor:default}
[data-bk-arrow]:focus-visible{outline:2px solid var(--cg-focus,var(--bk-fg));outline-offset:2px}
@keyframes booking-widget-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
[data-bk-day]{font:inherit;font-size:15px;font-variant-numeric:tabular-nums}
[data-bk-day]:hover:not(:disabled){background:var(--bk-soft)}
[data-bk-day]:disabled{color:var(--bk-faint);cursor:default}
[data-bk-day][data-today]::after{content:'';position:absolute;bottom:6px;left:50%;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:var(--bk-accent)}
[data-bk-day][data-on]{background:var(--bk-accent);color: var(--cg-on-accent, oklch(from var(--bk-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));font-weight:600;transform:scale(1.04)}
[data-bk-day][data-on]::after{background:var(--cg-ink, #101011)}
[data-bk-day]:focus-visible{outline:2px solid var(--cg-focus,var(--bk-fg));outline-offset:1px}
[data-bk-slot]{font:inherit;font-size:14px;font-variant-numeric:tabular-nums;animation:booking-widget-fade 0.35s backwards;animation-delay:calc(var(--bk-i) * 30ms)}
[data-bk-slot]:hover:not(:disabled){border-color:var(--bk-accent)}
[data-bk-slot]:disabled{color:var(--bk-faint);text-decoration:line-through;cursor:default}
[data-bk-slot][data-on]{border-color:var(--bk-accent);background:var(--bk-accent);color: var(--cg-on-accent, oklch(from var(--bk-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));font-weight:600}
[data-bk-slot]:focus-visible{outline:2px solid var(--cg-focus,var(--bk-fg));outline-offset:2px}
[data-bk-pick] strong{color:var(--bk-fg);font-weight:600}
[data-bk-book]{font:inherit;font-size:15px;font-weight:600}
[data-bk-book]:hover:not(:disabled){transform:translateY(-1px)}
[data-bk-book]:disabled{opacity:0.35;cursor:default}
[data-bk-book][data-sending]{cursor:progress;animation:booking-widget-pulse 0.9s infinite alternate}
@keyframes booking-widget-pulse{to{opacity:0.6}}
[data-bk-book]:focus-visible{outline:2px solid var(--bk-fg);outline-offset:3px}
[data-bk-done-icon] circle{stroke-dasharray:151;stroke-dashoffset:151;animation:booking-widget-draw 0.6s 0.1s forwards}
[data-bk-done-icon] path{stroke-dasharray:36;stroke-dashoffset:36;animation:booking-widget-draw 0.35s 0.6s forwards}
@keyframes booking-widget-draw{to{stroke-dashoffset:0}}
[data-bk-summary-row] dt{color:var(--bk-muted)}
[data-bk-summary-row] dd{margin:0;font-weight:500;text-align:right}
[data-bk-ghost]{font:inherit;font-size:14px}
[data-bk-ghost]:hover{background:var(--bk-soft)}
[data-bk-ghost]:focus-visible{outline:2px solid var(--cg-focus,var(--bk-fg));outline-offset:2px}
@container (min-width:820px){[data-bk-inner]{grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);align-items:start}}
@media (prefers-reduced-motion:reduce){[data-bk-days],[data-bk-slot],[data-bk-done],[data-bk-book][data-sending]{animation:none}[data-bk-done-icon] circle,[data-bk-done-icon] path{animation:none;stroke-dashoffset:0}}
[data-booking-widget][data-theme='light'] {background-image: var(--cg-decoration, radial-gradient(ellipse at 30% 0%,#f6fffc,transparent 75%));}
[data-booking-widget] h2 {letter-spacing: -.06em; font-weight: 550;}

/* Key: a solid edge that presses down. */
.booking-widget__book,
.booking-widget__book:hover {
  border-color: transparent;
  background: var(--bk-accent);
  color: var(--cg-on-accent, oklch(from var(--bk-accent) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  box-shadow: 0 4px 0 color-mix(in oklab, var(--bk-accent), #000 48%);
}
.booking-widget__book:hover {
  background: color-mix(in oklab, var(--bk-accent), #fff 10%);
}
.booking-widget__book:active {
  box-shadow: 0 1px 0 color-mix(in oklab, var(--bk-accent), #000 48%);
  translate: 0 3px;
}\`;

export interface Service {
  name: string;
  /** Length, such as 45 min. */
  duration?: string;
  /** Price as shown, such as $120. */
  price?: string;
}

export interface Booking {
  service: Service;
  date: Date;
  time: string;
}

/**
 * BookingWidget — an appointment booking section for dentists, salons,
 * clinics and restaurants. Pick a service, a day on the calendar and a free
 * time; the times slide in, and booking draws a tick and shows a summary.
 * Closed days and past days are greyed out. Sizes itself to its own width.
 * Dark or light theme. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface BookingWidgetProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** What people can book: { name, duration?, price? }. */
  services?: Service[];
  /** Times offered each open day, in the order shown. */
  times?: string[];
  /** Days of the week you are closed: 0 is Sunday, 6 is Saturday. */
  closedDays?: number[];
  /** How many days ahead people can book. */
  daysAhead?: number;
  /** Return true when a time is already taken. By default a few times look taken, for the demo. */
  isTaken?: (date: Date, time: string) => boolean;
  /** Small line under the services, such as your cancellation policy. Empty hides it. */
  note?: string;
  buttonLabel?: string;
  /** Gets the booking. Throw to show an error. Without it the form only pretends. */
  onBook?: (booking: Booking) => void | Promise<void>;
  /** Locale for month and day names. */
  locale?: string;
  /** Colour theme. */
  theme?: 'dark' | 'light';
  /** Accent colour for the selected day, times and button. */
  decoration?: 'default' | 'none';
  accent?: string;
  className?: string;
}

const iso = (d: Date) => \`\${d.getFullYear()}-\${String(d.getMonth() + 1).padStart(2, '0')}-\${String(d.getDate()).padStart(2, '0')}\`;
const demoTaken = (d: Date, t: string) => {
  let h = d.getDate() * 31 + d.getMonth() * 7;
  for (const c of t) h = (h * 33 + c.charCodeAt(0)) % 9973;
  return h % 3 === 0;
};

export default function BookingWidget({
  eyebrow = 'Book online',
  title = 'Pick a time that suits you.',
  text = 'Choose what you need, then a day and a time. You will get a confirmation straight away.',
  services = [
    { name: 'Check-up and clean', duration: '45 min', price: '$120' },
    { name: 'Teeth whitening', duration: '60 min', price: '$350' },
    { name: 'Emergency visit', duration: '30 min', price: '$90' },
    { name: 'Child check-up', duration: '30 min', price: '$70' },
  ],
  times = ['9:00 AM', '9:45 AM', '10:30 AM', '11:15 AM', '1:00 PM', '1:45 PM', '2:30 PM', '3:15 PM', '4:00 PM'],
  closedDays = [0],
  daysAhead = 60,
  isTaken = demoTaken,
  note = 'Free to cancel up to 24 hours before.',
  buttonLabel = 'Book appointment',
  onBook,
  locale = 'en-US',
  theme = 'dark', // 'dark' | 'light'
  decoration = 'none',
  accent = '#FF5A1F',
  className = '',
}: BookingWidgetProps) {
  // Dates depend on the visitor's clock, so the calendar fills in after the page loads.
  const [today, setToday] = useState<Date | null>(null);
  const [view, setView] = useState({ y: 2000, m: 0 });
  const [service, setService] = useState(0);
  const [day, setDay] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      setToday(now);
      setView({ y: now.getFullYear(), m: now.getMonth() });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const cells = useMemo(() => {
    if (!today) return Array.from({ length: 42 }, () => null);
    const first = new Date(view.y, view.m, 1);
    const offset = (first.getDay() + 6) % 7; // weeks start on Monday
    const last = new Date(today);
    last.setDate(last.getDate() + daysAhead);
    return Array.from({ length: 42 }, (_, i) => {
      const d = new Date(view.y, view.m, 1 - offset + i);
      const inMonth = d.getMonth() === view.m;
      const open = d >= today && d <= last && !closedDays.includes(d.getDay());
      return { d, key: iso(d), inMonth, open, isToday: iso(d) === iso(today) };
    });
  }, [today, view, closedDays, daysAhead]);

  const picked = day ? (cells.find((c) => c?.key === day)?.d ?? new Date(\`\${day}T00:00:00\`)) : null;
  const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(locale, o);
  const monthLabel = today ? fmt(new Date(view.y, view.m, 1), { month: 'long', year: 'numeric' }) : '';
  const weekdays = useMemo(() => Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale, { weekday: 'narrow' })), [locale]);
  const canBack = today ? view.y > today.getFullYear() || view.m > today.getMonth() : false;
  const lastDay = today ? new Date(today.getTime() + daysAhead * 864e5) : null;
  const canNext = lastDay ? view.y < lastDay.getFullYear() || (view.y === lastDay.getFullYear() && view.m < lastDay.getMonth()) : false;
  const move = (by: number) => setView((v) => ({ y: v.y + Math.floor((v.m + by) / 12), m: (((v.m + by) % 12) + 12) % 12 }));

  const book = async () => {
    if (!picked || !time || status === 'sending') return;
    setStatus('sending');
    try {
      const booking = { service: services[service]!, date: picked, time };
      if (onBook) await onBook(booking);
      else await new Promise((r) => setTimeout(r, 900));
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  const reset = () => {
    setDay(null);
    setTime(null);
    setStatus('idle');
  };

  const s = services[service]!;

  return (
    <section data-mech="booking-widget"
      data-booking-widget=""
      className={\`[container-type:inline-size] bg-[var(--bk-bg)] text-[color:var(--bk-fg)] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--cg-decoration': decoration === 'none' ? 'none' : undefined, '--bk-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div data-bk-inner="" className="grid gap-[clamp(36px,5cqi,64px)] max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">
        <div className="flex flex-col items-start gap-[16px] min-w-[0]">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[font-size:13px] text-[color:var(--bk-muted)]">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="max-w-[11em] m-0 [font-size:clamp(2.2rem,5.2cqi,3.75rem)] font-semibold leading-none tracking-[-0.04em]">{title}</h2>
          {text && <p className="max-w-[28em] m-0 text-[color:var(--bk-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}

          <div className="flex flex-col gap-[8px] w-full max-w-[460px] mt-[12px]" role="radiogroup" aria-label="Service">
            {services.map((sv, i) => (
              <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                key={sv.name}
                type="button"
                role="radio"
                aria-checked={i === service}
                data-bk-service=""
                className="grid grid-cols-[20px_minmax(0,1fr)_auto] items-center gap-[14px] w-full p-[16px_18px] [border:1px_solid_var(--bk-line)] rounded-[16px] bg-transparent text-inherit [font:inherit] text-left cursor-pointer [transition:border-color_0.2s,background_0.2s]"
                data-on={i === service || undefined}
                disabled={status === 'done'}
                onClick={() => setService(i)}
              >
                <span
                  data-bk-radio=""
                  className="relative w-[20px] h-[20px] [border:1.5px_solid_var(--bk-faint)] rounded-full [transition:border-color_0.2s]"
                  aria-hidden="true"
                />
                <span className="[font-size:16px] font-medium">{sv.name}</span>
                <span className="text-[color:var(--bk-muted)] [font-size:14px] whitespace-nowrap">{[sv.duration, sv.price].filter(Boolean).join(' · ')}</span>
              </button>
            ))}
          </div>
          {note && <p className="m-[0_0_0_4px] text-[color:var(--bk-muted)] [font-size:13px]">{note}</p>}
        </div>

        <div className="flex flex-col gap-[16px] min-w-[0] p-[clamp(20px,3.4cqi,32px)] [border:1px_solid_var(--bk-line)] rounded-[16px] bg-[var(--bk-card)]">
          {status === 'done' && picked && time ? (
            <div data-m="flap" data-bk-done="" className="flex flex-col items-center gap-[14px] p-[24px_4px] text-center [animation:booking-widget-fade_0.45s]" role="status">
              <svg
                data-bk-done-icon=""
                className="w-[64px] h-[64px] fill-none [stroke:var(--bk-accent)] [stroke-width:2.5] [stroke-linecap:round] [stroke-linejoin:round]"
                viewBox="0 0 52 52"
                aria-hidden="true"
              >
                <circle cx="26" cy="26" r="24" />
                <path d="M15 27l7 7 15-15" />
              </svg>
              <p className="m-0 [font-size:26px] font-semibold tracking-[-0.02em]">You're booked.</p>
              <dl className="flex flex-col w-full max-w-[380px] m-[4px_0_0] text-left">
                <div data-bk-summary-row="" className="flex justify-between gap-[16px] p-[12px_0] [border-top:1px_solid_var(--bk-line)] [font-size:15px]">
                  <dt>Service</dt>
                  <dd>{s.name}</dd>
                </div>
                <div data-bk-summary-row="" className="flex justify-between gap-[16px] p-[12px_0] [border-top:1px_solid_var(--bk-line)] [font-size:15px]">
                  <dt>When</dt>
                  <dd>
                    {fmt(picked, { weekday: 'long', month: 'long', day: 'numeric' })} at {time}
                  </dd>
                </div>
                {s.duration && (
                  <div data-bk-summary-row="" className="flex justify-between gap-[16px] p-[12px_0] [border-top:1px_solid_var(--bk-line)] [font-size:15px]">
                    <dt>Length</dt>
                    <dd>{s.duration}</dd>
                  </div>
                )}
              </dl>
              <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                type="button"
                data-bk-ghost=""
                className="mt-[6px] p-[12px_20px] [border:1px_solid_var(--bk-line)] rounded-[10px] bg-transparent text-inherit cursor-pointer"
                onClick={reset}
              >
                Book another time
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-[12px]">
                <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                  type="button"
                  data-bk-arrow=""
                  className="grid place-items-center w-[38px] h-[38px] [border:1px_solid_var(--bk-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background_0.2s,opacity_0.2s]"
                  aria-label="Previous month"
                  disabled={!canBack}
                  onClick={() => move(-1)}
                >
                  ←
                </button>
                <p className="m-0 [font-size:18px] font-semibold tracking-[-0.01em]" aria-live="polite">
                  {monthLabel}
                </p>
                <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                  type="button"
                  data-bk-arrow=""
                  className="grid place-items-center w-[38px] h-[38px] [border:1px_solid_var(--bk-line)] rounded-full bg-transparent text-inherit cursor-pointer [transition:background_0.2s,opacity_0.2s]"
                  aria-label="Next month"
                  disabled={!canNext}
                  onClick={() => move(1)}
                >
                  →
                </button>
              </div>

              <div style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="grid grid-cols-[repeat(7,minmax(0,1fr))] text-[color:var(--bk-muted)] font-mono [font-size:13px] text-center" aria-hidden="true">
                {weekdays.map((w, i) => (
                  <span key={i}>{w}</span>
                ))}
              </div>
              <div
                data-bk-days=""
                className="grid grid-cols-[repeat(7,minmax(0,1fr))] gap-[4px] [animation:booking-widget-fade_0.35s]"
                key={\`\${view.y}-\${view.m}\`}
              >
                {cells.map((c, i) =>
                  c && c.inMonth ? (
                    <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                      key={c.key}
                      type="button"
                      data-bk-day=""
                      className="relative aspect-[1] [max-height:48px] border-0 rounded-[10px] bg-transparent text-inherit cursor-pointer [transition:background_0.2s,color_0.2s,transform_0.2s]"
                      disabled={!c.open}
                      aria-pressed={day === c.key}
                      aria-label={fmt(c.d, { weekday: 'long', month: 'long', day: 'numeric' })}
                      data-on={day === c.key || undefined}
                      data-today={c.isToday || undefined}
                      onClick={() => {
                        setDay(c.key);
                        setTime(null);
                        setStatus('idle');
                      }}
                    >
                      {c.d.getDate()}
                    </button>
                  ) : (
                    <span key={i} className="aspect-[1] [max-height:48px]" />
                  ),
                )}
              </div>

              <div className="min-h-[112px] pt-[16px] [border-top:1px_solid_var(--bk-line)]" key={day ?? 'none'}>
                {picked ? (
                  <>
                    <p className="m-[0_0_12px] text-[color:var(--bk-muted)] [font-size:14px]">
                      {fmt(picked, { weekday: 'long', month: 'long', day: 'numeric' })}
                    </p>
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-[8px]">
                      {times.map((t, i) => {
                        const taken = isTaken(picked, t);
                        return (
                          <button data-m="key"
                            key={t}
                            type="button"
                            data-bk-slot=""
                            className="p-[10px_8px] [border:1px_solid_var(--bk-line)] rounded-[10px] bg-transparent text-inherit whitespace-nowrap cursor-pointer [transition:border-color_0.2s,background_0.2s,color_0.2s]"
                            style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--bk-i': i } as CSSProperties}
                            disabled={taken}
                            aria-pressed={time === t}
                            data-on={time === t || undefined}
                            onClick={() => setTime(t)}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className="m-0 pt-[28px] text-[color:var(--bk-muted)] [font-size:14px] text-center">Pick a day to see free times.</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-[14px] pt-[16px] [border-top:1px_solid_var(--bk-line)]">
                <p data-bk-pick="" className="flex flex-col gap-[2px] min-w-[0] m-0 text-[color:var(--bk-muted)] [font-size:14px]" aria-live="polite">
                  {status === 'error' ? (
                    <span className="text-[color:var(--bk-bad)]">That didn't go through. Please try again.</span>
                  ) : picked && time ? (
                    <>
                      <strong>{s.name}</strong>
                      <span>
                        {fmt(picked, { weekday: 'short', month: 'short', day: 'numeric' })} at {time}
                      </span>
                    </>
                  ) : (
                    <span>{s.name}</span>
                  )}
                </p>
                <button style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                  type="button"
                  data-bk-book=""
                  className="p-[14px_22px] border-0 rounded-[10px] bg-[var(--bk-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--bk-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] cursor-pointer [transition:transform_0.2s,opacity_0.2s]"
                  disabled={!picked || !time}
                  data-sending={status === 'sending' || undefined}
                  onClick={book}
                >
                  {status === 'sending' ? 'Booking' : buttonLabel}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};