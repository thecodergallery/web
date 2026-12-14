import { useEffect, useMemo, useRef, useState } from 'react';

const STYLES = `[data-local-template]{--lb-bg:#16110d;--lb-band:#1e1712;--lb-fg:#f4ebdd;--lb-muted:rgba(244,235,221,0.62);--lb-line:rgba(244,235,221,0.14);--lb-card:#211a14;--lb-ink:#16110d;--lb-serif:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif;--lb-script:'Snell Roundhand','Segoe Script','Brush Script MT',cursive;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif}
[data-local-template][data-theme='light']{--lb-bg:#f7f0e4;--lb-band:#efe4d2;--lb-fg:#2a1f17;--lb-muted:rgba(42,31,23,0.64);--lb-line:rgba(42,31,23,0.15);--lb-card:#fffaf1}
[data-local-template] [data-reveal]{opacity:0;transform:translateY(24px);transition:opacity 0.8s ease,transform 0.8s cubic-bezier(0.2,0.8,0.2,1)}
[data-local-template] [data-reveal][data-shown]{opacity:1;transform:none}
[data-lb-nav][data-scrolled],[data-lb-nav][data-open]{border-color:var(--lb-line);background:color-mix(in srgb,var(--lb-bg) 88%,transparent);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
[data-lb-nav][data-open] [data-lb-links]{opacity:1;visibility:visible;transform:none}
[data-lb-book-btn]:hover{background:var(--lb-accent);color:var(--lb-ink)}
[data-lb-nav][data-open] [data-lb-burger-line]:nth-child(1){transform:translateY(6.5px) rotate(45deg)}
[data-lb-nav][data-open] [data-lb-burger-line]:nth-child(2){opacity:0}
[data-lb-nav][data-open] [data-lb-burger-line]:nth-child(3){transform:translateY(-6.5px) rotate(-45deg)}
[data-lb-glow][data-second]{top:auto;bottom:10%;left:auto;right:4%;width:34cqi;background:radial-gradient(circle,rgba(255,190,110,0.35),transparent 65%);animation-duration:4.4s;animation-delay:-2s}
[data-lb-open][data-on] [data-lb-open-dot]{background:#7fd08f;box-shadow:0 0 0 4px rgba(127,208,143,0.2)}
[data-lb-btn]{font:inherit;font-size:15px;font-weight:650}
[data-lb-btn]:hover{transform:translateY(-2px);box-shadow:0 12px 30px -12px var(--lb-accent)}
[data-lb-special]::after{content:'';width:6px;height:6px;border-radius:50%;background:var(--lb-accent)}
[data-lb-tab]::after{content:'';position:absolute;left:8px;right:8px;bottom:4px;height:1.5px;background:var(--lb-accent);transform:scaleX(0);transition:transform 0.35s cubic-bezier(0.2,0.8,0.2,1)}
[data-lb-tab][data-on]{color:var(--lb-fg)}
[data-lb-tab][data-on]::after{transform:scaleX(1)}
[data-lb-story-lead]::first-letter{float:left;margin:0.08em 0.1em 0 0;color:var(--lb-accent);font-size:3.4em;line-height:0.8}
[data-lb-photo]::before{content:'';position:absolute;inset:0;z-index:-1;background:inherit;transition:transform 0.8s cubic-bezier(0.2,0.8,0.2,1)}
[data-lb-photo]:hover::before{transform:scale(1.08)}
[data-lb-photo][data-tone='1']{background:radial-gradient(22% 18% at 30% 55%,#f3e0c2,transparent 70%),radial-gradient(22% 18% at 68% 50%,#e9c99e,transparent 70%),linear-gradient(160deg,#8c5a3c,#4a2f21)}
[data-lb-photo][data-tone='2']{background:repeating-radial-gradient(circle at 50% 55%,#f2d49b 0 4px,#e3be7c 4px 9px),#d9b06d}
[data-lb-photo][data-tone='3']{background:radial-gradient(8px 8px at 20% 30%,#ffe8b0,transparent),radial-gradient(8px 8px at 50% 22%,#ffe8b0,transparent),radial-gradient(8px 8px at 80% 32%,#ffe8b0,transparent),linear-gradient(180deg,#24324a 0 55%,#4a6a3c 55% 100%)}
[data-lb-photo][data-tone='4']{background:repeating-linear-gradient(90deg,#3c1b22 0 18px,#5a2a2e 18px 22px,#2b1418 22px 40px),#3c1b22}
[data-lb-photo][data-size='tall']{grid-row:span 2}
[data-lb-photo][data-size='wide']{grid-column:span 2}
[data-lb-photo][data-size='full']{grid-column:1 / -1}
[data-lb-street][data-cross]{top:-10%;left:42%;width:18px;height:120%;transform:rotate(12deg)}
[data-lb-pin]::after{content:'';position:absolute;inset:6px;border-radius:50%;background:var(--lb-ink)}
[data-lb-hours-row][data-today]{border-radius:10px;border-bottom-color:transparent;background:color-mix(in srgb,var(--lb-accent) 18%,transparent);font-weight:650}
[data-lb-step-btn]:disabled{opacity:0.35;cursor:default}
[data-lb-chip]{font:inherit;font-size:14px}
[data-lb-chip][data-on]{border-color:var(--lb-accent);background:var(--lb-accent);color:var(--lb-ink)}
[data-lb-input]{font:inherit;font-size:15px}
[data-lb-input]:focus{border-color:var(--lb-accent);outline:none}
[data-lb-footer-mid] [data-lb-sprig]{width:40px;height:40px}
[data-lb-footer-link]:hover{color:var(--lb-accent)}
@container (min-width:600px){[data-lb-book-btn]{display:inline-flex}[data-lb-tab]{padding:10px 16px;font-size:19px}[data-lb-tab]::after{left:16px;right:16px}[data-lb-chips]{gap:8px}[data-lb-chip]{min-width:64px;padding:10px 14px}[data-lb-gallery]{grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:200px}[data-lb-inputs]{grid-template-columns:1fr 1fr}[data-lb-footer-inner]{grid-template-columns:1fr auto 1fr;align-items:center}[data-lb-footer-col]{align-items:flex-start;text-align:left}[data-lb-footer-col][data-end]{align-items:flex-end;text-align:right}}
@container (min-width:900px){[data-lb-nav]{display:grid;grid-template-columns:1fr auto 1fr}[data-lb-burger],[data-lb-link][data-mobile]{display:none}[data-lb-links]{position:static;flex-direction:row;gap:26px;padding:0;border:0;background:transparent;opacity:1;visibility:visible;transform:none}[data-lb-link]{padding:0;border:0;font-family:inherit;font-size:14px;background:linear-gradient(var(--lb-accent),var(--lb-accent)) 0 100% / 0 1px no-repeat;transition:background-size 0.3s ease}[data-lb-link]:hover{background-size:100% 1px}[data-lb-brand]{flex-direction:column;gap:2px}[data-lb-dishes]{grid-template-columns:repeat(2,minmax(0,1fr))}[data-lb-story-inner]{grid-template-columns:minmax(0,1.4fr) minmax(0,0.6fr);gap:80px}[data-lb-visit]{grid-template-columns:minmax(0,1.1fr) minmax(0,0.9fr);gap:64px;align-items:center}[data-lb-map]{min-height:460px}[data-lb-ticket]{grid-template-columns:minmax(0,0.8fr) minmax(0,1.2fr);gap:56px}}
@keyframes lb-flicker{0%{opacity:0.7;transform:scale(1)}50%{opacity:1;transform:scale(1.06) translate(2%,-2%)}100%{opacity:0.8;transform:scale(0.97) translate(-2%,1%)}}
@keyframes lb-rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes lb-marquee{to{transform:translateX(-50%)}}
@keyframes lb-drop{from{opacity:0;transform:translate(-50%,-260%) rotate(-45deg)}to{opacity:1;transform:translate(-50%,-100%) rotate(-45deg)}}
@keyframes lb-bump{from{transform:scale(1.3)}to{transform:none}}
@media (prefers-reduced-motion:reduce){[data-local-template] *,[data-local-template] *::before,[data-local-template] *::after,[data-local-template] [data-reveal]{animation:none !important;transition:none !important}[data-local-template] [data-reveal]{opacity:1;transform:none}}`;

/**
 * LocalBusinessTemplate — a whole site for a neighbourhood restaurant, with
 * sections made only for it: a split navbar with the name in the middle, a
 * warm hero with a line of tonight's specials, a menu in tabs with dotted
 * price lines, the story of the place, a photo wall, a visit block with a
 * small map and opening hours that know if you are open now, a table booking
 * card with a guest counter, and a footer. Change the words right here to fit
 * a café, bakery, bar or shop. Dark or light theme, one accent colour.
 * Tailwind CSS (v3 or v4). Zero dependencies.
 */

const SPECIALS = [
  'Tonight: wood-fired octopus',
  'Fresh burrata from Puglia',
  'Lamb shoulder, 12 hours',
  'Natural wines by the glass',
  'Fig and honey tart',
];

const MENU = {
  Starters: [
    { name: 'Charred flatbread', text: 'Whipped feta, chilli honey, za’atar', price: '9', tags: ['V'] },
    { name: 'Burrata', text: 'Blood orange, pistachio, basil oil', price: '14', tags: ['V', 'GF'] },
    { name: 'Grilled octopus', text: 'Smoked paprika, potato, lemon', price: '17', tags: ['GF'] },
    { name: 'Crispy artichokes', text: 'Aioli, parsley, sea salt', price: '11', tags: ['V'] },
  ],
  Mains: [
    { name: 'Lamb shoulder', text: 'Slow roasted for 12 hours, herbs, yoghurt', price: '29', tags: ['GF'] },
    { name: 'Whole sea bream', text: 'From the wood oven, fennel, capers', price: '27', tags: ['GF'] },
    { name: 'Wild mushroom orzo', text: 'Brown butter, parmesan, thyme', price: '21', tags: ['V'] },
    { name: 'Half chicken', text: 'Lemon, garlic, charred greens', price: '24', tags: ['GF'] },
  ],
  Desserts: [
    { name: 'Fig and honey tart', text: 'Crème fraîche, thyme', price: '10', tags: ['V'] },
    { name: 'Olive oil cake', text: 'Orange, mascarpone', price: '9', tags: ['V'] },
    { name: 'Dark chocolate mousse', text: 'Sea salt, hazelnut', price: '10', tags: ['V', 'GF'] },
  ],
  Drinks: [
    { name: 'House negroni', text: 'Gin, bitter, vermouth, orange', price: '13' },
    { name: 'Natural wine', text: 'Ask about tonight’s bottles', price: '11' },
    { name: 'Smoked lemonade', text: 'Rosemary, soda, no alcohol', price: '6' },
  ],
};

const FACTS = [
  { value: '2014', label: 'Opened on this corner' },
  { value: '450°', label: 'Wood oven, every night' },
  { value: '12', label: 'Local farms we buy from' },
];

const GALLERY = [
  { caption: 'The wood oven', tone: '0', size: 'tall' },
  { caption: 'Sunday lunch', tone: '1', size: '' },
  { caption: 'Fresh pasta', tone: '2', size: '' },
  { caption: 'The terrace', tone: '3', size: 'wide' },
  { caption: 'Natural wine wall', tone: '4', size: 'full' },
];

const HOURS = [
  { day: 'Sunday', open: 12, close: 21 },
  { day: 'Monday', open: null, close: null },
  { day: 'Tuesday', open: 17, close: 23 },
  { day: 'Wednesday', open: 17, close: 23 },
  { day: 'Thursday', open: 17, close: 23 },
  { day: 'Friday', open: 12, close: 24 },
  { day: 'Saturday', open: 12, close: 24 },
];

const SLOTS = ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'];

const clockHour = (h) => (h === 24 ? 'midnight' : `${h > 12 ? h - 12 : h} ${h >= 12 ? 'pm' : 'am'}`);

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

export default function LocalBusinessTemplate({
  brand = 'Olive & Ash',
  theme = 'dark', // 'dark' | 'light'
  accent = '#D98E6E',
  height = '100svh',
  scrollContainer,
  className = '',
}) {
  const root = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [tab, setTab] = useState('Starters');
  const [guests, setGuests] = useState(2);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState('19:30');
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

  // the next four evenings the restaurant is open
  const days = useMemo(() => {
    const out = [];
    const d = new Date(now ?? Date.UTC(2026, 0, 6));
    while (out.length < 4) {
      if (HOURS[d.getDay()].open !== null) {
        const isToday = !!now && d.toDateString() === now.toDateString();
        out.push({
          name: isToday ? 'Tonight' : d.toLocaleDateString('en-US', { weekday: 'short' }),
          date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        });
      }
      d.setDate(d.getDate() + 1);
    }
    return out;
  }, [now]);

  const today = now ? now.getDay() : -1;
  const h = now ? now.getHours() + now.getMinutes() / 60 : -1;
  const hours = HOURS[today];
  const isOpen = !!hours && hours.open !== null && hours.close !== null && h >= hours.open && h < hours.close;
  const status = !now
    ? 'Open from 5 pm'
    : isOpen
      ? `Open now until ${clockHour(hours.close ?? 0)}`
      : 'Closed right now';

  const book = (e) => {
    e.preventDefault();
    setBooked(true);
  };
  const go = () => setMenu(false);
  const year = new Date().getFullYear();

  return (
    <div
      ref={root}
      data-local-template=""
      className={`[container-type:inline-size] relative [overflow-x:clip] bg-[var(--lb-bg)] text-[color:var(--lb-fg)] ${className}`}
      data-theme={theme}
      style={{ '--lb-accent': accent }}
    >
      <style>{STYLES}</style>
      <header
        data-lb-nav=""
        className="sticky top-[0] z-[20] flex items-center gap-[12px] h-[72px] p-[0_clamp(16px,4cqi,48px)] [border-bottom:1px_solid_transparent] [box-sizing:border-box] [transition:background_0.35s_ease,border-color_0.35s_ease]"
        data-scrolled={scrolled || undefined}
        data-open={menu || undefined}
      >
        <nav
          data-lb-links=""
          className="absolute top-[100%] left-[0] right-[0] flex flex-col p-[12px_clamp(16px,4cqi,48px)_24px] [border-bottom:1px_solid_var(--lb-line)] bg-[var(--lb-bg)] opacity-[0] [visibility:hidden] [transform:translateY(-8px)] [transition:opacity_0.3s_ease,transform_0.3s_ease,visibility_0.3s]"
          aria-label="Main"
        >
          <a
            data-lb-link=""
            className="p-[12px_0] [border-bottom:1px_solid_var(--lb-line)] text-inherit [font-family:var(--lb-serif)] [font-size:26px] no-underline"
            href="#menu"
            onClick={go}
          >
            Menu
          </a>
          <a
            data-lb-link=""
            className="p-[12px_0] [border-bottom:1px_solid_var(--lb-line)] text-inherit [font-family:var(--lb-serif)] [font-size:26px] no-underline"
            href="#story"
            onClick={go}
          >
            Our story
          </a>
          <a
            data-lb-link=""
            className="p-[12px_0] [border-bottom:1px_solid_var(--lb-line)] text-inherit [font-family:var(--lb-serif)] [font-size:26px] no-underline"
            href="#visit"
            onClick={go}
          >
            Visit
          </a>
          <a
            data-lb-link=""
            className="p-[12px_0] [border-bottom:1px_solid_var(--lb-line)] text-inherit [font-family:var(--lb-serif)] [font-size:26px] no-underline"
            data-mobile=""
            href="#book"
            onClick={go}
          >
            Book a table
          </a>
        </nav>
        <a data-lb-brand="" className="inline-flex items-center gap-[8px] text-inherit no-underline" href="#top">
          <svg
            data-lb-sprig=""
            className="w-[26px] h-[26px] fill-none [stroke:var(--lb-accent)] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
            viewBox="0 0 32 32"
            aria-hidden="true"
          >
            <path d="M16 30V6" />
            <path d="M16 12c-4-1-7-4-7-8 4 0 7 3 7 8z" />
            <path d="M16 18c4-1 7-4 7-8-4 0-7 3-7 8z" />
            <path d="M16 24c-4-1-7-4-7-8 4 0 7 3 7 8z" />
          </svg>
          <span className="[font-family:var(--lb-serif)] [font-size:22px] tracking-[-0.01em] whitespace-nowrap">
            {brand}
          </span>
        </a>
        <div className="flex items-center gap-[10px] ml-[auto]">
          <a
            data-lb-book-btn=""
            className="hidden p-[10px_18px] [border:1px_solid_var(--lb-accent)] rounded-full text-inherit [font-size:14px] no-underline [transition:background_0.3s_ease,color_0.3s_ease]"
            href="#book"
          >
            Book a table
          </a>
          <button
            data-lb-burger=""
            className="flex flex-col justify-center gap-[5px] w-[40px] h-[40px] p-[0_9px] border-0 bg-transparent cursor-pointer [box-sizing:border-box]"
            type="button"
            aria-expanded={menu}
            aria-label="Menu"
            onClick={() => setMenu((m) => !m)}
          >
            <span
              data-lb-burger-line=""
              className="h-[1.5px] bg-[var(--lb-fg)] [transition:transform_0.3s_ease,opacity_0.3s_ease]"
            />
            <span
              data-lb-burger-line=""
              className="h-[1.5px] bg-[var(--lb-fg)] [transition:transform_0.3s_ease,opacity_0.3s_ease]"
            />
            <span
              data-lb-burger-line=""
              className="h-[1.5px] bg-[var(--lb-fg)] [transition:transform_0.3s_ease,opacity_0.3s_ease]"
            />
          </button>
        </div>
      </header>

      <section
        id="top"
        className="relative flex flex-col justify-end mt-[-72px] overflow-hidden [background:radial-gradient(120%_80%_at_50%_120%,color-mix(in_srgb,var(--lb-accent)_35%,transparent),transparent_60%),linear-gradient(180deg,var(--lb-band),var(--lb-bg))] [box-sizing:border-box]"
        style={{ minHeight: height }}
      >
        <div
          data-lb-glow=""
          className="absolute top-[18%] left-[8%] w-[46cqi] aspect-[1] rounded-full [background:radial-gradient(circle,color-mix(in_srgb,var(--lb-accent)_45%,transparent),transparent_65%)] [filter:blur(30px)] [animation:lb-flicker_6s_ease-in-out_infinite_alternate]"
          aria-hidden="true"
        />
        <div
          data-lb-glow=""
          className="absolute top-[18%] left-[8%] w-[46cqi] aspect-[1] rounded-full [background:radial-gradient(circle,color-mix(in_srgb,var(--lb-accent)_45%,transparent),transparent_65%)] [filter:blur(30px)] [animation:lb-flicker_6s_ease-in-out_infinite_alternate]"
          data-second=""
          aria-hidden="true"
        />
        <div className="relative flex flex-col items-center gap-[22px] m-[auto_0] p-[120px_clamp(16px,4cqi,48px)_48px] text-center">
          <span
            data-lb-open=""
            className="inline-flex items-center gap-[8px] p-[7px_14px] [border:1px_solid_var(--lb-line)] rounded-full [background:color-mix(in_srgb,var(--lb-bg)_50%,transparent)] [font-size:13px] [animation:lb-rise_0.8s_ease_both]"
            data-on={isOpen || undefined}
          >
            <span
              data-lb-open-dot=""
              className="w-[8px] h-[8px] rounded-full bg-[var(--lb-muted)]"
              aria-hidden="true"
            />
            {status}
          </span>
          <h1 className="m-0 [font-family:var(--lb-serif)] [font-size:clamp(3.2rem,12cqi,8.5rem)] font-normal leading-[0.95] tracking-[-0.035em] [animation:lb-rise_1s_0.1s_cubic-bezier(0.2,0.8,0.2,1)_both]">
            Wood fire.
            <br />
            <em className="text-[color:var(--lb-accent)]">Slow food.</em>
          </h1>
          <p className="max-w-[30em] m-0 text-[color:var(--lb-muted)] [font-size:clamp(1rem,2cqi,1.15rem)] leading-[1.6] [animation:lb-rise_1s_0.2s_ease_both]">
            A neighbourhood kitchen cooking over olive wood since 2014. Small plates, big tables and a wine list we
            love.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-[18px] [animation:lb-rise_1s_0.3s_ease_both]">
            <a
              data-lb-btn=""
              className="inline-flex items-center justify-center min-h-[50px] p-[0_26px] border-0 rounded-full bg-[var(--lb-accent)] text-[color:var(--lb-ink)] no-underline cursor-pointer [transition:transform_0.2s_ease,box-shadow_0.3s_ease]"
              href="#book"
            >
              Book a table
            </a>
            <a
              className="text-inherit [font-size:15px] [text-decoration:underline] [text-decoration-color:var(--lb-accent)] [text-underline-offset:6px]"
              href="#menu"
            >
              See the menu →
            </a>
          </div>
        </div>
        <div
          className="relative overflow-hidden p-[14px_0] [border-top:1px_solid_var(--lb-line)] [background:color-mix(in_srgb,var(--lb-bg)_60%,transparent)]"
          aria-label="Tonight's specials"
        >
          <div className="flex w-[max-content] [animation:lb-marquee_34s_linear_infinite]">
            {[...SPECIALS, ...SPECIALS].map((s, i) => (
              <span
                key={i}
                data-lb-special=""
                className="inline-flex items-center gap-[26px] pr-[26px] [font-family:var(--lb-serif)] [font-size:18px] italic whitespace-nowrap"
                aria-hidden={i >= SPECIALS.length || undefined}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className="max-w-[1160px] mx-auto p-[clamp(64px,10cqi,120px)_clamp(16px,4cqi,48px)]">
        <div className="flex flex-col items-center gap-[4px] mb-[32px] text-center" data-reveal="">
          <span className="text-[color:var(--lb-accent)] [font-family:var(--lb-script)] [font-size:clamp(1.3rem,3cqi,1.7rem)]">
            from the kitchen
          </span>
          <h2 className="m-0 [font-family:var(--lb-serif)] [font-size:clamp(2.4rem,7cqi,4.4rem)] font-normal leading-none tracking-[-0.03em]">
            The menu
          </h2>
        </div>
        <div className="flex justify-center flex-wrap gap-[4px] mb-[36px]" role="tablist" aria-label="Menu">
          {Object.keys(MENU).map((t) => (
            <button
              key={t}
              data-lb-tab=""
              className="relative p-[10px_8px] border-0 bg-transparent text-[color:var(--lb-muted)] [font-family:var(--lb-serif)] [font-size:17px] cursor-pointer [transition:color_0.25s_ease]"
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
        <ul
          data-lb-dishes=""
          className="grid gap-[26px_56px] max-w-[980px] mx-auto p-0 list-none"
          role="tabpanel"
          key={tab}
        >
          {MENU[tab].map((d, i) => (
            <li
              key={d.name}
              className="flex flex-col gap-[6px] [animation:lb-rise_0.55s_calc(var(--lb-i)_*_70ms)_cubic-bezier(0.2,0.8,0.2,1)_both]"
              style={{ '--lb-i': i }}
            >
              <div className="flex items-baseline gap-[10px]">
                <span className="[font-family:var(--lb-serif)] [font-size:21px]">{d.name}</span>
                <span
                  className="flex-1 min-w-[20px] [border-bottom:2px_dotted_var(--lb-line)] [transform:translateY(-4px)]"
                  aria-hidden="true"
                />
                <span className="text-[color:var(--lb-accent)] [font-family:var(--lb-serif)] [font-size:21px] tabular-nums">
                  {d.price}
                </span>
              </div>
              <p className="flex flex-wrap items-center gap-[6px] m-0 text-[color:var(--lb-muted)] [font-size:14px]">
                {d.text}
                {d.tags?.map((t) => (
                  <span
                    key={t}
                    className="p-[1px_6px] [border:1px_solid_var(--lb-line)] rounded-[4px] [font-size:10px] font-bold tracking-[0.06em]"
                    title={t === 'V' ? 'Vegetarian' : 'Gluten free'}
                  >
                    {t}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
        <p className="m-[40px_0_0] text-[color:var(--lb-muted)] [font-size:13px] text-center">
          V vegetarian · GF gluten free · Tell us about any allergies.
        </p>
      </section>

      <section id="story" className="p-[clamp(64px,10cqi,120px)_clamp(16px,4cqi,48px)] bg-[var(--lb-band)]">
        <div data-lb-story-inner="" className="grid gap-[48px] max-w-[1160px] mx-auto">
          <div className="flex flex-col gap-[18px]" data-reveal="">
            <span className="text-[color:var(--lb-accent)] [font-family:var(--lb-script)] [font-size:clamp(1.3rem,3cqi,1.7rem)]">
              our story
            </span>
            <p
              data-lb-story-lead=""
              className="m-0 [font-family:var(--lb-serif)] [font-size:clamp(1.5rem,3.6cqi,2.3rem)] leading-[1.3]"
            >
              We opened {brand} with one oven, eight tables and a simple idea: cook what the farms bring us, over real
              fire, and let people stay as long as they like.
            </p>
            <p className="max-w-[34em] m-0 text-[color:var(--lb-muted)] [font-size:16px] leading-[1.7]">
              Ten years on the tables are fuller, the oven is the same, and Chef Marta still drives to the market every
              Tuesday at six.
            </p>
            <span className="text-[color:var(--lb-accent)] [font-family:var(--lb-script)] [font-size:30px]">
              Marta &amp; Luis
            </span>
          </div>
          <dl className="grid gap-[0] m-0 [align-self:center]" data-reveal="">
            {FACTS.map((f) => (
              <div
                key={f.label}
                className="flex flex-col-reverse gap-[4px] p-[22px_0] [border-top:1px_solid_var(--lb-line)]"
              >
                <dt className="text-[color:var(--lb-muted)] [font-size:14px]">{f.label}</dt>
                <dd className="m-0 [font-family:var(--lb-serif)] [font-size:clamp(2.6rem,6cqi,3.6rem)] leading-none">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="max-w-[1160px] mx-auto p-[clamp(64px,10cqi,120px)_clamp(16px,4cqi,48px)]" aria-label="Photos">
        <div data-lb-gallery="" className="grid grid-cols-[repeat(2,minmax(0,1fr))] [grid-auto-rows:160px] gap-[10px]">
          {GALLERY.map((g) => (
            <figure
              key={g.caption}
              data-lb-photo=""
              className="relative flex items-end m-0 overflow-hidden rounded-[14px] [background:radial-gradient(40%_40%_at_50%_65%,#ffb15c,transparent_70%),radial-gradient(70%_50%_at_50%_100%,#6d2f17,transparent_70%),linear-gradient(180deg,#2a1a12,#110b08)] [isolation:isolate]"
              data-tone={g.tone}
              data-size={g.size || undefined}
              data-reveal=""
            >
              <figcaption className="m-[12px] p-[6px_12px] rounded-full [background:rgba(0,0,0,0.5)] text-[#ffffff] [font-family:var(--lb-serif)] [font-size:14px] italic [backdrop-filter:blur(6px)] [-webkit-backdrop-filter:blur(6px)]">
                {g.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="visit" className="max-w-[1160px] mx-auto p-[clamp(64px,10cqi,120px)_clamp(16px,4cqi,48px)]">
        <div data-lb-visit="" className="grid gap-[40px]">
          <div
            data-lb-map=""
            className="relative min-h-[300px] overflow-hidden [border:1px_solid_var(--lb-line)] rounded-[20px] [background:linear-gradient(var(--lb-line)_1px,transparent_1px)_0_0/40px_40px,linear-gradient(90deg,var(--lb-line)_1px,transparent_1px)_0_0/40px_40px,var(--lb-card)]"
            aria-hidden="true"
            data-reveal=""
          >
            <span
              data-lb-street=""
              className="absolute top-[58%] left-[-10%] w-[120%] h-[22px] [background:color-mix(in_srgb,var(--lb-fg)_12%,transparent)] [transform:rotate(-8deg)]"
            />
            <span
              data-lb-street=""
              className="absolute top-[58%] left-[-10%] w-[120%] h-[22px] [background:color-mix(in_srgb,var(--lb-fg)_12%,transparent)] [transform:rotate(-8deg)]"
              data-cross=""
            />
            <span className="absolute top-[12%] left-[8%] w-[26%] h-[30%] rounded-[16px] [background:rgba(120,170,100,0.25)]" />
            <span
              data-lb-pin=""
              className="absolute top-[50%] left-[46%] w-[22px] h-[22px] rounded-[50%_50%_50%_0] bg-[var(--lb-accent)] [transform:translate(-50%,-100%)_rotate(-45deg)] [animation:lb-drop_1s_0.4s_cubic-bezier(0.3,1.5,0.5,1)_both]"
            >
              <span className="absolute bottom-[18px] left-[18px] p-[6px_12px] rounded-[10px] bg-[var(--lb-fg)] text-[color:var(--lb-bg)] [font-family:var(--lb-serif)] [font-size:14px] whitespace-nowrap [transform:rotate(45deg)] [transform-origin:bottom_left]">
                {brand}
              </span>
            </span>
          </div>
          <div className="flex flex-col items-start gap-[14px]" data-reveal="">
            <span className="text-[color:var(--lb-accent)] [font-family:var(--lb-script)] [font-size:clamp(1.3rem,3cqi,1.7rem)]">
              come and see us
            </span>
            <h2 className="m-0 [font-family:var(--lb-serif)] [font-size:clamp(2.4rem,7cqi,4.4rem)] font-normal leading-none tracking-[-0.03em]">
              Visit
            </h2>
            <address className="text-[color:var(--lb-muted)] [font-size:16px] [font-style:normal] leading-[1.6]">
              18 Market Lane, Riverside
              <br />
              Five minutes from Central station
            </address>
            <ul className="w-full m-0 p-0 list-none">
              {HOURS.map((d, i) => (
                <li
                  key={d.day}
                  data-lb-hours-row=""
                  className="flex justify-between gap-[12px] p-[10px_12px] [border-bottom:1px_dashed_var(--lb-line)] [font-size:15px]"
                  data-today={i === today || undefined}
                >
                  <span>{d.day}</span>
                  <span>
                    {d.open === null || d.close === null ? 'Closed' : `${clockHour(d.open)} to ${clockHour(d.close)}`}
                  </span>
                </li>
              ))}
            </ul>
            <a
              className="text-inherit [font-size:15px] [text-decoration:underline] [text-decoration-color:var(--lb-accent)] [text-underline-offset:6px]"
              href="#visit"
            >
              Get directions →
            </a>
          </div>
        </div>
      </section>

      <section id="book" className="max-w-[1160px] mx-auto p-[clamp(64px,10cqi,120px)_clamp(16px,4cqi,48px)]">
        <div
          data-lb-ticket=""
          className="relative grid gap-[28px] p-[clamp(24px,4cqi,48px)] rounded-[28px] bg-[var(--lb-card)] [box-shadow:0_30px_60px_-40px_rgba(0,0,0,0.6)]"
          data-reveal=""
        >
          <div className="flex flex-col gap-[10px]">
            <span className="text-[color:var(--lb-accent)] [font-family:var(--lb-script)] [font-size:clamp(1.3rem,3cqi,1.7rem)]">
              reserve
            </span>
            <h2 className="m-0 [font-family:var(--lb-serif)] [font-size:clamp(2.4rem,7cqi,4.4rem)] font-normal leading-none tracking-[-0.03em]">
              Book a table
            </h2>
            <p className="m-0 text-[color:var(--lb-muted)] [font-size:15px] leading-[1.6]">
              For groups of nine or more, call us on (555) 014 2211.
            </p>
          </div>
          {booked ? (
            <div
              className="flex flex-col justify-center gap-[10px] text-[color:var(--lb-muted)] [font-size:16px] leading-[1.6] [animation:lb-rise_0.5s_ease_both]"
              role="status"
            >
              <span className="text-[color:var(--lb-accent)] [font-family:var(--lb-script)] [font-size:40px]">
                See you soon.
              </span>
              <span>
                Table for {guests}, {days[day]?.name.toLowerCase()} at {slot}. We sent the details to your phone.
              </span>
            </div>
          ) : (
            <form className="flex flex-col gap-[20px]" onSubmit={book}>
              <div className="flex flex-col gap-[10px]">
                <span className="text-[color:var(--lb-muted)] [font-size:12px] font-semibold tracking-[0.12em] uppercase">
                  Guests
                </span>
                <div className="inline-flex items-center self-start gap-[4px] p-[4px] [border:1px_solid_var(--lb-line)] rounded-full">
                  <button
                    data-lb-step-btn=""
                    className="w-[42px] h-[42px] border-0 rounded-full bg-[var(--lb-band)] text-inherit [font-size:20px] cursor-pointer"
                    type="button"
                    aria-label="Fewer guests"
                    disabled={guests <= 1}
                    onClick={() => setGuests(guests - 1)}
                  >
                    −
                  </button>
                  <span
                    className="min-w-[48px] [font-family:var(--lb-serif)] [font-size:26px] text-center [animation:lb-bump_0.3s_ease_both]"
                    key={guests}
                    aria-live="polite"
                  >
                    {guests}
                  </span>
                  <button
                    data-lb-step-btn=""
                    className="w-[42px] h-[42px] border-0 rounded-full bg-[var(--lb-band)] text-inherit [font-size:20px] cursor-pointer"
                    type="button"
                    aria-label="More guests"
                    disabled={guests >= 8}
                    onClick={() => setGuests(guests + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-[10px]">
                <span className="text-[color:var(--lb-muted)] [font-size:12px] font-semibold tracking-[0.12em] uppercase">
                  Day
                </span>
                <div data-lb-chips="" className="flex flex-wrap gap-[6px]">
                  {days.map((d, i) => (
                    <button
                      key={d.date}
                      data-lb-chip=""
                      className="inline-flex flex-col items-center gap-[2px] min-w-[56px] p-[10px_10px] [border:1px_solid_var(--lb-line)] rounded-[14px] bg-transparent text-inherit cursor-pointer [transition:background_0.2s_ease,color_0.2s_ease,border-color_0.2s_ease]"
                      type="button"
                      data-on={day === i || undefined}
                      aria-pressed={day === i}
                      onClick={() => setDay(i)}
                    >
                      <strong className="[font-size:14px]">{d.name}</strong>
                      <span className="[font-size:12px] opacity-[0.7]">{d.date}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-[10px]">
                <span className="text-[color:var(--lb-muted)] [font-size:12px] font-semibold tracking-[0.12em] uppercase">
                  Time
                </span>
                <div data-lb-chips="" className="flex flex-wrap gap-[6px]">
                  {SLOTS.map((t) => (
                    <button
                      key={t}
                      data-lb-chip=""
                      className="inline-flex flex-col items-center gap-[2px] min-w-[56px] p-[10px_10px] [border:1px_solid_var(--lb-line)] rounded-[14px] bg-transparent text-inherit cursor-pointer [transition:background_0.2s_ease,color_0.2s_ease,border-color_0.2s_ease]"
                      type="button"
                      data-on={slot === t || undefined}
                      aria-pressed={slot === t}
                      onClick={() => setSlot(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div data-lb-inputs="" className="grid gap-[10px]">
                <input
                  data-lb-input=""
                  className="w-full h-[50px] p-[0_16px] [border:1px_solid_var(--lb-line)] rounded-[12px] bg-[var(--lb-bg)] text-inherit [box-sizing:border-box]"
                  required
                  placeholder="Name"
                  aria-label="Name"
                />
                <input
                  data-lb-input=""
                  className="w-full h-[50px] p-[0_16px] [border:1px_solid_var(--lb-line)] rounded-[12px] bg-[var(--lb-bg)] text-inherit [box-sizing:border-box]"
                  type="tel"
                  required
                  placeholder="Phone"
                  aria-label="Phone"
                />
              </div>
              <button
                data-lb-btn=""
                className="inline-flex items-center justify-center min-h-[50px] p-[0_26px] border-0 rounded-full bg-[var(--lb-accent)] text-[color:var(--lb-ink)] no-underline cursor-pointer [transition:transform_0.2s_ease,box-shadow_0.3s_ease]"
                type="submit"
              >
                Book for {guests} at {slot}
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="p-[clamp(48px,7cqi,80px)_clamp(16px,4cqi,48px)_28px] [border-top:1px_solid_var(--lb-line)] bg-[var(--lb-band)]">
        <div data-lb-footer-inner="" className="grid gap-[32px] max-w-[1160px] mx-auto text-center">
          <div data-lb-footer-col="" className="flex flex-col items-center gap-[6px] [font-size:15px]">
            <span className="text-[color:var(--lb-muted)] [font-size:12px] tracking-[0.12em] uppercase">Find us</span>
            <span>18 Market Lane, Riverside</span>
            <span>(555) 014 2211</span>
          </div>
          <div data-lb-footer-mid="" className="flex flex-col items-center gap-[6px]">
            <svg
              data-lb-sprig=""
              className="w-[26px] h-[26px] fill-none [stroke:var(--lb-accent)] [stroke-width:1.6] [stroke-linecap:round] [stroke-linejoin:round]"
              viewBox="0 0 32 32"
              aria-hidden="true"
            >
              <path d="M16 30V6" />
              <path d="M16 12c-4-1-7-4-7-8 4 0 7 3 7 8z" />
              <path d="M16 18c4-1 7-4 7-8-4 0-7 3-7 8z" />
              <path d="M16 24c-4-1-7-4-7-8 4 0 7 3 7 8z" />
            </svg>
            <span className="[font-family:var(--lb-serif)] [font-size:clamp(2.2rem,6cqi,3.4rem)] leading-none">
              {brand}
            </span>
            <span className="text-[color:var(--lb-accent)] [font-family:var(--lb-script)] [font-size:clamp(1.3rem,3cqi,1.7rem)]">
              see you at the table
            </span>
          </div>
          <div data-lb-footer-col="" className="flex flex-col items-center gap-[6px] [font-size:15px]" data-end="">
            <span className="text-[color:var(--lb-muted)] [font-size:12px] tracking-[0.12em] uppercase">Follow</span>
            <a data-lb-footer-link="" className="text-inherit no-underline" href="#top">
              Instagram
            </a>
            <a data-lb-footer-link="" className="text-inherit no-underline" href="#top">
              Gift cards
            </a>
          </div>
        </div>
        <p className="max-w-[1160px] m-[36px_auto_0] pt-[18px] [border-top:1px_solid_var(--lb-line)] text-[color:var(--lb-muted)] [font-size:13px] text-center">
          © {year} {brand} · Cooked over olive wood
        </p>
      </footer>
    </div>
  );
}
