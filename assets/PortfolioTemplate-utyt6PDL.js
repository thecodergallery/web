var e=`import { useEffect, useRef, useState } from 'react';

const STYLES = \`[data-folio-template]{--fo-bg:var(--cg-bg, #0c0c0d);--fo-fg:var(--cg-fg, #f2f1ee);--fo-muted:var(--cg-muted, rgba(242,241,238,0.6));--fo-line:var(--cg-border, rgba(242,241,238,0.12));--fo-card:var(--cg-card, #151517);--fo-ink:#0c0c0d;--fo-serif:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif;font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif}
[data-folio-template][data-theme='light']{--fo-bg:var(--cg-bg, #efefff);--fo-fg:var(--cg-fg, #211b33);--fo-muted:var(--cg-muted, rgba(17,17,16,0.6));--fo-line:var(--cg-border, rgba(17,17,16,0.12));--fo-card:var(--cg-card, #ffffff)}
[data-folio-template] [data-reveal]{opacity:0;transform:translateY(24px);transition:opacity 0.8s ease,transform 0.8s cubic-bezier(0.2,0.8,0.2,1)}
[data-folio-template] [data-reveal][data-shown]{opacity:1;transform:none}
[data-fo-nav][data-scrolled]{background:color-mix(in srgb,var(--fo-bg) 82%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
[data-fo-nav][data-open]{background:var(--fo-bg)}
[data-fo-brand]:hover [data-fo-initials]{background:var(--fo-fg);color:var(--fo-bg)}
[data-fo-status-dot]::after{content:'';position:absolute;inset:0;border-radius:50%;background:var(--fo-accent);animation:fo-ping 1.8s ease-out infinite}
[data-fo-nav][data-open] [data-fo-links]{opacity:1;visibility:visible;transform:none}
[data-fo-nav][data-open] [data-fo-burger-line]:first-child{transform:translateY(3.75px) rotate(45deg)}
[data-fo-nav][data-open] [data-fo-burger-line]:last-child{transform:translateY(-3.75px) rotate(-45deg)}
[data-fo-char][data-outline]{color:transparent;-webkit-text-stroke:1.5px var(--fo-fg)}
[data-fo-scroll-line]::after{content:'';position:absolute;inset:0;background:var(--fo-accent);animation:fo-slide 2s ease-in-out infinite}
[data-fo-screen][data-tone='1']{background:var(--cg-decoration, linear-gradient(150deg,#e9e4da,#b9c4b2))}
[data-fo-screen][data-tone='2']{background:var(--cg-decoration, linear-gradient(160deg,#e7b8a0,#7d4a3a))}
[data-fo-screen][data-tone='3']{background:var(--cg-decoration, linear-gradient(150deg,#1c2240,#4a5bb0))}
[data-fo-screen-block]:nth-child(2){grid-row:span 2;background:rgba(255,255,255,0.6)}
[data-fo-card]:hover [data-fo-screen-block]:nth-child(2){transform:translateY(-6px) scale(1.02)}
[data-fo-card]:hover [data-fo-screen-block]:nth-child(4){transform:translateX(6px)}
[data-fo-skill-row][data-reverse] [data-fo-skill-track]{animation-direction:reverse}
[data-fo-skill-row][data-reverse] [data-fo-skill]{border-color:transparent;background:var(--fo-card);font-family:inherit;font-weight:600}
[data-fo-job-icon]::before,[data-fo-job-icon]::after{content:'';position:absolute;top:50%;left:50%;width:12px;height:1.5px;background:var(--fo-fg);transform:translate(-50%,-50%)}
[data-fo-job-icon]::after{transform:translate(-50%,-50%) rotate(90deg);transition:transform 0.3s ease}
[data-fo-job][data-open] [data-fo-job-icon]{border-color:var(--fo-accent);background:var(--fo-accent)}
[data-fo-job][data-open] [data-fo-job-icon]::before,[data-fo-job][data-open] [data-fo-job-icon]::after{background:var(--fo-ink)}
[data-fo-job][data-open] [data-fo-job-icon]::after{transform:translate(-50%,-50%) rotate(0deg)}
[data-fo-job][data-open] [data-fo-job-body]{grid-template-rows:1fr}
[data-fo-job][data-open] [data-fo-job-text]{padding-bottom:22px}
[data-fo-post]::before{content:'';position:absolute;inset:0 -12px;z-index:-1;border-radius:14px;background:var(--fo-card);opacity:0;transition:opacity 0.3s ease}
[data-fo-post]:hover::before{opacity:1}
[data-fo-post]:hover [data-fo-post-arrow]{transform:none;opacity:1}
[data-fo-email]:hover{border-color:var(--fo-accent)}
[data-fo-email][data-on] [data-fo-email-hint]{background:var(--fo-accent);color:var(--fo-ink)}
[data-fo-social-link]:hover{background-size:100% 1px}
[data-fo-top]:hover{color:var(--fo-accent)}
@container (min-width:600px){[data-fo-clock]{display:inline}[data-fo-hero-foot]{flex-direction:row;align-items:flex-end;justify-content:space-between}[data-fo-card]{grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);align-items:center}[data-fo-job-head]{grid-template-columns:9em 1fr 1fr auto;align-items:center}[data-fo-job-years],[data-fo-job-company],[data-fo-job-role]{grid-column:auto}[data-fo-job-icon]{grid-column:auto;grid-row:auto}[data-fo-footer]{flex-direction:row;justify-content:space-between}}
@container (min-width:900px){[data-fo-burger]{display:none}[data-fo-links]{position:static;flex-direction:row;gap:26px;margin-left:auto;padding:0;border-bottom:0;background:transparent;opacity:1;visibility:visible;transform:none}[data-fo-link]{padding:0;font-family:inherit;font-size:14px;background:var(--cg-decoration, linear-gradient(var(--fo-accent),var(--fo-accent))) 0 100% / 0 1px no-repeat;transition:background-size 0.3s ease}[data-fo-link]:hover{background-size:100% 1px}[data-fo-about]{grid-template-columns:minmax(0,0.8fr) minmax(0,1.2fr);gap:64px}}
@keyframes fo-ping{to{transform:scale(2.8);opacity:0}}
@keyframes fo-fade{from{opacity:0}}
@keyframes fo-up{from{transform:translateY(105%)}to{transform:none}}
@keyframes fo-swap{from{opacity:0;transform:translateY(0.5em);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
@keyframes fo-slide{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
@keyframes fo-marquee{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){[data-folio-template] *,[data-folio-template] *::before,[data-folio-template] *::after,[data-folio-template] [data-reveal]{animation:none !important;transition:none !important}[data-folio-template] [data-reveal]{opacity:1;transform:none}}\`;

/**
 * PortfolioTemplate — a whole personal site for a designer or developer, with
 * sections made only for it: a navbar with an "available for work" light and
 * your local time, a big name hero with a rotating role, stacked work cards
 * that pile up as you scroll, two skill rows that slide past each other, an
 * experience list that opens, a list of writing, a contact block that copies
 * your email, and a small footer. Change the words right here to make it
 * yours. Dark or light theme, one accent colour. Tailwind CSS (v3 or v4). Zero dependencies.
 */

const EMAIL = 'hello@adareyes.design';
const TIME_ZONE = 'Europe/Lisbon';
const CITY = 'Lisbon';

const ROLES = ['product designer', 'front-end developer', 'design systems lead'];

const WORK = [
  {
    name: 'Fieldnote',
    kind: 'Mobile app',
    year: '2026',
    role: 'Design and build',
    text: 'A calm notes app for researchers. Took it from sketch to 40k users.',
    tags: ['iOS', 'React Native', 'Brand'],
    tone: '0',
  },
  {
    name: 'Harbor Bank',
    kind: 'Web platform',
    year: '2025',
    role: 'Lead designer',
    text: 'A new online bank for small shops, with a design system of 120 parts.',
    tags: ['Design system', 'Figma', 'Research'],
    tone: '1',
  },
  {
    name: 'Kiln Studio',
    kind: 'E-commerce',
    year: '2025',
    role: 'Design and build',
    text: 'A ceramics shop that sells out every drop in under an hour.',
    tags: ['Shopify', 'Motion', 'Art direction'],
    tone: '2',
  },
  {
    name: 'Orbit Labs',
    kind: 'SaaS dashboard',
    year: '2024',
    role: 'Front-end lead',
    text: 'Real-time charts for a space start-up, fast on any laptop.',
    tags: ['React', 'Data viz', 'WebGL'],
    tone: '3',
  },
];

const SKILLS_A = [
  'Product design',
  'Design systems',
  'Prototyping',
  'Brand identity',
  'User research',
  'Motion design',
  'Art direction',
];
const SKILLS_B = ['React', 'TypeScript', 'Next.js', 'CSS', 'Figma', 'Framer', 'Node.js', 'Accessibility'];

const JOBS = [
  {
    years: '2024 to now',
    company: 'Independent',
    role: 'Designer and developer',
    text: 'Working with start-ups and studios on products, sites and design systems, from first sketch to launch.',
  },
  {
    years: '2021 to 2024',
    company: 'Harbor',
    role: 'Lead product designer',
    text: 'Led a team of five, shipped the new app and built the design system used by 60 engineers.',
  },
  {
    years: '2019 to 2021',
    company: 'Kite Studio',
    role: 'Designer and front-end developer',
    text: 'Designed and built sites for brands in fashion, food and music.',
  },
  {
    years: '2017 to 2019',
    company: 'Freelance',
    role: 'Web designer',
    text: 'First clients, first mistakes and a lot of learning.',
  },
];

const WRITING = [
  { title: 'A design system in one week', date: 'Nov 2026', read: '9 min' },
  { title: 'Making a React site feel instant', date: 'Oct 2026', read: '6 min' },
  { title: 'How I price a website project', date: 'Oct 2026', read: '5 min' },
  { title: 'Notes on calm interfaces', date: 'Aug 2026', read: '7 min' },
];

const SOCIAL = ['Dribbble', 'GitHub', 'LinkedIn', 'Read.cv'];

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

export default function PortfolioTemplate({
  brand = 'Ada Reyes',
  theme = 'light', // 'dark' | 'light'
  decoration = 'default',
  accent = '#AA97F6',
  height = '100svh',
  scrollContainer,
  className = '',
}) {
  const root = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [role, setRole] = useState(0);
  const [clock, setClock] = useState('');
  const [job, setJob] = useState(0);
  const [copied, setCopied] = useState(false);
  useReveal(root);

  useEffect(() => {
    const read = () =>
      setClock(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE }));
    read();
    const id = window.setInterval(read, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setRole((r) => (r + 1) % ROLES.length), 2600);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const target = scrollContainer?.current ?? window;
    const read = () => setScrolled((target instanceof Window ? target.scrollY : target.scrollTop) > 24);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [scrollContainer]);

  const copy = () => {
    const done = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(EMAIL).then(done, done);
    else done();
  };

  const go = () => setMenu(false);
  const initials = brand
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2);
  const [first, ...rest] = brand.split(' ');
  const last = rest.join(' ');
  // Starts at the year this was written and updates after mount, so server rendering (Next.js) never reads the clock.
  const [year, setYear] = useState(2026);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setYear(new Date().getFullYear()));
    return () => cancelAnimationFrame(frame);
  }, []);
  const links = [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Writing', href: '#writing' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div
      ref={root}
      data-folio-template=""
      className={\`[container-type:inline-size] relative bg-[var(--fo-bg)] text-[color:var(--fo-fg)] \${className}\`}
      data-theme={theme}
      style={{
        fontFamily: 'var(--cg-font-body, revert-layer)',
        '--cg-decoration': decoration === 'none' ? 'none' : undefined,
        '--fo-accent': \`var(--cg-accent, \${accent})\`,
      }}
    >
      <style>{STYLES}</style>
      <header
        data-fo-nav=""
        className="sticky top-[0] z-[20] flex items-center gap-[14px] p-[14px_clamp(16px,4cqi,48px)] [transition:background_0.3s_ease,backdrop-filter_0.3s_ease]"
        data-scrolled={scrolled || undefined}
        data-open={menu || undefined}
      >
        <a
          style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
          data-fo-brand=""
          className="text-inherit no-underline"
          href="#top"
          aria-label={brand}
        >
          <span
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            data-fo-initials=""
            className="grid place-items-center w-[40px] h-[40px] [border:1px_solid_var(--fo-line)] rounded-full [font-family:var(--fo-serif)] [font-size:15px] italic [transition:background_0.3s_ease,color_0.3s_ease]"
          >
            {initials}
          </span>
        </a>
        <span className="inline-flex items-center gap-[8px] p-[7px_12px] [border:1px_solid_var(--fo-line)] rounded-full [font-size:12px] whitespace-nowrap">
          <span
            data-fo-status-dot=""
            className="relative w-[8px] h-[8px] rounded-full bg-[var(--fo-accent)]"
            aria-hidden="true"
          />
          Available for work
        </span>
        <span data-fo-clock="" className="hidden text-[color:var(--fo-muted)] [font-size:12px] tabular-nums">
          {CITY} {clock || '--:--'}
        </span>
        <nav
          data-fo-links=""
          className="absolute top-[100%] left-[0] right-[0] flex flex-col gap-[4px] p-[8px_clamp(16px,4cqi,48px)_24px] [border-bottom:1px_solid_var(--fo-line)] bg-[var(--fo-bg)] opacity-[0] [visibility:hidden] [transform:translateY(-8px)] [transition:opacity_0.3s_ease,transform_0.3s_ease,visibility_0.3s]"
          aria-label="Main"
        >
          {links.map((l) => (
            <a
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              key={l.href}
              data-fo-link=""
              className="p-[8px_0] text-inherit [font-family:var(--fo-serif)] [font-size:34px] no-underline"
              href={l.href}
              onClick={go}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <button
          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
          data-fo-burger=""
          className="flex flex-col justify-center gap-[6px] w-[40px] h-[40px] ml-[auto] p-[0_10px] [border:1px_solid_var(--fo-line)] rounded-full bg-transparent cursor-pointer [box-sizing:border-box]"
          type="button"
          aria-expanded={menu}
          aria-label="Menu"
          onClick={() => setMenu((m) => !m)}
        >
          <span data-fo-burger-line="" className="block h-[1.5px] bg-[var(--fo-fg)] [transition:transform_0.3s_ease]" />
          <span data-fo-burger-line="" className="block h-[1.5px] bg-[var(--fo-fg)] [transition:transform_0.3s_ease]" />
        </button>
      </header>

      <section
        id="top"
        className="flex flex-col justify-end gap-[18px] mt-[-68px] p-[120px_clamp(16px,4cqi,48px)_clamp(28px,4cqi,56px)] [box-sizing:border-box]"
        style={{ minHeight: height }}
      >
        <p
          style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
          className="m-0 text-[color:var(--fo-muted)] [font-family:var(--fo-serif)] [font-size:clamp(1.1rem,2.4cqi,1.5rem)] italic [animation:fo-fade_0.8s_ease_both]"
        >
          Hello, I am
        </p>
        <h1
          style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
          className="flex flex-col m-0 [font-size:clamp(3.6rem,19cqi,15rem)] font-extrabold leading-[0.84] tracking-[-0.06em]"
          aria-label={brand}
        >
          <span className="flex overflow-hidden pb-[0.06em]" aria-hidden="true">
            {first.split('').map((c, i) => (
              <span
                key={i}
                data-fo-char=""
                className="inline-block [animation:fo-up_1s_calc(0.1s_+_var(--fo-i)_*_45ms)_cubic-bezier(0.2,0.9,0.2,1)_both]"
                style={{ '--fo-i': i }}
              >
                {c}
              </span>
            ))}
          </span>
          {last && (
            <span className="flex overflow-hidden pb-[0.06em]" aria-hidden="true">
              {last.split('').map((c, i) => (
                <span
                  key={i}
                  data-fo-char=""
                  className="inline-block [animation:fo-up_1s_calc(0.1s_+_var(--fo-i)_*_45ms)_cubic-bezier(0.2,0.9,0.2,1)_both]"
                  data-outline=""
                  style={{ '--fo-i': i + first.length }}
                >
                  {c === ' ' ? '\xA0' : c}
                </span>
              ))}
            </span>
          )}
        </h1>
        <div data-fo-hero-foot="" className="flex flex-col gap-[24px] pt-[24px] [border-top:1px_solid_var(--fo-line)]">
          <p className="max-w-[30em] m-0 text-[color:var(--fo-muted)] [font-size:clamp(1.05rem,2cqi,1.3rem)] leading-[1.55]">
            A{' '}
            <span
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="inline-block text-[color:var(--fo-fg)] [font-family:var(--fo-serif)] italic [animation:fo-swap_0.6s_cubic-bezier(0.2,0.9,0.2,1)_both]"
              key={role}
            >
              {ROLES[role]}
            </span>{' '}
            who makes calm, fast products for the web. Eight years, forty launches, one rule: make it simple.
          </p>
          <a className="inline-flex items-center gap-[12px] text-inherit [font-size:14px] no-underline" href="#work">
            <span
              data-fo-scroll-line=""
              className="relative w-[48px] h-[1px] overflow-hidden bg-[var(--fo-line)]"
              aria-hidden="true"
            />
            See my work
          </a>
        </div>
      </section>

      <section id="work" className="max-w-[1240px] mx-auto p-[clamp(64px,10cqi,128px)_clamp(16px,4cqi,48px)]">
        <div className="flex flex-col gap-[14px] mb-[clamp(32px,5cqi,56px)]" data-reveal="">
          <span className="text-[color:var(--fo-accent)] [font-size:12px] tracking-[0.12em] uppercase">
            01 / Selected work
          </span>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="max-w-[14em] m-0 [font-family:var(--fo-serif)] [font-size:clamp(2rem,6cqi,3.8rem)] font-normal leading-[1.04] tracking-[-0.02em]"
          >
            Things I made with good people.
          </h2>
        </div>
        <div className="flex flex-col gap-[24px]">
          {WORK.map((w, i) => (
            <article
              key={w.name}
              data-fo-card=""
              className="sticky top-[calc(84px_+_var(--fo-i)_*_18px)] grid gap-[22px] p-[clamp(18px,3cqi,32px)] [border:1px_solid_var(--fo-line)] rounded-[24px] bg-[var(--fo-card)] [box-shadow:0_-20px_40px_-30px_rgba(0,0,0,0.6)]"
              style={{ '--fo-i': i }}
            >
              <div className="flex flex-col gap-[10px]">
                <div className="flex justify-between text-[color:var(--fo-muted)] [font-size:13px] tabular-nums">
                  <span className="text-[color:var(--fo-accent)]">0{i + 1}</span>
                  <span>{w.year}</span>
                </div>
                <h3
                  style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                  className="m-0 [font-size:clamp(1.8rem,5cqi,3rem)] font-bold tracking-[-0.04em]"
                >
                  {w.name}
                </h3>
                <p className="m-0 text-[color:var(--fo-muted)] [font-size:14px]">
                  {w.kind} · {w.role}
                </p>
                <p className="max-w-[28em] m-0 [font-size:16px] leading-[1.55]">{w.text}</p>
                <ul className="flex flex-wrap gap-[6px] m-[4px_0_0] p-0 list-none">
                  {w.tags.map((t) => (
                    <li
                      key={t}
                      className="p-[5px_11px] [border:1px_solid_var(--fo-line)] rounded-full text-[color:var(--fo-muted)] [font-size:12px]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <a
                  className="self-start mt-[8px] text-inherit [font-size:14px] [text-decoration:underline] [text-decoration-color:var(--fo-accent)] [text-underline-offset:5px]"
                  href="#contact"
                >
                  View case study
                </a>
              </div>
              <div
                data-fo-screen=""
                className="relative grid grid-cols-[1fr_1fr] grid-rows-[auto_1fr_1fr] gap-[10px] aspect-[16/11] p-[14px] overflow-hidden rounded-[16px] [background:var(--cg-decoration, linear-gradient(140deg,color-mix(in_srgb,var(--fo-accent)_70%,#ffffff),color-mix(in_srgb,var(--fo-accent)_40%,#1b1b1f)))] [box-sizing:border-box]"
                data-tone={w.tone}
                aria-hidden="true"
              >
                <span className="[grid-column:1/-1] h-[14px] rounded-full [background:rgba(255,255,255,0.55)]" />
                <span
                  data-fo-screen-block=""
                  className="rounded-[10px] [background:rgba(255,255,255,0.35)] [transition:transform_0.6s_cubic-bezier(0.2,0.9,0.2,1)]"
                />
                <span
                  data-fo-screen-block=""
                  className="rounded-[10px] [background:rgba(255,255,255,0.35)] [transition:transform_0.6s_cubic-bezier(0.2,0.9,0.2,1)]"
                />
                <span
                  data-fo-screen-block=""
                  className="rounded-[10px] [background:rgba(255,255,255,0.35)] [transition:transform_0.6s_cubic-bezier(0.2,0.9,0.2,1)]"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="flex flex-col gap-[14px] p-[24px_0] overflow-hidden [border-top:1px_solid_var(--fo-line)] [border-bottom:1px_solid_var(--fo-line)]"
        aria-label="Skills"
      >
        <div data-fo-skill-row="" className="overflow-hidden">
          <div
            data-fo-skill-track=""
            className="flex gap-[14px] w-[max-content] [animation:fo-marquee_38s_linear_infinite]"
          >
            {[...SKILLS_A, ...SKILLS_A].map((s, i) => (
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                key={i}
                data-fo-skill=""
                className="p-[12px_22px] [border:1px_solid_var(--fo-line)] rounded-full [font-family:var(--fo-serif)] [font-size:clamp(1.1rem,2.6cqi,1.6rem)] whitespace-nowrap"
                aria-hidden={i >= SKILLS_A.length || undefined}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
        <div data-fo-skill-row="" className="overflow-hidden" data-reverse="">
          <div
            data-fo-skill-track=""
            className="flex gap-[14px] w-[max-content] [animation:fo-marquee_38s_linear_infinite]"
          >
            {[...SKILLS_B, ...SKILLS_B].map((s, i) => (
              <span
                style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                key={i}
                data-fo-skill=""
                className="p-[12px_22px] [border:1px_solid_var(--fo-line)] rounded-full [font-family:var(--fo-serif)] [font-size:clamp(1.1rem,2.6cqi,1.6rem)] whitespace-nowrap"
                aria-hidden={i >= SKILLS_B.length || undefined}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="max-w-[1240px] mx-auto p-[clamp(64px,10cqi,128px)_clamp(16px,4cqi,48px)]">
        <div data-fo-about="" className="grid gap-[16px]">
          <div className="flex flex-col gap-[14px] mb-[clamp(32px,5cqi,56px)]" data-reveal="">
            <span className="text-[color:var(--fo-accent)] [font-size:12px] tracking-[0.12em] uppercase">
              02 / Experience
            </span>
            <h2
              style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
              className="max-w-[14em] m-0 [font-family:var(--fo-serif)] [font-size:clamp(2rem,6cqi,3.8rem)] font-normal leading-[1.04] tracking-[-0.02em]"
            >
              Where I have been.
            </h2>
            <p className="m-0 text-[color:var(--fo-muted)] [font-size:15px] leading-[1.6]">
              I like small teams, clear goals and shipping every week. Open a row to read more.
            </p>
          </div>
          <ul className="m-0 p-0 list-none [border-top:1px_solid_var(--fo-line)]" data-reveal="">
            {JOBS.map((j, i) => (
              <li
                key={j.years}
                data-fo-job=""
                className="[border-bottom:1px_solid_var(--fo-line)]"
                data-open={job === i || undefined}
              >
                <button
                  style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                  data-fo-job-head=""
                  className="relative grid grid-cols-[1fr_auto] gap-[4px_16px] w-full p-[22px_0] border-0 bg-transparent text-inherit [font:inherit] text-left cursor-pointer"
                  type="button"
                  aria-expanded={job === i}
                  onClick={() => setJob(job === i ? -1 : i)}
                >
                  <span
                    data-fo-job-years=""
                    className="[grid-column:1] text-[color:var(--fo-muted)] [font-size:13px] tabular-nums"
                  >
                    {j.years}
                  </span>
                  <span
                    data-fo-job-company=""
                    className="[grid-column:1] [font-size:22px] font-bold tracking-[-0.02em]"
                  >
                    {j.company}
                  </span>
                  <span
                    style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
                    data-fo-job-role=""
                    className="[grid-column:1] text-[color:var(--fo-muted)] [font-family:var(--fo-serif)] [font-size:16px] italic"
                  >
                    {j.role}
                  </span>
                  <span
                    data-fo-job-icon=""
                    className="relative [grid-column:2] [grid-row:1/span_3] [align-self:center] w-[32px] h-[32px] [border:1px_solid_var(--fo-line)] rounded-full [transition:background_0.3s_ease,transform_0.4s_ease]"
                    aria-hidden="true"
                  />
                </button>
                <div
                  data-fo-job-body=""
                  className="grid grid-rows-[0fr] [transition:grid-template-rows_0.45s_cubic-bezier(0.2,0.9,0.2,1)]"
                >
                  <p
                    data-fo-job-text=""
                    className="min-h-[0] max-w-[34em] m-0 overflow-hidden text-[color:var(--fo-muted)] [font-size:15px] leading-[1.6]"
                  >
                    {j.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="writing" className="max-w-[1240px] mx-auto p-[clamp(64px,10cqi,128px)_clamp(16px,4cqi,48px)]">
        <div className="flex flex-col gap-[14px] mb-[clamp(32px,5cqi,56px)]" data-reveal="">
          <span className="text-[color:var(--fo-accent)] [font-size:12px] tracking-[0.12em] uppercase">
            03 / Writing
          </span>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="max-w-[14em] m-0 [font-family:var(--fo-serif)] [font-size:clamp(2rem,6cqi,3.8rem)] font-normal leading-[1.04] tracking-[-0.02em]"
          >
            Notes from the work.
          </h2>
        </div>
        <ul className="m-0 p-0 list-none [border-top:1px_solid_var(--fo-line)]" data-reveal="">
          {WRITING.map((p) => (
            <li key={p.title}>
              <a
                data-fo-post=""
                className="relative grid grid-cols-[1fr_auto] gap-[6px_16px] p-[24px_0] [border-bottom:1px_solid_var(--fo-line)] text-inherit no-underline [isolation:isolate]"
                href="#writing"
              >
                <span
                  style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
                  className="[font-family:var(--fo-serif)] [font-size:clamp(1.3rem,3.2cqi,1.9rem)] leading-[1.2]"
                >
                  {p.title}
                </span>
                <span className="[grid-column:1] text-[color:var(--fo-muted)] [font-size:13px]">
                  {p.date} · {p.read}
                </span>
                <span
                  data-fo-post-arrow=""
                  className="[grid-column:2] [grid-row:1/span_2] [align-self:center] text-[color:var(--fo-accent)] [font-size:22px] [transform:translateX(-6px)] opacity-[0.4] [transition:transform_0.3s_ease,opacity_0.3s_ease]"
                  aria-hidden="true"
                >
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="contact"
        className="p-[clamp(72px,12cqi,160px)_clamp(16px,4cqi,48px)] [border-top:1px_solid_var(--fo-line)]"
      >
        <div className="flex flex-col items-start gap-[22px] max-w-[1240px] mx-auto" data-reveal="">
          <span className="text-[color:var(--fo-accent)] [font-size:12px] tracking-[0.12em] uppercase">
            04 / Contact
          </span>
          <h2
            style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }}
            className="m-0 [font-size:clamp(2.6rem,10cqi,7rem)] font-extrabold leading-[0.95] tracking-[-0.05em]"
          >
            Have a project?{' '}
            <span
              style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
              className="block text-[color:var(--fo-accent)] [font-family:var(--fo-serif)] font-normal italic tracking-[-0.02em]"
            >
              Let us talk.
            </span>
          </h2>
          <button
            style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }}
            data-fo-email=""
            className="inline-flex items-center gap-[14px] max-w-[100%] p-[10px_10px_10px_22px] [border:1px_solid_var(--fo-line)] rounded-full bg-[var(--fo-card)] text-inherit [font:inherit] cursor-pointer [transition:border-color_0.3s_ease] [box-sizing:border-box]"
            type="button"
            onClick={copy}
            data-on={copied || undefined}
          >
            <span className="overflow-hidden [font-size:clamp(1rem,2.6cqi,1.3rem)] [text-overflow:ellipsis] whitespace-nowrap">
              {EMAIL}
            </span>
            <span
              data-fo-email-hint=""
              className="[flex-shrink:0] p-[9px_16px] rounded-full bg-[var(--fo-fg)] text-[color:var(--fo-bg)] [font-size:13px] font-semibold [transition:background_0.3s_ease]"
            >
              {copied ? 'Copied' : 'Copy'}
            </span>
          </button>
          <p className="m-0 text-[color:var(--fo-muted)] [font-size:15px] leading-[1.6]">
            I reply within a day. Booking new projects from next month.
          </p>
          <ul className="flex flex-wrap gap-[8px_22px] m-0 p-0 list-none">
            {SOCIAL.map((s) => (
              <li key={s}>
                <a
                  data-fo-social-link=""
                  className="text-inherit [font-size:15px] no-underline [background:var(--cg-decoration, linear-gradient(var(--fo-accent),var(--fo-accent)))_0_100%/0_1px_no-repeat] [transition:background-size_0.3s_ease]"
                  href="#contact"
                >
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer
        data-fo-footer=""
        className="flex flex-col gap-[8px] p-[24px_clamp(16px,4cqi,48px)_32px] [border-top:1px_solid_var(--fo-line)] text-[color:var(--fo-muted)] [font-size:13px]"
      >
        <span className="text-[color:var(--fo-fg)]">
          © {year} {brand}
        </span>
        <span>Designed and built by hand in {CITY}.</span>
        <a data-fo-top="" className="text-inherit no-underline" href="#top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}
`;export{e as default};