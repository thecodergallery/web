import { type CSSProperties, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bot, ChevronLeft, ChevronRight, Code2, Eye, Heart, LayoutList, Maximize2, Minimize2, Monitor, RefreshCw, RotateCcw, Smartphone, Tablet, Terminal } from 'lucide-react';
import { aiPrompt, getItem, hasUiStyle, sameInEveryStyle, installCommand, previewCss, registry, type Control } from '@/registry';
import { useLibrary } from '@/components/gallery/useLibrary';
import { TemplatePreviewLink } from '@/components/gallery/TemplatePreviewLink';
import { FlavorSwitch } from '@/components/gallery/FlavorSwitch';
import { UiStyleMenu } from '@/components/gallery/UiStyleMenu';
import { useComponentSource } from '@/lib/useComponentSource';
import { demoSettings } from '@/lib/demoSettings';
import { ACCENTS, recolor, useAccent } from '@/lib/accent';
import { useFlavor } from '@/lib/flavor';
import { useUiStyle } from '@/lib/uiStyle';
import { useFavorites } from '@/lib/favorites';
import { CopyButton } from '@/components/gallery/CopyButton';
import { ColorPicker } from '@/components/gallery/ColorPicker';
import { categoryPath, kindOf, relatedTo, summaryOf } from '@/lib/categoryPages';
import { useSeo } from '@/lib/useSeo';
import { Reveal } from '@/components/site/Reveal';
import { pad, toned } from '@/components/gallery/cardUtils';
import NotFound from './NotFound';

type Device = 'desktop' | 'tablet' | 'phone';
const DEVICES = [
  ['desktop', 'Desktop', Monitor],
  ['tablet', 'Tablet', Tablet],
  ['phone', 'Phone', Smartphone],
] as const;

function ControlField({ c, value, onChange }: { c: Control; value: unknown; onChange: (v: unknown) => void }) {
  const label = <span className="text-[13px] text-fg-2">{c.label}</span>;
  switch (c.type) {
    case 'text':
      return (
        <label className="block space-y-1.5">
          {label}
          <input value={String(value)} onChange={(e) => onChange(e.target.value)} className="field-h !rounded-md px-3 py-2 text-sm" />
        </label>
      );
    case 'color':
      return (
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            {label}
            <ColorPicker value={String(value)} onChange={onChange} label={c.label} />
          </div>
          {c.presets && (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={`${c.label} palettes`}>
              {c.presets.map((p) => {
                const on = String(value).toLowerCase() === p.value.toLowerCase();
                return (
                  <button key={p.value} type="button" onClick={() => onChange(p.value)} aria-pressed={on} className={`ctl-key ${on ? 'is-on' : ''}`}>
                    <span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-[3px]" style={{ background: p.value }} aria-hidden="true" />
                    {p.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      );
    case 'toggle':
      return (
        <label className="flex cursor-pointer items-center justify-between gap-3">
          {label}
          <button
            role="switch"
            aria-checked={Boolean(value)}
            onClick={() => onChange(!value)}
            className="ctl-lever"
          >
            <span />
          </button>
        </label>
      );
    case 'select':
      return (
        <label className="block space-y-1.5">
          {label}
          <div className="flex flex-wrap gap-1.5">
            {c.options.map((o) => (
              <button key={o} onClick={() => onChange(o)} aria-pressed={value === o} className={`ctl-key ${value === o ? 'is-on' : ''}`}>
                {o}
              </button>
            ))}
          </div>
        </label>
      );
    case 'range':
      return (
        <label className="block space-y-1.5">
          <span className="flex justify-between">
            {label}
            <span className="font-mono text-xs text-fg-3">{String(value)}</span>
          </span>
          <input type="range" min={c.min} max={c.max} step={c.step} value={Number(value)} onChange={(e) => onChange(Number(e.target.value))} className="ctl-fader" style={{ '--fill': `${((Number(value) - c.min) / (c.max - c.min || 1)) * 100}%` } as CSSProperties} />
        </label>
      );
  }
}

function CodeBlock({ code }: { code: string }) {
  return (
    <div className="relative">
      <pre className="code-block hl max-h-[640px] overflow-auto rounded p-5">
        <code>{code}</code>
      </pre>
      <div className="absolute right-3 top-3">
        <CopyButton text={code} className="grid h-8 w-8 place-items-center rounded-md bg-white/10 text-white/80 transition hover:bg-white/20" />
      </div>
    </div>
  );
}

const DEVICE_WIDTH = { desktop: 1080, tablet: 820, phone: 390 };

/** Chrome draws backdrop-filter wrongly inside a scaled box, so the Glass look is shrunk with zoom.
 *  Percentages are not zoomed, so those sizes need no correction. */
const shrink = (scale: number, zoom: boolean): CSSProperties => (zoom ? { zoom: scale } : { transform: `scale(${scale})` });

/** Shows a page section at its real desktop or tablet width, scaled down to fit beside the settings.
 *  On small screens (and when there is room) nothing is scaled. */
function SectionStage({ device, zoom, children }: { device: Device; zoom: boolean; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  useEffect(() => {
    const watch = new ResizeObserver(([entry]) => setRoom(entry.contentRect.width));
    watch.observe(row.current!);
    return () => watch.disconnect();
  }, []);
  const width = DEVICE_WIDTH[device];
  const scale = room >= 480 && room < width ? room / width : 1;
  const inset = device === 'desktop' ? 0 : 32;
  return (
    <div ref={row} className="lib-device-row">
      <div
        className={`lib-device is-${device}`}
        style={scale < 1 ? { width, maxWidth: 'none', height: zoom ? `calc(100% - ${inset}px)` : `calc((100% - ${inset}px) / ${scale})`, ...shrink(scale, zoom) } : undefined}
      >
        {children}
      </div>
    </div>
  );
}

/** Holds a single component. One that is taller than the preview is scaled to fit instead of being cut off. */
function PieceStage({ centered, zoom, children }: { centered: boolean; zoom: boolean; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const stage = box.current!.parentElement!;
    const piece = box.current!.firstElementChild;
    if (!centered || !(piece instanceof HTMLElement)) return;
    const watch = new ResizeObserver(() => setScale(Math.min(1, stage.clientHeight / (piece.offsetHeight + 24))));
    watch.observe(stage);
    watch.observe(piece);
    return () => watch.disconnect();
  }, [centered]);
  const fit = centered && scale < 0.99 && scale > 0.5;
  return (
    <div
      ref={box}
      className={`lib-device-fill ${centered ? 'flex items-center justify-center p-6' : ''}`}
      style={fit ? { inset: '0 auto auto 0', width: zoom ? '100%' : `${100 / scale}%`, height: zoom ? '100%' : `${100 / scale}%`, ...shrink(scale, zoom), transformOrigin: '0 0' } : undefined}
    >
      {children}
    </div>
  );
}

export default function ComponentPage() {
  const { slug = '' } = useParams();
  const [params] = useSearchParams();
  return <ComponentDetail key={slug + params.toString()} slug={slug} />;
}

function ComponentDetail({ slug }: { slug: string }) {
  const item = getItem(slug);
  const [params] = useSearchParams();
  const [sharedPalette, setSharedPalette] = useState(false);
  const [values, setValues] = useState(() => item ? demoSettings(item, params) : {});
  // Previews start in the visitor's accent and follow it, unless they picked another colour for this component.
  const accent = useAccent().value;
  const [previousAccent, setPreviousAccent] = useState<string>(ACCENTS[0].value);
  if (previousAccent !== accent) {
    setPreviousAccent(accent);
    if (item && item.category !== 'Templates') setValues(recolor(values, previousAccent, accent));
  }
  const [tab, setTab] = useState<'preview' | 'code'>(params.get('tab') === 'code' ? 'code' : 'preview');
  const [file, setFile] = useState(0);
  const [codeFlavor, setFlavor] = useFlavor();
  // The visitor's look is remembered, but a component that isn't made in it yet is shown in Mechanical.
  const [wantedUi, setUi] = useUiStyle();
  const ui = item && hasUiStyle(item, wantedUi) ? wantedUi : 'mechanical';
  const flavor = useMemo(() => (ui === 'mechanical' ? codeFlavor : { ...codeFlavor, ui }), [codeFlavor, ui]);
  const [look, setLook] = useState('');
  useEffect(() => {
    if (ui === 'mechanical' || !item) return;
    let active = true;
    previewCss(item, ui).then((css) => active && setLook(css), () => {});
    return () => { active = false; };
  }, [ui, item]);
  const { isFav, toggle } = useFavorites();
  const [device, setDevice] = useState<Device>('desktop');
  const [full, setFull] = useState(false);
  const [run, setRun] = useState(0);
  const { openBrowse } = useLibrary();
  const navigate = useNavigate();

  const fileGroup = flavor.lang + flavor.styling + ui;
  const [previousGroup, setPreviousGroup] = useState(fileGroup);
  if (previousGroup !== fileGroup) {
    setPreviousGroup(fileGroup);
    setFile(0);
  }

  useSeo(
    item ? `${item.name}: free React ${kindOf(item)} | CoderGallery` : 'Component not found | CoderGallery',
    item ? `${item.tagline} Free React code in TypeScript or JavaScript, with Tailwind or CSS.` : '',
    `/components/${slug}`,
    !item || !registry.includes(item),
  );

  const index = registry.findIndex((r) => r.slug === slug);
  const next = registry[(index + 1) % registry.length];
  const prev = registry[(Math.max(0, index) - 1 + registry.length) % registry.length];
  const usage = useMemo(() => (item ? item.usage(values, item.defaults) : ''), [item, values]);
  // Colours passed as props win over the page palette, so the palette preview leaves out those that would follow it.
  const shown = useMemo(() => {
    if (!sharedPalette || !item) return values;
    const follows = new Set(item.props.filter((row) => String(row[2]).includes('--cg-')).map((row) => row[0]));
    return Object.fromEntries(Object.entries(values).map(([k, v]) => [k, follows.has(k) || (/^color\d$/.test(k) && follows.has('colors')) ? undefined : v]));
  }, [item, sharedPalette, values]);
  const { source, failed, retry } = useComponentSource(item, flavor);
  const files = source?.files ?? [];
  const uses = source?.uses ?? [];

  // ← / → move between works (ignored while typing)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.defaultPrevented || t.closest('dialog')) return;
      if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable || t.getAttribute('role') === 'slider') return;
      if (e.key === 'ArrowRight') navigate(`/components/${next.slug}`);
      if (e.key === 'ArrowLeft') navigate(`/components/${prev.slug}`);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate, next.slug, prev.slug]);

  // Fullscreen preview: Esc closes it, and the page under it stays put.
  useEffect(() => {
    if (!full) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setFull(false);
    window.addEventListener('keydown', esc);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', esc);
      document.documentElement.style.overflow = '';
    };
  }, [full]);

  if (!item) return <NotFound />;
  const fav = isFav(item.slug);

  const devices = (
    <div className="lib-seg" role="group" aria-label="Preview size">
      {DEVICES.map(([key, label, Icon]) => (
        <button key={key} type="button" aria-pressed={device === key} onClick={() => setDevice(key)} title={label} aria-label={label} className="lib-seg-btn">
          <Icon size={15} />
        </button>
      ))}
    </div>
  );
  const stageTools = (
    <>
      <button type="button" onClick={() => setRun((n) => n + 1)} className="lib-icon-btn" title="Replay" aria-label="Replay the preview">
        <RefreshCw size={15} />
      </button>
      <button type="button" onClick={() => setFull((f) => !f)} className="lib-icon-btn" title={full ? 'Exit fullscreen (Esc)' : 'Fullscreen'} aria-label={full ? 'Exit fullscreen' : 'Fullscreen'} aria-pressed={full}>
        {full ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
      </button>
    </>
  );
  const presetValues = (name: unknown) => item.presets?.find((p) => p.name === name)?.values;
  const controls = (
    <>
      <div className="flex items-center justify-between">
        <span className="meta">Customise</span>
        <button onClick={() => { setSharedPalette(false); setValues(toned(item, accent)); }} className="inline-flex items-center gap-1.5 text-xs text-fg-2 hover:text-foreground">
          <RotateCcw size={13} /> Reset
        </button>
      </div>
      {item.presets && (
        <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Presets">
          <span className="text-xs text-fg-2">Presets</span>
          {item.presets.map((p) => (
            <button
              key={p.label}
              type="button"
              aria-pressed={p.name ? values.preset === p.name : undefined}
              onClick={() => setValues((s: Record<string, unknown>) => ({ ...s, ...recolor(p.values, ACCENTS[0].value, accent) }))}
              className={`rounded-full border px-3 py-1 text-xs transition-colors ${p.name && values.preset === p.name ? 'border-line-strong text-foreground' : 'border-line-subtle text-fg-2 hover:text-foreground'}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}
      <div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 xl:grid-cols-1">
        <ControlField c={{ prop: 'sharedPalette', type: 'toggle', label: 'Preview page palette' }} value={sharedPalette} onChange={(v) => setSharedPalette(Boolean(v))} />
        {item.controls.map((c) => (
          <ControlField key={c.prop} c={c} value={values[c.prop]} onChange={(v) => setValues((s: Record<string, unknown>) => (c.prop === 'preset' && presetValues(v) ? { ...s, ...presetValues(v) } : { ...s, [c.prop]: v }))} />
        ))}
      </div>
    </>
  );

  return (
    <div className="lib-detail">
      <Reveal>
        <div className="lib-crumbs">
          <Link to="/components" className="hover:text-[color:var(--h-ink)]">Components</Link>
          <span aria-hidden="true">/</span>
          <Link to={categoryPath(item.category)} className="hover:text-[color:var(--h-ink)]">{item.category}</Link>
          <span aria-hidden="true">/</span>
          <span className="truncate text-[color:var(--h-ink)]">{item.name}</span>
          <span className="ml-auto flex shrink-0 items-center gap-1.5">
            <button type="button" onClick={openBrowse} className="lib-browse lg:!hidden">
              <LayoutList size={14} /> All {registry.length}
            </button>
            <span className="meta mr-1 hidden sm:inline">{index < 0 ? 'Unpublished' : 'No. ' + pad(index + 1)}</span>
            <Link to={`/components/${prev.slug}`} className="lib-icon-btn" title={`Previous: ${prev.name}`} aria-label={`Previous: ${prev.name}`}>
              <ChevronLeft size={16} />
            </Link>
            <Link to={`/components/${next.slug}`} className="lib-icon-btn" title={`Next: ${next.name}`} aria-label={`Next: ${next.name}`}>
              <ChevronRight size={16} />
            </Link>
          </span>
        </div>
      </Reveal>

      <Reveal i={1}>
        <div className="mt-7 flex items-center gap-3">
          <h1 className="lib-title">{item.name}</h1>
          {item.isNew && <span className="lib-badge !ml-0 !text-[11px]">New</span>}
          <button
            type="button"
            onClick={() => toggle(item.slug)}
            aria-pressed={fav}
            aria-label={fav ? 'Remove from favourites' : 'Add to favourites'}
            title={fav ? 'Remove from favourites' : 'Add to favourites'}
            className={`fav-h ${fav ? 'is-on' : ''}`}
          >
            <Heart size={18} className={fav ? 'fill-current' : ''} />
          </button>
        </div>
        <p className="muted mt-3 max-w-3xl text-[1.0625rem] leading-relaxed">{item.tagline}</p>
      </Reveal>

      {/* Toolbar */}
      <div className="lib-toolbar">
        <div className="lib-seg" role="tablist" aria-label="View">
          {(
            [
              ['preview', 'Preview', Eye],
              ['code', 'Code', Code2],
            ] as const
          ).map(([key, label, Icon]) => (
            <button key={key} role="tab" aria-selected={tab === key} onClick={() => setTab(key)} className="lib-seg-btn !px-3.5">
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
        {item.category !== 'Templates' && <UiStyleMenu value={ui} onChange={setUi} ready={(u) => hasUiStyle(item, u)} same={sameInEveryStyle(item)} />}
        <FlavorSwitch value={codeFlavor} onChange={setFlavor} />
        <div className="lib-cmd">
          <Terminal size={14} className="shrink-0 opacity-60" />
          <code className="truncate">{installCommand(item.slug, flavor)}</code>
          <CopyButton text={installCommand(item.slug, flavor)} srLabel="Copy install command" className="lib-cmd-copy" />
        </div>
        <div className="lib-actions flex flex-wrap items-center gap-2">
          {source ? (
            <CopyButton text={aiPrompt(item, source, flavor, values)} label="Copy for AI" icon={<Bot size={15} />} className="lib-pill" />
          ) : failed ? (
            <button type="button" className="lib-pill" onClick={retry}>Retry loading source</button>
          ) : <span className="lib-pill" role="status">Loading source…</span>}
          {tab === 'preview' && <TemplatePreviewLink item={item} values={values} className="lib-pill" />}
          {tab === 'preview' && item.section && devices}
          {tab === 'preview' && stageTools}
        </div>
      </div>

      {tab === 'preview' ? (
        <div className="lib-work">
          <div data-transparent-preview={item.transparentPreview || undefined} data-tone={item.transparentPreview ? String(values.theme ?? '') || undefined : undefined} className={`lib-frame ${full ? 'is-full' : ''}`}>
            {full && (
              <div className="lib-full-bar">
                <span className="truncate font-medium">{item.name}</span>
                <span className="flex items-center gap-2">
                  {item.section && devices}
                  {stageTools}
                </span>
              </div>
            )}
            <div data-cg-palette={sharedPalette || undefined} data-ui={ui === 'mechanical' ? undefined : ui} data-ui-tone={String(values.theme ?? 'dark')} data-ui-own={(ui !== 'mechanical' && look.includes('background: var(--g-backdrop), var(--g-ground)')) || undefined} className="lib-stage">
              {ui !== 'mechanical' && <style>{look}</style>}
              {item.section ? (
                <SectionStage key={run + ':' + sharedPalette + ui} device={device} zoom={ui === 'glass'}>{item.preview(shown)}</SectionStage>
              ) : (
                <PieceStage key={run + ':' + sharedPalette + ui} centered={!item.fullBleed} zoom={ui === 'glass'}>{item.preview(shown)}</PieceStage>
              )}
            </div>
          </div>
          <aside className="lib-controls panel-h p-5">{controls}</aside>
        </div>
      ) : (
        <div className="mt-4 space-y-8">
          <section>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-medium tracking-tight"><span className="serif-num mr-2">I.</span>Install</h2>
                <p className="mt-1 text-sm text-fg-2">
                  With the shadcn CLI in any React project{flavor.styling === 'tw' ? ' that uses Tailwind CSS (v3 or v4)' : ''}:
                </p>
              </div>
              <Link className="h-link text-sm" to="/components/installation">Installation guide <ArrowRight size={15} /></Link>
            </div>
            <div className="mt-3">
              <CodeBlock code={installCommand(item.slug, flavor)} />
            </div>
            {source && <p className="mt-3 text-sm text-fg-2">
              {uses.length
                ? `This page is built from ${uses.length} sections, and the command adds them too. To copy it by hand, add each section first, each in its own folder, then the file below.`
                : `Or copy ${files.length > 1 ? `the ${files.length} files` : 'the file'} below into your project. No other dependencies.`}
            </p>}
          </section>
          <section>
            <h2 className="text-2xl font-medium tracking-tight"><span className="serif-num mr-2">II.</span>Source</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {files.map((f, i) => (
                <button key={f.name} onClick={() => setFile(i)} aria-pressed={file === i} className={`tab-h !py-1.5 font-mono !text-[13px] ${file === i ? 'is-on' : ''}`}>
                  {f.name}
                </button>
              ))}
            </div>
            <div className="mt-3">
              {files.length ? <CodeBlock code={(files[file] ?? files[0]).code} /> : failed ? (
                <button className="h-link" onClick={retry}>Couldn’t load the code. Try again</button>
              ) : <p role="status">Loading source…</p>}
            </div>
          </section>
        </div>
      )}

      <section className="rule mt-14 pt-10">
        <h2 className="text-2xl font-medium tracking-tight">Usage</h2>
        <p className="mt-1 text-sm text-fg-2">Updates as you change the controls in Preview.</p>
        <div className="mt-3">
          <CodeBlock code={usage} />
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-medium tracking-tight">Props</h2>
        <div className="panel-h mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead>
              <tr>
                {['Prop', 'Type', 'Default', 'Description'].map((h) => (
                  <th key={h} className="meta px-4 py-3 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {item.props.map(([name, type, def, desc]) => (
                <tr key={name} className="border-t border-line-subtle">
                  <td className="px-4 py-3 font-mono text-[13px]" style={{ color: 'var(--h-accent)' }}>{name}</td>
                  <td className="px-4 py-3 font-mono text-[13px] text-fg-2">{type}</td>
                  <td className="px-4 py-3 font-mono text-[13px] text-fg-2">{def}</td>
                  <td className="px-4 py-3 text-fg-2">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-medium tracking-tight">What is {item.name}?</h2>
          <p className="muted mt-3 leading-relaxed">{summaryOf(item)}</p>
          <p className="muted mt-3 leading-relaxed">
            Install it with the shadcn CLI, copy the files by hand, or ask your AI editor for it through the <Link className="h-link" to="/ai">CoderGallery MCP server</Link>.
          </p>
        </div>
        <nav aria-label="Related components">
          <h2 className="text-2xl font-medium tracking-tight">More like this</h2>
          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {relatedTo(item).map((r) => (
              <li key={r.slug}><Link className="h-link text-[15px]" to={`/components/${r.slug}`}>{r.name}</Link></li>
            ))}
            <li><Link className="h-link text-[15px]" to={categoryPath(item.category)}>All {item.category.toLowerCase()} <ArrowRight size={15} /></Link></li>
          </ul>
        </nav>
      </section>

      <div className="rule-2 mt-16 grid gap-8 pt-8 sm:grid-cols-2">
        <Link to={`/components/${prev.slug}`} className="work group flex items-center gap-5">
          <ArrowLeft size={24} className="muted shrink-0" />
          <div>
            <div className="meta">Previous · No. {pad(registry.indexOf(prev) + 1)}</div>
            <div className="work-title mt-2 text-2xl font-medium tracking-tight sm:text-3xl">{prev.name}</div>
          </div>
        </Link>
        <Link to={`/components/${next.slug}`} className="work group flex items-center justify-end gap-5 text-right">
          <div>
            <div className="meta">Next · No. {pad(registry.indexOf(next) + 1)}</div>
            <div className="work-title mt-2 text-2xl font-medium tracking-tight sm:text-3xl">{next.name}</div>
          </div>
          <ArrowRight size={24} className="h-arrow muted shrink-0" />
        </Link>
      </div>
      <p className="meta mt-6 hidden text-center lg:block">
        Tip: <kbd className="kbd-h inline-grid">←</kbd> <kbd className="kbd-h inline-grid">→</kbd> to move between works · <kbd className="kbd-h inline-grid">/</kbd> to search
      </p>
    </div>
  );
}
