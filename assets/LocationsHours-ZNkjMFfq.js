var e=`import { useId, useEffect, useState, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='locations-hours'] {
  --m-a: var(--lh-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='locations-hours'][data-theme='light'] {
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
/* Lamp: a round light in a ring. */
[data-mech] [data-m~='lamp'] {
  border-radius: 50%;
  box-shadow: 0 0 0 3px color-mix(in oklab, currentColor, transparent 74%);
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
[data-mech='locations-hours'] [data-m~='key'][aria-selected='true'] span {
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

const STYLES = \`[data-locations-hours]{--lh-bg:var(--cg-bg, #0b0b0c);--lh-fg:var(--cg-fg, #f4f4f5);--lh-muted:var(--cg-muted, #a3a3ab);--lh-line:var(--cg-border, #2f2f35);--lh-card:var(--cg-card, #232328);--lh-land:#1d1d1a;--lh-street:rgba(244, 244, 245,0.07);--lh-road:rgba(244, 244, 245,0.16);--lh-park:rgba(140,170,120,0.14);--lh-water:rgba(120,160,200,0.2);--lh-ink:var(--cg-on-accent,oklch(from_var(--lh-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))}
[data-locations-hours][data-theme='light']{--lh-bg:var(--cg-bg, #f0f0ef);--lh-fg:var(--cg-fg, #101011);--lh-muted:var(--cg-muted, #57575c);--lh-line:var(--cg-border, #d2d2d1);--lh-card:var(--cg-card, #ffffff);--lh-land:#ebe6db;--lh-street:rgba(16,16,17,0.06);--lh-road:rgba(255,255,255,0.95);--lh-park:rgba(120,160,100,0.22);--lh-water:rgba(110,160,205,0.32)}
[data-lh-pin][data-on] [data-lh-marker]{fill:var(--lh-accent);stroke:var(--lh-ink)}
[data-lh-pin][data-on] [data-lh-dot]{fill:var(--lh-ink)}
[data-lh-pin]:hover [data-lh-marker]{stroke:var(--lh-fg)}
@keyframes lh-pulse{from{opacity:0.45;transform:scale(0.6)}to{opacity:0;transform:scale(2.6)}}
[data-lh-tab]:hover{border-color:var(--lh-fg)}
[data-lh-tab][aria-selected='true']{border-color:var(--lh-fg);background:var(--lh-fg);color:var(--lh-bg)}
@keyframes lh-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
[data-lh-status][data-open]{background:color-mix(in srgb,var(--lh-accent) 18%,transparent);color:var(--lh-fg)}
[data-lh-status][data-open] [data-lh-led]{background:var(--lh-accent);box-shadow:0 0 0 4px color-mix(in srgb,var(--lh-accent) 25%,transparent);animation:lh-blink 2s ease-in-out infinite}
@keyframes lh-blink{50%{box-shadow:0 0 0 7px color-mix(in srgb,var(--lh-accent) 0%,transparent)}}
[data-lh-link]:hover{text-decoration-color:var(--lh-accent)}
[data-lh-day][data-closed]{color:var(--lh-muted)}
[data-lh-day][data-today]{font-weight:600}
[data-lh-day][data-today]::before{content:'';position:absolute;top:8px;bottom:8px;left:-14px;width:3px;border-radius:3px;background:var(--lh-accent)}
[data-lh-button]:hover{transform:translateY(-2px)}
@container (min-width:860px){[data-lh-layout]{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}[data-lh-map]{aspect-ratio:auto;min-height:520px}}
@media (prefers-reduced-motion:reduce){[data-lh-pan]{transition:none}[data-lh-pulse],[data-lh-status][data-open] [data-lh-led]{animation:none}}\`;

export interface Location {
  name: string;
  /** Short area name under the location name, such as Old Town. */
  area?: string;
  address: string;
  phone?: string;
  email?: string;
  /** Seven entries, Monday first: '09:00-17:30', or null when closed. */
  hours: (string | null)[];
  /** Where the pin sits on the drawn map, 0 to 100 from the left. */
  x?: number;
  /** Where the pin sits on the drawn map, 0 to 100 from the top. */
  y?: number;
  /** One short line, such as Parking at the back. */
  note?: string;
}

/**
 * LocationsHours — a "visit us" section for a business with one or more
 * places. Pick a location from the list or tap its pin and the drawn map
 * glides over to it. Each location shows its address, phone, a live "Open
 * now, closes at 17:30" line worked out from the visitor's clock, the week's
 * hours with today marked, and a directions button. No map service or key
 * needed. Sizes itself to its own width. Dark or light theme, flat colours.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface LocationsHoursProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The places: { name, area?, address, phone?, email?, hours, x?, y?, note? }. */
  locations?: Location[];
  /** Day names, Monday first. */
  days?: string[];
  directionsLabel?: string;
  openLabel?: string;
  closedLabel?: string;
  /** Use a 12-hour clock for times. */
  twelveHour?: boolean;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for the pin, today's row and the button. */
  accent?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h! * 60 + (m || 0);
};

const fmt = (t: string, twelve: boolean) => {
  if (!twelve) return t;
  const [h, m] = t.split(':').map(Number);
  const hh = h! % 12 || 12;
  return \`\${hh}\${m ? \`:\${String(m).padStart(2, '0')}\` : ''}\${h! < 12 || h === 24 ? 'am' : 'pm'}\`;
};

// what to say about a place right now: open until, or when it opens next
function status(hours: (string | null)[], now: Date, days: string[], twelve: boolean, openLabel: string, closedLabel: string) {
  const today = (now.getDay() + 6) % 7; // Monday = 0
  const mins = now.getHours() * 60 + now.getMinutes();
  const span = hours[today];
  if (span) {
    const [a, b] = span.split('-');
    if (mins >= toMin(a!) && mins < toMin(b!)) return { open: true, text: \`\${openLabel}, closes at \${fmt(b!, twelve)}\` };
    if (mins < toMin(a!)) return { open: false, text: \`\${closedLabel}, opens today at \${fmt(a!, twelve)}\` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (today + i) % 7;
    const next = hours[d];
    if (next) {
      const when = i === 1 ? 'tomorrow' : days[d];
      return { open: false, text: \`\${closedLabel}, opens \${when} at \${fmt(next.split('-')[0]!, twelve)}\` };
    }
  }
  return { open: false, text: closedLabel };
}

export default function LocationsHours({
  eyebrow = 'Visit us',
  title = 'Three studios, one team.',
  text = 'Walk in for a chat or book ahead. Every studio has free parking and step-free access.',
  locations = [
    {
      name: 'Harbour Street',
      area: 'Old Town',
      address: '14 Harbour Street, Portview',
      phone: '+1 (555) 014 7731',
      email: 'harbour@yourdomain.com',
      hours: ['08:30-18:00', '08:30-18:00', '08:30-20:00', '08:30-18:00', '08:30-17:00', '09:00-14:00', null],
      x: 34,
      y: 58,
      note: 'Parking at the back, two hours free.',
    },
    {
      name: 'Riverside',
      area: 'Mill Quarter',
      address: '2 Weaver Lane, Portview',
      phone: '+1 (555) 014 2290',
      hours: ['09:00-17:30', '09:00-17:30', '09:00-17:30', '09:00-19:00', '09:00-17:30', null, null],
      x: 68,
      y: 34,
      note: 'Across the bridge from the station.',
    },
    {
      name: 'Northgate',
      area: 'Hillside',
      address: '81 Northgate Road, Portview',
      phone: '+1 (555) 014 8812',
      hours: [null, '10:00-18:00', '10:00-18:00', '10:00-18:00', '10:00-18:00', '09:00-16:00', '10:00-14:00'],
      x: 22,
      y: 22,
      note: 'Open on Sundays.',
    },
  ],
  days = DAYS,
  directionsLabel = 'Get directions',
  openLabel = 'Open now',
  closedLabel = 'Closed',
  twelveHour = false,
  theme = 'dark', // 'dark' | 'light'
  accent = '#FF5A1F',
  id: anchor,
  className = '',
}: LocationsHoursProps) {
  const id = useId();
  const [selection, setSel] = useState(0);
  const sel = Math.min(selection, locations.length - 1);
  const [now, setNow] = useState<Date | null>(null); // set after mount so the server and browser agree

  useEffect(() => {
    const first = requestAnimationFrame(() => setNow(new Date()));
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(t);
    };
  }, []);

  const loc = locations[sel];
  if (!loc) return null;
  const today = now ? (now.getDay() + 6) % 7 : -1;
  const st = now ? status(loc.hours, now, days, twelveHour, openLabel, closedLabel) : null;
  const px = ((loc.x ?? 50) / 100) * 400;
  const py = ((loc.y ?? 50) / 100) * 300;
  // pan so the chosen pin sits near the middle, zoomed in a little
  const pan = \`translate(200px, 150px) scale(1.25) translate(\${-px}px, \${-py}px)\`;

  return (
    <section id={anchor} data-mech="locations-hours"
      data-locations-hours=""
      className={\`[container-type:inline-size] bg-[var(--lh-bg)] text-[color:var(--lh-fg)] \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)', '--lh-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="max-w-[var(--cg-section-max,1240px)] mx-auto p-[var(--cg-section-y,clamp(64px,9cqi,120px))_var(--cg-section-x,clamp(20px,5cqi,56px))]">
        <header className="flex flex-col items-start gap-[16px] max-w-[720px] mb-[clamp(32px,5cqi,56px)]">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="[font-size:13px] text-[color:var(--lh-muted)]">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="m-0 [font-size:var(--cg-title-size,clamp(2.2rem,5.2cqi,3.75rem))] font-semibold leading-[1.02] tracking-[-0.04em] [text-wrap:balance]">{title}</h2>
          {text && <p className="max-w-[32em] m-0 text-[color:var(--lh-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}
        </header>

        <div data-lh-layout="" className="grid gap-[18px]">
          <div data-lh-map="" className="relative aspect-[4/3] [border:1px_solid_var(--lh-line)] rounded-[16px] bg-[var(--lh-land)] overflow-hidden">
            <svg
              className="absolute inset-0 block w-full h-full"
              viewBox="0 0 400 300"
              preserveAspectRatio="xMidYMid slice"
              role="img"
              aria-label={\`Map showing \${loc.name}\`}
            >
              <g data-lh-pan="" className="[transition:transform_0.9s_cubic-bezier(0.65,0,0.25,1)]" style={{ transform: pan }}>
                <rect className="[fill:var(--lh-land)]" x="-400" y="-300" width="1200" height="900" />
                <path className="[fill:var(--lh-park)]" d="M40 200c30-24 80-20 96 6s-6 60-44 64-82-44-52-70z" />
                <path className="[fill:var(--lh-park)]" d="M300 190c24-10 58 0 62 28s-26 44-52 38-34-56-10-66z" />
                <path
                  className="fill-none [stroke:var(--lh-water)] [stroke-width:22] [stroke-linecap:round]"
                  d="M-400 120C-200 110 0 150 120 128S300 60 420 90 640 140 800 120"
                />
                {[-60, 30, 90, 150, 210, 270, 340, 400].map((x) => (
                  <path key={\`v\${x}\`} className="fill-none [stroke:var(--lh-street)] [stroke-width:5]" d={\`M\${x} -300 L\${x + 30} 600\`} />
                ))}
                {[-40, 40, 100, 170, 240, 320].map((y) => (
                  <path key={\`h\${y}\`} className="fill-none [stroke:var(--lh-street)] [stroke-width:5]" d={\`M-400 \${y} L800 \${y + 14}\`} />
                ))}
                <path
                  className="fill-none [stroke:var(--lh-road)] [stroke-width:7] [stroke-linecap:round] [stroke-linejoin:round]"
                  d="M-400 250 L120 200 L260 230 L800 150"
                />
                <path
                  className="fill-none [stroke:var(--lh-road)] [stroke-width:7] [stroke-linecap:round] [stroke-linejoin:round]"
                  d="M180 -300 L200 80 L170 600"
                />
                {locations.map((l, i) => {
                  const x = ((l.x ?? 50) / 100) * 400;
                  const y = ((l.y ?? 50) / 100) * 300;
                  const on = i === sel;
                  return (
                    <g
                      key={l.name}
                      data-lh-pin=""
                      className="cursor-pointer"
                      data-on={on || undefined}
                      transform={\`translate(\${x} \${y})\`}
                      onClick={() => setSel(i)}
                      aria-hidden="true"
                    >
                      {on && (
                        <circle
                          data-lh-pulse=""
                          className="[fill:var(--lh-accent)] opacity-[0.4] [transform-box:fill-box] [transform-origin:center] [animation:lh-pulse_2s_ease-out_infinite]"
                          r="10"
                        />
                      )}
                      <path
                        data-lh-marker=""
                        className="[fill:var(--lh-card)] [stroke:var(--lh-muted)] [stroke-width:1.4] [transition:fill_0.3s,stroke_0.3s]"
                        d="M0 0c-6-7-10-11.5-10-17a10 10 0 0 1 20 0c0 5.5-4 10-10 17z"
                      />
                      <circle data-lh-dot="" className="[fill:var(--lh-muted)]" cy="-17" r="3.6" />
                      {on && (
                        <text
                          className="[fill:var(--lh-fg)] [font-size:13px] font-semibold [paint-order:stroke] [stroke:var(--lh-land)] [stroke-width:4px] [stroke-linejoin:round] motion-reduce:animate-none [animation:lh-in_0.5s_0.5s_both]"
                          y="-34"
                          textAnchor="middle"
                        >
                          {l.name}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          <div className="flex flex-col gap-[14px] min-w-[0]">
            {locations.length > 1 && (
              <div className="flex gap-[8px] overflow-x-auto [scrollbar-width:none]" role="tablist" aria-label="Locations"
                onKeyDown={(event) => {
                  const count = locations.length;
                  let next = sel;
                  switch (event.key) {
                    case 'Home': next = 0; break;
                    case 'End': next = count - 1; break;
                    case 'ArrowLeft': next = (sel + count - 1) % count; break;
                    case 'ArrowRight': next = (sel + 1) % count; break;
                    default: return;
                  }
                  event.preventDefault();
                  setSel(next);
                  event.currentTarget.querySelectorAll('button')[next]?.focus();
                  event.currentTarget.querySelectorAll('button')[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                }}>
                {locations.map((l, i) => (
                  <button data-m="key" style={{ fontFamily: 'var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif)' }}
                    key={l.name}
                    type="button"
                    role="tab" id={id + '-tab-' + i} aria-controls={id + '-panel'} tabIndex={i === sel ? 0 : -1}
                    data-lh-tab=""
                    className="flex flex-col items-start gap-[2px] flex-none p-[10px_16px] [border:1px_solid_var(--lh-line)] rounded-[16px] bg-transparent text-inherit [font:inherit] text-left cursor-pointer [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"
                    aria-selected={i === sel}
                    onClick={(e) => {
                      setSel(i);
                      e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
                    }}
                  >
                    <span className="[font-size:15px] font-semibold whitespace-nowrap">{l.name}</span>
                    {l.area && <span className="[font-size:13px] opacity-[0.65] whitespace-nowrap">{l.area}</span>}
                  </button>
                ))}
              </div>
            )}

            <div data-m="flap pane"
              className="flex flex-col p-[clamp(22px,3cqi,32px)] [border:1px_solid_var(--lh-line)] rounded-[16px] bg-[var(--lh-card)] motion-reduce:animate-none [animation:lh-in_0.5s_cubic-bezier(0.2,0.8,0.2,1)_both]"
              key={sel}
              role="tabpanel" id={id + '-panel'} aria-labelledby={id + '-tab-' + sel}
            >
              <div data-m="tag"
                data-lh-status=""
                className="inline-flex items-center gap-[10px] self-start p-[7px_12px] rounded-[10px] bg-[var(--lh-street)] text-[color:var(--lh-muted)] [font-size:13px]"
                data-open={st?.open || undefined}
              >
                <span data-m="lamp" data-lh-led="" className="w-[8px] h-[8px] rounded-full bg-[var(--lh-muted)]" aria-hidden="true" />
                {st ? st.text : 'Opening hours'}
              </div>
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, Geist Variable, Geist, ui-sans-serif, system-ui, sans-serif))' }} className="m-[18px_0_0] [font-size:clamp(1.5rem,3cqi,2rem)] font-semibold leading-[1.05] tracking-[-0.03em]">{loc.name}</h3>
              <p className="m-[8px_0_0] text-[color:var(--lh-muted)] [font-size:15px] leading-[1.5]">{loc.address}</p>
              {(loc.phone || loc.email) && (
                <div className="flex flex-wrap gap-[6px_18px] mt-[10px]">
                  {loc.phone && (
                    <a
                      data-lh-link=""
                      className="text-inherit [font-size:15px] [text-decoration:underline] [text-decoration-color:var(--lh-line)] [text-underline-offset:4px] [transition:text-decoration-color_0.2s]"
                      href={\`tel:\${loc.phone.replace(/[^+\\d]/g, '')}\`}
                    >
                      {loc.phone}
                    </a>
                  )}
                  {loc.email && (
                    <a
                      data-lh-link=""
                      className="text-inherit [font-size:15px] [text-decoration:underline] [text-decoration-color:var(--lh-line)] [text-underline-offset:4px] [transition:text-decoration-color_0.2s]"
                      href={\`mailto:\${loc.email}\`}
                    >
                      {loc.email}
                    </a>
                  )}
                </div>
              )}

              <ul className="grid m-[22px_0_0] p-0 [border-top:1px_solid_var(--lh-line)] list-none">
                {days.map((d, i) => {
                  const span = loc.hours[i];
                  return (
                    <li
                      key={d}
                      data-lh-day=""
                      className="relative flex justify-between gap-[12px] p-[10px_0] [border-bottom:1px_solid_var(--lh-line)] [font-size:14px] tabular-nums"
                      data-today={i === today || undefined}
                      data-closed={!span || undefined}
                    >
                      <span className="min-w-[0]">{d}</span>
                      <span className="whitespace-nowrap">
                        {span
                          ? span
                              .split('-')
                              .map((t) => fmt(t, twelveHour))
                              .join(' to ')
                          : closedLabel}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-wrap items-center gap-[12px_18px] mt-[22px]">
                <a data-m="main"
                  data-lh-button=""
                  className="inline-flex items-center gap-[10px] h-[46px] p-[0_20px] rounded-[10px] [font-size:15px] font-semibold no-underline whitespace-nowrap [transition:transform_0.3s_cubic-bezier(0.3,1.5,0.5,1)] bg-[var(--lh-accent)] text-[color:var(--cg-on-accent,oklch(from_var(--lh-accent)_clamp(0,(0.64_-_l)_*_1000,1)_0_0))] border-transparent shadow-[0_4px_0_color-mix(in_oklab,var(--lh-accent),#000_48%)] hover:bg-[color-mix(in_oklab,var(--lh-accent),#fff_10%)] active:shadow-[0_1px_0_color-mix(in_oklab,var(--lh-accent),#000_48%)] active:[translate:0_3px]"
                  href={\`https://www.google.com/maps/search/?api=1&query=\${encodeURIComponent(loc.address)}\`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {directionsLabel}
                  <span aria-hidden="true">↗</span>
                </a>
                {loc.note && <span className="text-[color:var(--lh-muted)] [font-size:13px]">{loc.note}</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    <style>{mech}</style></section>
  );
}
`;export{e as default};