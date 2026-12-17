var e=`import { useId, useEffect, useState, type CSSProperties } from 'react';\r
\r
const STYLES = \`[data-locations-hours]{--lh-bg:var(--cg-bg, #121210);--lh-fg:var(--cg-fg, #ece8df);--lh-muted:var(--cg-muted, rgba(236,232,223,0.62));--lh-line:var(--cg-border, rgba(236,232,223,0.14));--lh-card:var(--cg-card, #1b1b18);--lh-land:#1d1d1a;--lh-street:rgba(236,232,223,0.07);--lh-road:rgba(236,232,223,0.16);--lh-park:rgba(140,170,120,0.14);--lh-water:rgba(120,160,200,0.2);--lh-ink:var(--cg-ink, #121210)}\r
[data-locations-hours][data-theme='light']{--lh-bg:var(--cg-bg, #ebf7ed);--lh-fg:var(--cg-fg, #184028);--lh-muted:var(--cg-muted, rgba(18,18,16,0.62));--lh-line:var(--cg-border, rgba(18,18,16,0.12));--lh-card:var(--cg-card, #ffffff);--lh-land:#ebe6db;--lh-street:rgba(18,18,16,0.06);--lh-road:rgba(255,255,255,0.95);--lh-park:rgba(120,160,100,0.22);--lh-water:rgba(110,160,205,0.32)}\r
[data-lh-pin][data-on] [data-lh-marker]{fill:var(--lh-accent);stroke:var(--lh-ink)}\r
[data-lh-pin][data-on] [data-lh-dot]{fill:var(--lh-ink)}\r
[data-lh-pin]:hover [data-lh-marker]{stroke:var(--lh-fg)}\r
@keyframes lh-pulse{from{opacity:0.45;transform:scale(0.6)}to{opacity:0;transform:scale(2.6)}}\r
[data-lh-tab]:hover{border-color:var(--lh-fg)}\r
[data-lh-tab][aria-selected='true']{border-color:var(--lh-fg);background:var(--lh-fg);color:var(--lh-bg)}\r
@keyframes lh-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\r
[data-lh-status][data-open]{background:color-mix(in srgb,var(--lh-accent) 18%,transparent);color:var(--lh-fg)}\r
[data-lh-status][data-open] [data-lh-led]{background:var(--lh-accent);box-shadow:0 0 0 4px color-mix(in srgb,var(--lh-accent) 25%,transparent);animation:lh-blink 2s ease-in-out infinite}\r
@keyframes lh-blink{50%{box-shadow:0 0 0 7px color-mix(in srgb,var(--lh-accent) 0%,transparent)}}\r
[data-lh-link]:hover{text-decoration-color:var(--lh-accent)}\r
[data-lh-day][data-closed]{color:var(--lh-muted)}\r
[data-lh-day][data-today]{font-weight:600}\r
[data-lh-day][data-today]::before{content:'';position:absolute;top:8px;bottom:8px;left:-14px;width:3px;border-radius:3px;background:var(--lh-accent)}\r
[data-lh-button]:hover{transform:translateY(-2px)}\r
@container (min-width:860px){[data-lh-layout]{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}[data-lh-map]{aspect-ratio:auto;min-height:520px}}\r
@media (prefers-reduced-motion:reduce){[data-lh-pan]{transition:none}[data-lh-pulse],[data-lh-status][data-open] [data-lh-led]{animation:none}}\`;\r
\r
export interface Location {\r
  name: string;\r
  /** Short area name under the location name, such as Old Town. */\r
  area?: string;\r
  address: string;\r
  phone?: string;\r
  email?: string;\r
  /** Seven entries, Monday first: '09:00-17:30', or null when closed. */\r
  hours: (string | null)[];\r
  /** Where the pin sits on the drawn map, 0 to 100 from the left. */\r
  x?: number;\r
  /** Where the pin sits on the drawn map, 0 to 100 from the top. */\r
  y?: number;\r
  /** One short line, such as Parking at the back. */\r
  note?: string;\r
}\r
\r
/**\r
 * LocationsHours — a "visit us" section for a business with one or more\r
 * places. Pick a location from the list or tap its pin and the drawn map\r
 * glides over to it. Each location shows its address, phone, a live "Open\r
 * now, closes at 17:30" line worked out from the visitor's clock, the week's\r
 * hours with today marked, and a directions button. No map service or key\r
 * needed. Sizes itself to its own width. Dark or light theme, flat colours.\r
 * Tailwind CSS (v3 or v4). Zero dependencies.\r
 */\r
export interface LocationsHoursProps {\r
  /** Small label above the heading. */\r
  eyebrow?: string;\r
  title?: string;\r
  text?: string;\r
  /** The places: { name, area?, address, phone?, email?, hours, x?, y?, note? }. */\r
  locations?: Location[];\r
  /** Day names, Monday first. */\r
  days?: string[];\r
  directionsLabel?: string;\r
  openLabel?: string;\r
  closedLabel?: string;\r
  /** Use a 12-hour clock for times. */\r
  twelveHour?: boolean;\r
  /** Colour theme. Both use flat colours. */\r
  theme?: 'dark' | 'light';\r
  /** Accent colour for the pin, today's row and the button. */\r
  accent?: string;\r
  className?: string;\r
}\r
\r
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];\r
\r
const toMin = (t: string) => {\r
  const [h, m] = t.split(':').map(Number);\r
  return h! * 60 + (m || 0);\r
};\r
\r
const fmt = (t: string, twelve: boolean) => {\r
  if (!twelve) return t;\r
  const [h, m] = t.split(':').map(Number);\r
  const hh = h! % 12 || 12;\r
  return \`\${hh}\${m ? \`:\${String(m).padStart(2, '0')}\` : ''}\${h! < 12 || h === 24 ? 'am' : 'pm'}\`;\r
};\r
\r
// what to say about a place right now: open until, or when it opens next\r
function status(hours: (string | null)[], now: Date, days: string[], twelve: boolean, openLabel: string, closedLabel: string) {\r
  const today = (now.getDay() + 6) % 7; // Monday = 0\r
  const mins = now.getHours() * 60 + now.getMinutes();\r
  const span = hours[today];\r
  if (span) {\r
    const [a, b] = span.split('-');\r
    if (mins >= toMin(a!) && mins < toMin(b!)) return { open: true, text: \`\${openLabel}, closes at \${fmt(b!, twelve)}\` };\r
    if (mins < toMin(a!)) return { open: false, text: \`\${closedLabel}, opens today at \${fmt(a!, twelve)}\` };\r
  }\r
  for (let i = 1; i <= 7; i++) {\r
    const d = (today + i) % 7;\r
    const next = hours[d];\r
    if (next) {\r
      const when = i === 1 ? 'tomorrow' : days[d];\r
      return { open: false, text: \`\${closedLabel}, opens \${when} at \${fmt(next.split('-')[0]!, twelve)}\` };\r
    }\r
  }\r
  return { open: false, text: closedLabel };\r
}\r
\r
export default function LocationsHours({\r
  eyebrow = 'Visit us',\r
  title = 'Three studios, one team.',\r
  text = 'Walk in for a chat or book ahead. Every studio has free parking and step-free access.',\r
  locations = [\r
    {\r
      name: 'Harbour Street',\r
      area: 'Old Town',\r
      address: '14 Harbour Street, Portview',\r
      phone: '+1 (555) 014 7731',\r
      email: 'harbour@yourdomain.com',\r
      hours: ['08:30-18:00', '08:30-18:00', '08:30-20:00', '08:30-18:00', '08:30-17:00', '09:00-14:00', null],\r
      x: 34,\r
      y: 58,\r
      note: 'Parking at the back, two hours free.',\r
    },\r
    {\r
      name: 'Riverside',\r
      area: 'Mill Quarter',\r
      address: '2 Weaver Lane, Portview',\r
      phone: '+1 (555) 014 2290',\r
      hours: ['09:00-17:30', '09:00-17:30', '09:00-17:30', '09:00-19:00', '09:00-17:30', null, null],\r
      x: 68,\r
      y: 34,\r
      note: 'Across the bridge from the station.',\r
    },\r
    {\r
      name: 'Northgate',\r
      area: 'Hillside',\r
      address: '81 Northgate Road, Portview',\r
      phone: '+1 (555) 014 8812',\r
      hours: [null, '10:00-18:00', '10:00-18:00', '10:00-18:00', '10:00-18:00', '09:00-16:00', '10:00-14:00'],\r
      x: 22,\r
      y: 22,\r
      note: 'Open on Sundays.',\r
    },\r
  ],\r
  days = DAYS,\r
  directionsLabel = 'Get directions',\r
  openLabel = 'Open now',\r
  closedLabel = 'Closed',\r
  twelveHour = false,\r
  theme = 'light', // 'dark' | 'light'\r
  accent = '#92D4B0',\r
  className = '',\r
}: LocationsHoursProps) {\r
  const id = useId();\r
  const [selection, setSel] = useState(0);\r
  const sel = Math.min(selection, locations.length - 1);\r
  const [now, setNow] = useState<Date | null>(null); // set after mount so the server and browser agree\r
\r
  useEffect(() => {\r
    const first = requestAnimationFrame(() => setNow(new Date()));\r
    const t = setInterval(() => setNow(new Date()), 60_000);\r
    return () => {\r
      cancelAnimationFrame(first);\r
      clearInterval(t);\r
    };\r
  }, []);\r
\r
  const loc = locations[sel];\r
  if (!loc) return null;\r
  const today = now ? (now.getDay() + 6) % 7 : -1;\r
  const st = now ? status(loc.hours, now, days, twelveHour, openLabel, closedLabel) : null;\r
  const px = ((loc.x ?? 50) / 100) * 400;\r
  const py = ((loc.y ?? 50) / 100) * 300;\r
  // pan so the chosen pin sits near the middle, zoomed in a little\r
  const pan = \`translate(200px, 150px) scale(1.25) translate(\${-px}px, \${-py}px)\`;\r
\r
  return (\r
    <section\r
      data-locations-hours=""\r
      className={\`[container-type:inline-size] bg-[var(--lh-bg)] text-[color:var(--lh-fg)] \${className}\`}\r
      data-theme={theme}\r
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--lh-accent': \`var(--cg-accent, \${accent})\` } as CSSProperties}\r
    >\r
      <style>{STYLES}</style>\r
      <div className="max-w-[1240px] mx-auto p-[clamp(64px,9cqi,120px)_clamp(20px,5cqi,56px)]">\r
        <header className="flex flex-col items-start gap-[16px] max-w-[720px] mb-[clamp(32px,5cqi,56px)]">\r
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="font-mono [font-size:12px] tracking-[0.14em] uppercase text-[color:var(--lh-muted)]">{eyebrow}</span>}\r
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-0 [font-size:clamp(1.9rem,8cqi,3.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] [text-wrap:balance]">{title}</h2>\r
          {text && <p className="max-w-[32em] m-0 text-[color:var(--lh-muted)] [font-size:clamp(1rem,1.5cqi,1.125rem)] leading-[1.55]">{text}</p>}\r
        </header>\r
\r
        <div data-lh-layout="" className="grid gap-[18px]">\r
          <div data-lh-map="" className="relative aspect-[4/3] [border:1px_solid_var(--lh-line)] rounded-[24px] bg-[var(--lh-land)] overflow-hidden">\r
            <svg\r
              className="absolute inset-0 block w-full h-full"\r
              viewBox="0 0 400 300"\r
              preserveAspectRatio="xMidYMid slice"\r
              role="img"\r
              aria-label={\`Map showing \${loc.name}\`}\r
            >\r
              <g data-lh-pan="" className="[transition:transform_0.9s_cubic-bezier(0.65,0,0.25,1)]" style={{ transform: pan }}>\r
                <rect className="[fill:var(--lh-land)]" x="-400" y="-300" width="1200" height="900" />\r
                <path className="[fill:var(--lh-park)]" d="M40 200c30-24 80-20 96 6s-6 60-44 64-82-44-52-70z" />\r
                <path className="[fill:var(--lh-park)]" d="M300 190c24-10 58 0 62 28s-26 44-52 38-34-56-10-66z" />\r
                <path\r
                  className="fill-none [stroke:var(--lh-water)] [stroke-width:22] [stroke-linecap:round]"\r
                  d="M-400 120C-200 110 0 150 120 128S300 60 420 90 640 140 800 120"\r
                />\r
                {[-60, 30, 90, 150, 210, 270, 340, 400].map((x) => (\r
                  <path key={\`v\${x}\`} className="fill-none [stroke:var(--lh-street)] [stroke-width:5]" d={\`M\${x} -300 L\${x + 30} 600\`} />\r
                ))}\r
                {[-40, 40, 100, 170, 240, 320].map((y) => (\r
                  <path key={\`h\${y}\`} className="fill-none [stroke:var(--lh-street)] [stroke-width:5]" d={\`M-400 \${y} L800 \${y + 14}\`} />\r
                ))}\r
                <path\r
                  className="fill-none [stroke:var(--lh-road)] [stroke-width:7] [stroke-linecap:round] [stroke-linejoin:round]"\r
                  d="M-400 250 L120 200 L260 230 L800 150"\r
                />\r
                <path\r
                  className="fill-none [stroke:var(--lh-road)] [stroke-width:7] [stroke-linecap:round] [stroke-linejoin:round]"\r
                  d="M180 -300 L200 80 L170 600"\r
                />\r
                {locations.map((l, i) => {\r
                  const x = ((l.x ?? 50) / 100) * 400;\r
                  const y = ((l.y ?? 50) / 100) * 300;\r
                  const on = i === sel;\r
                  return (\r
                    <g\r
                      key={l.name}\r
                      data-lh-pin=""\r
                      className="cursor-pointer"\r
                      data-on={on || undefined}\r
                      transform={\`translate(\${x} \${y})\`}\r
                      onClick={() => setSel(i)}\r
                      aria-hidden="true"\r
                    >\r
                      {on && (\r
                        <circle\r
                          data-lh-pulse=""\r
                          className="[fill:var(--lh-accent)] opacity-[0.4] [transform-box:fill-box] [transform-origin:center] [animation:lh-pulse_2s_ease-out_infinite]"\r
                          r="10"\r
                        />\r
                      )}\r
                      <path\r
                        data-lh-marker=""\r
                        className="[fill:var(--lh-card)] [stroke:var(--lh-muted)] [stroke-width:1.4] [transition:fill_0.3s,stroke_0.3s]"\r
                        d="M0 0c-6-7-10-11.5-10-17a10 10 0 0 1 20 0c0 5.5-4 10-10 17z"\r
                      />\r
                      <circle data-lh-dot="" className="[fill:var(--lh-muted)]" cy="-17" r="3.6" />\r
                      {on && (\r
                        <text\r
                          className="[fill:var(--lh-fg)] [font-size:11px] font-semibold [paint-order:stroke] [stroke:var(--lh-land)] [stroke-width:4px] [stroke-linejoin:round] motion-reduce:animate-none [animation:lh-in_0.5s_0.5s_both]"\r
                          y="-34"\r
                          textAnchor="middle"\r
                        >\r
                          {l.name}\r
                        </text>\r
                      )}\r
                    </g>\r
                  );\r
                })}\r
              </g>\r
            </svg>\r
          </div>\r
\r
          <div className="flex flex-col gap-[14px] min-w-[0]">\r
            {locations.length > 1 && (\r
              <div className="flex gap-[8px] overflow-x-auto [scrollbar-width:none]" role="tablist" aria-label="Locations"\r
                onKeyDown={(event) => {\r
                  const count = locations.length;\r
                  let next = sel;\r
                  switch (event.key) {\r
                    case 'Home': next = 0; break;\r
                    case 'End': next = count - 1; break;\r
                    case 'ArrowLeft': next = (sel + count - 1) % count; break;\r
                    case 'ArrowRight': next = (sel + 1) % count; break;\r
                    default: return;\r
                  }\r
                  event.preventDefault();\r
                  setSel(next);\r
                  event.currentTarget.querySelectorAll('button')[next]?.focus();\r
                }}>\r
                {locations.map((l, i) => (\r
                  <button style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}\r
                    key={l.name}\r
                    type="button"\r
                    role="tab" id={id + '-tab-' + i} aria-controls={id + '-panel'} tabIndex={i === sel ? 0 : -1}\r
                    data-lh-tab=""\r
                    className="flex flex-col items-start gap-[2px] flex-none p-[10px_16px] [border:1px_solid_var(--lh-line)] rounded-[16px] bg-transparent text-inherit [font:inherit] text-left cursor-pointer [transition:background-color_0.2s,border-color_0.2s,color_0.2s]"\r
                    aria-selected={i === sel}\r
                    onClick={() => setSel(i)}\r
                  >\r
                    <span className="[font-size:15px] font-semibold whitespace-nowrap">{l.name}</span>\r
                    {l.area && <span className="[font-size:12px] opacity-[0.65] whitespace-nowrap">{l.area}</span>}\r
                  </button>\r
                ))}\r
              </div>\r
            )}\r
\r
            <div\r
              className="flex flex-col p-[clamp(22px,3cqi,32px)] [border:1px_solid_var(--lh-line)] rounded-[24px] bg-[var(--lh-card)] motion-reduce:animate-none [animation:lh-in_0.5s_cubic-bezier(0.2,0.8,0.2,1)_both]"\r
              key={sel}\r
              role="tabpanel" id={id + '-panel'} aria-labelledby={id + '-tab-' + sel}\r
            >\r
              <div\r
                data-lh-status=""\r
                className="inline-flex items-center gap-[10px] self-start p-[7px_12px] rounded-full bg-[var(--lh-street)] text-[color:var(--lh-muted)] [font-size:13px]"\r
                data-open={st?.open || undefined}\r
              >\r
                <span data-lh-led="" className="w-[8px] h-[8px] rounded-full bg-[var(--lh-muted)]" aria-hidden="true" />\r
                {st ? st.text : 'Opening hours'}\r
              </div>\r
              <h3 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="m-[18px_0_0] [font-size:clamp(1.5rem,3cqi,2rem)] font-semibold leading-[1.05] tracking-[-0.03em]">{loc.name}</h3>\r
              <p className="m-[8px_0_0] text-[color:var(--lh-muted)] [font-size:15px] leading-[1.5]">{loc.address}</p>\r
              {(loc.phone || loc.email) && (\r
                <div className="flex flex-wrap gap-[6px_18px] mt-[10px]">\r
                  {loc.phone && (\r
                    <a\r
                      data-lh-link=""\r
                      className="text-inherit [font-size:15px] [text-decoration:underline] [text-decoration-color:var(--lh-line)] [text-underline-offset:4px] [transition:text-decoration-color_0.2s]"\r
                      href={\`tel:\${loc.phone.replace(/[^+\\d]/g, '')}\`}\r
                    >\r
                      {loc.phone}\r
                    </a>\r
                  )}\r
                  {loc.email && (\r
                    <a\r
                      data-lh-link=""\r
                      className="text-inherit [font-size:15px] [text-decoration:underline] [text-decoration-color:var(--lh-line)] [text-underline-offset:4px] [transition:text-decoration-color_0.2s]"\r
                      href={\`mailto:\${loc.email}\`}\r
                    >\r
                      {loc.email}\r
                    </a>\r
                  )}\r
                </div>\r
              )}\r
\r
              <ul className="grid m-[22px_0_0] p-0 [border-top:1px_solid_var(--lh-line)] list-none">\r
                {days.map((d, i) => {\r
                  const span = loc.hours[i];\r
                  return (\r
                    <li\r
                      key={d}\r
                      data-lh-day=""\r
                      className="relative flex justify-between gap-[12px] p-[10px_0] [border-bottom:1px_solid_var(--lh-line)] [font-size:14px] tabular-nums"\r
                      data-today={i === today || undefined}\r
                      data-closed={!span || undefined}\r
                    >\r
                      <span className="min-w-[0]">{d}</span>\r
                      <span className="whitespace-nowrap">\r
                        {span\r
                          ? span\r
                              .split('-')\r
                              .map((t) => fmt(t, twelveHour))\r
                              .join(' to ')\r
                          : closedLabel}\r
                      </span>\r
                    </li>\r
                  );\r
                })}\r
              </ul>\r
\r
              <div className="flex flex-wrap items-center gap-[12px_18px] mt-[22px]">\r
                <a\r
                  data-lh-button=""\r
                  className="inline-flex items-center gap-[10px] h-[46px] p-[0_20px] rounded-full bg-[var(--lh-accent)] text-[color:var(--lh-ink)] [font-size:15px] font-semibold no-underline whitespace-nowrap [transition:transform_0.3s_cubic-bezier(0.3,1.6,0.5,1)]"\r
                  href={\`https://www.google.com/maps/search/?api=1&query=\${encodeURIComponent(loc.address)}\`}\r
                  target="_blank"\r
                  rel="noreferrer"\r
                >\r
                  {directionsLabel}\r
                  <span aria-hidden="true">↗</span>\r
                </a>\r
                {loc.note && <span className="text-[color:var(--lh-muted)] [font-size:13px]">{loc.note}</span>}\r
              </div>\r
            </div>\r
          </div>\r
        </div>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};