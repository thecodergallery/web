import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bot, Code2, Eye, Heart, LayoutList, Monitor, RotateCcw, Smartphone, Terminal, X } from 'lucide-react';
import { aiPrompt, filesFor, getItem, installCommand, registry, type Control } from '@/registry';
import { ComponentSidebar } from '@/components/gallery/ComponentSidebar';
import { TemplatePreviewLink } from '@/components/gallery/TemplatePreviewLink';
import { FlavorSwitch } from '@/components/gallery/FlavorSwitch';
import { useFlavor } from '@/lib/flavor';
import { useFavorites } from '@/lib/favorites';
import { CopyButton } from '@/components/gallery/CopyButton';
import { ColorPicker } from '@/components/gallery/ColorPicker';
import { useSeo } from '@/lib/useSeo';
import { Reveal } from '@/components/site/Reveal';
import { pad, toned } from '@/components/gallery/ComponentCard';
import NotFound from './NotFound';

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
        <div className="flex items-center justify-between gap-3">
          {label}
          <ColorPicker value={String(value)} onChange={onChange} label={c.label} />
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
            className={`relative h-6 w-11 rounded-full transition ${value ? 'bg-[color:var(--h-accent)]' : 'bg-overlay'}`}
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${value ? 'left-[22px]' : 'left-0.5'}`} />
          </button>
        </label>
      );
    case 'select':
      return (
        <label className="block space-y-1.5">
          {label}
          <div className="flex flex-wrap gap-1.5">
            {c.options.map((o) => (
              <button key={o} onClick={() => onChange(o)} aria-pressed={value === o} className={`tab-h !px-3 !py-1 !text-[13px] ${value === o ? 'is-on' : ''}`}>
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
          <input type="range" min={c.min} max={c.max} step={c.step} value={Number(value)} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[color:var(--h-accent)]" />
        </label>
      );
  }
}

function CodeBlock({ code }: { code: string }) {
  return (
    <div className="relative">
      <pre className="code-block hl max-h-[520px] overflow-auto rounded p-5">
        <code>{code}</code>
      </pre>
      <div className="absolute right-3 top-3">
        <CopyButton text={code} className="grid h-8 w-8 place-items-center rounded-md bg-white/10 text-white/80 transition hover:bg-white/20" />
      </div>
    </div>
  );
}

export default function ComponentPage() {
  const { slug = '' } = useParams();
  return <ComponentDetail key={slug} slug={slug} />;
}

function ComponentDetail({ slug }: { slug: string }) {
  const item = getItem(slug);
  const [values, setValues] = useState(item ? toned(item) : {});
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const [file, setFile] = useState(0);
  const [flavor, setFlavor] = useFlavor();
  const { isFav, toggle } = useFavorites();
  const [browse, setBrowse] = useState(false);
  const [device, setDevice] = useState<'desktop' | 'phone'>('desktop');
  const navigate = useNavigate();

  useEffect(() => setFile(0), [flavor.lang, flavor.styling]);

  useSeo(
    item ? `${item.name}: free animated React component | CoderGallery` : 'Component not found | CoderGallery',
    item ? `${item.tagline} Copy-paste React code, live controls and one-command install.` : '',
    `/components/${slug}`,
  );

  const index = registry.findIndex((r) => r.slug === slug);
  const next = registry[(index + 1) % registry.length];
  const prev = registry[(index - 1 + registry.length) % registry.length];
  const usage = useMemo(() => (item ? item.usage(values, item.defaults) : ''), [item, values]);
  const files = item ? filesFor(item, flavor) : [];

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

  useEffect(() => {
    if (!browse) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setBrowse(false);
    window.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', esc);
      document.body.style.overflow = '';
    };
  }, [browse]);

  if (!item) return <NotFound />;
  const fav = isFav(item.slug);

  return (
    <div className="container pb-16 pt-32 sm:pt-36">
      <div className="grid gap-12 lg:grid-cols-[208px_minmax(0,1fr)]">
      <aside className="hidden lg:block">
        <div className="side-scroll sticky top-28 max-h-[calc(100vh-8.5rem)] overflow-y-auto pb-8 pr-2">
          <ComponentSidebar current={item.slug} />
        </div>
      </aside>

      {browse && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="All components">
          <button type="button" className="absolute inset-0 bg-black/50" aria-label="Close" onClick={() => setBrowse(false)} />
          <div className="sheet-h absolute inset-y-0 left-0 w-[86%] max-w-[340px] overflow-y-auto p-5 pt-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="meta">The collection</span>
              <button type="button" onClick={() => setBrowse(false)} className="exh-btn" aria-label="Close">
                <X size={15} />
              </button>
            </div>
            <ComponentSidebar current={item.slug} onNavigate={() => setBrowse(false)} />
          </div>
        </div>
      )}

      <div className="min-w-0">
      <Reveal>
        <div className="rule flex items-center justify-between gap-4 pt-4">
          <Link to="/components" className="h-link meta !text-[11.5px]">
            <ArrowLeft size={13} className="h-arrow" /> The collection
          </Link>
          <span className="flex items-center gap-4">
            <button type="button" onClick={() => setBrowse(true)} className="h-link meta !text-[11.5px] lg:!hidden">
              <LayoutList size={13} /> All {registry.length}
            </button>
            <span className="meta hidden sm:inline">
              No. {pad(index + 1)} · {item.category}
            </span>
          </span>
        </div>
      </Reveal>

      <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
        <Reveal i={1}>
          <div className="flex items-center gap-4">
            <h1 className="h-page">{item.name}</h1>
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
          <p className="muted mt-4 max-w-2xl text-[1.0625rem] leading-relaxed">{item.tagline}</p>
        </Reveal>
        <div className="flex flex-wrap items-center gap-2">
          <FlavorSwitch value={flavor} onChange={setFlavor} className="mr-1" />
          <CopyButton text={aiPrompt(item, flavor)} label="Copy prompt for AI" icon={<Bot size={15} />} />
          <CopyButton text={installCommand(item.slug, flavor)} label="Copy install command" icon={<Terminal size={15} />} />
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-4">
        <div className="flex w-full gap-2 sm:w-auto" role="tablist">
          {(
            [
              ['preview', 'Preview', Eye],
              ['code', 'Code', Code2],
            ] as const
          ).map(([key, label, Icon]) => (
            <button
              key={key}
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className="tab-h inline-flex flex-1 items-center justify-center gap-2 !px-5"
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>
        {item.section && tab === 'preview' && (
          <div className="flex w-full gap-2 sm:w-auto" role="group" aria-label="Preview size">
            {(
              [
                ['desktop', 'Desktop', Monitor],
                ['phone', 'Phone', Smartphone],
              ] as const
            ).map(([key, label, Icon]) => (
              <button
                key={key}
                type="button"
                aria-pressed={device === key}
                onClick={() => setDevice(key)}
                className={`tab-h inline-flex flex-1 items-center justify-center gap-2 !px-4 ${device === key ? 'is-on' : ''}`}
              >
                <Icon size={15} /> {label}
              </button>
            ))}
          </div>
        )}

        {tab === 'preview' && (
          <TemplatePreviewLink item={item} values={values} className="tab-h w-full sm:w-auto" />
        )}
      </div>

      {tab === 'preview' && item.section ? (
        <div className="mt-4 space-y-4">
          <div className="frame">
            <div className="frame-stage relative h-[560px] sm:h-[680px]">
              <div className={`absolute inset-y-0 left-1/2 -translate-x-1/2 transition-[width] duration-300 ${device === 'phone' ? 'w-[390px] max-w-full border-x border-white/10' : 'w-full'}`}>
                {item.preview(values)}
              </div>
            </div>
          </div>
          <aside className="panel p-5">
            <div className="flex items-center justify-between">
              <span className="meta">Customise</span>
              <button onClick={() => setValues(toned(item))} className="inline-flex items-center gap-1.5 text-xs text-fg-2 hover:text-foreground">
                <RotateCcw size={13} /> Reset
              </button>
            </div>
            <div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {item.controls.map((c) => (
                <ControlField key={c.prop} c={c} value={values[c.prop]} onChange={(v) => setValues((s: Record<string, unknown>) => ({ ...s, [c.prop]: v }))} />
              ))}
            </div>
          </aside>
        </div>
      ) : tab === 'preview' ? (
        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_300px]">
          <div className="frame">
          <div className="frame-stage relative h-[460px] sm:h-[540px]">
            <div className={`absolute inset-0 ${item.fullBleed ? '' : 'flex items-center justify-center p-6'}`}>{item.preview(values)}</div>
          </div>
          </div>
          <aside className="panel space-y-5 p-5">
            <div className="flex items-center justify-between">
              <span className="meta">Customise</span>
              <button onClick={() => setValues(toned(item))} className="inline-flex items-center gap-1.5 text-xs text-fg-2 hover:text-foreground">
                <RotateCcw size={13} /> Reset
              </button>
            </div>
            {item.controls.map((c) => (
              <ControlField key={c.prop} c={c} value={values[c.prop]} onChange={(v) => setValues((s: Record<string, unknown>) => ({ ...s, [c.prop]: v }))} />
            ))}
          </aside>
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
              <FlavorSwitch value={flavor} onChange={setFlavor} />
            </div>
            <div className="mt-3">
              <CodeBlock code={installCommand(item.slug, flavor)} />
            </div>
            <p className="mt-3 text-sm text-fg-2">
              {item.uses?.length
                ? `This page is built from ${item.uses.length} sections, and the command adds them too. To copy it by hand, add each section first, each in its own folder, then the file below.`
                : `Or copy ${files.length > 1 ? `the ${files.length} files` : 'the file'} below into your project. No other dependencies.`}
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-medium tracking-tight"><span className="serif-num mr-2">II.</span>Source</h2>
            <div className="mt-3 flex gap-2">
              {files.map((f, i) => (
                <button key={f.name} onClick={() => setFile(i)} aria-pressed={file === i} className={`tab-h !py-1.5 font-mono !text-[13px] ${file === i ? 'is-on' : ''}`}>
                  {f.name}
                </button>
              ))}
            </div>
            <div className="mt-3">
              <CodeBlock code={(files[file] ?? files[0]).code} />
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
      </div>
    </div>
  );
}
