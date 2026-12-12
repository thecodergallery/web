import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bot, Code2, Eye, RotateCcw, Terminal } from 'lucide-react';
import { aiPrompt, getItem, installCommand, registry, type Control } from '@/registry';
import { CopyButton } from '@/components/gallery/CopyButton';
import { useSeo } from '@/lib/useSeo';
import NotFound from './NotFound';

function ControlField({ c, value, onChange }: { c: Control; value: unknown; onChange: (v: unknown) => void }) {
  const label = <span className="text-[13px] text-fg-2">{c.label}</span>;
  switch (c.type) {
    case 'text':
      return (
        <label className="block space-y-1.5">
          {label}
          <input value={String(value)} onChange={(e) => onChange(e.target.value)} className="w-full rounded-lg border border-line-strong bg-background px-3 py-2 text-sm outline-none focus:border-brand" />
        </label>
      );
    case 'color':
      return (
        <label className="flex items-center justify-between gap-3">
          {label}
          <span className="flex items-center gap-2">
            <span className="font-mono text-xs text-fg-3">{String(value)}</span>
            <input type="color" value={String(value)} onChange={(e) => onChange(e.target.value)} className="h-8 w-10 cursor-pointer rounded-md border border-line-strong bg-transparent" />
          </span>
        </label>
      );
    case 'toggle':
      return (
        <label className="flex cursor-pointer items-center justify-between gap-3">
          {label}
          <button
            role="switch"
            aria-checked={Boolean(value)}
            onClick={() => onChange(!value)}
            className={`relative h-6 w-11 rounded-full transition ${value ? 'bg-brand-gradient' : 'bg-overlay'}`}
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
              <button key={o} onClick={() => onChange(o)} className={`rounded-full border px-3 py-1 text-[13px] transition ${value === o ? 'border-brand bg-brand-tint text-brand' : 'border-line-strong text-fg-2'}`}>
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
          <input type="range" min={c.min} max={c.max} step={c.step} value={Number(value)} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[hsl(var(--brand))]" />
        </label>
      );
  }
}

function CodeBlock({ code }: { code: string }) {
  return (
    <div className="relative">
      <pre className="code-block max-h-[520px] overflow-auto rounded-xl p-5">
        <code>{code}</code>
      </pre>
      <div className="absolute right-3 top-3">
        <CopyButton text={code} className="grid h-8 w-8 place-items-center rounded-lg bg-white/10 text-white/80 transition hover:bg-white/20" />
      </div>
    </div>
  );
}

export default function ComponentPage() {
  const { slug = '' } = useParams();
  const item = getItem(slug);
  const [values, setValues] = useState(item?.defaults ?? {});
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const [file, setFile] = useState(0);

  useEffect(() => {
    setValues(item?.defaults ?? {});
    setTab('preview');
    setFile(0);
  }, [item]);

  useSeo(
    item ? `${item.name}: free animated React component | CoderGallery` : 'Component not found | CoderGallery',
    item ? `${item.tagline} Copy-paste React code, live controls and one-command install.` : '',
    `/components/${slug}`,
  );

  const index = registry.findIndex((r) => r.slug === slug);
  const next = registry[(index + 1) % registry.length];
  const usage = useMemo(() => (item ? item.usage(values, item.defaults) : ''), [item, values]);
  if (!item) return <NotFound />;

  return (
    <div className="container pb-10 pt-32">
      <Link to="/components" className="inline-flex items-center gap-1.5 text-sm text-fg-2 hover:text-foreground">
        <ArrowLeft size={15} /> All components
      </Link>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="mono-label text-brand">{item.category}</div>
          <h1 className="display mt-2 text-4xl sm:text-5xl">{item.name}</h1>
          <p className="lede mt-3 max-w-2xl">{item.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyButton text={aiPrompt(item)} label="Copy prompt for AI" icon={<Bot size={15} />} />
          <CopyButton text={installCommand(item.slug)} label="Copy install command" icon={<Terminal size={15} />} />
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex gap-1 rounded-full border border-line-strong p-1 sm:inline-flex" role="tablist">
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
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2 text-sm transition ${tab === key ? 'bg-raised font-medium text-foreground' : 'text-fg-2'}`}
          >
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      {tab === 'preview' ? (
        <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_300px]">
          <div className="stage relative h-[460px] overflow-hidden rounded-2xl border border-line-subtle sm:h-[540px]">
            <div className={`absolute inset-0 ${item.fullBleed ? '' : 'flex items-center justify-center p-6'}`}>{item.preview(values)}</div>
          </div>
          <aside className="panel space-y-5 p-5">
            <div className="flex items-center justify-between">
              <span className="mono-label text-fg-3">Customise</span>
              <button onClick={() => setValues(item.defaults)} className="inline-flex items-center gap-1.5 text-xs text-fg-2 hover:text-foreground">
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
            <h2 className="text-xl font-semibold">1. Install</h2>
            <p className="mt-1 text-sm text-fg-2">With the shadcn CLI in any React project:</p>
            <div className="mt-3">
              <CodeBlock code={installCommand(item.slug)} />
            </div>
            <p className="mt-3 text-sm text-fg-2">Or copy the two files below into your project. No other dependencies.</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold">2. Source</h2>
            <div className="mt-3 flex gap-2">
              {item.files.map((f, i) => (
                <button key={f.name} onClick={() => setFile(i)} className={`rounded-full border px-3.5 py-1.5 font-mono text-[13px] ${file === i ? 'border-brand bg-brand-tint text-brand' : 'border-line-strong text-fg-2'}`}>
                  {f.name}
                </button>
              ))}
            </div>
            <div className="mt-3">
              <CodeBlock code={item.files[file].code} />
            </div>
          </section>
        </div>
      )}

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Usage</h2>
        <p className="mt-1 text-sm text-fg-2">Updates as you change the controls in Preview.</p>
        <div className="mt-3">
          <CodeBlock code={usage} />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Props</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-line-subtle">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="bg-raised text-fg-2">
              <tr>
                {['Prop', 'Type', 'Default', 'Description'].map((h) => (
                  <th key={h} className="px-4 py-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {item.props.map(([name, type, def, desc]) => (
                <tr key={name} className="border-t border-line-subtle">
                  <td className="px-4 py-3 font-mono text-[13px] text-brand">{name}</td>
                  <td className="px-4 py-3 font-mono text-[13px] text-fg-2">{type}</td>
                  <td className="px-4 py-3 font-mono text-[13px] text-fg-2">{def}</td>
                  <td className="px-4 py-3 text-fg-2">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Link to={`/components/${next.slug}`} className="card-spot group mt-12 flex items-center justify-between p-6">
        <div>
          <div className="mono-label text-fg-3">Next component</div>
          <div className="mt-1 text-xl font-semibold">{next.name}</div>
        </div>
        <ArrowRight className="text-fg-3 transition group-hover:translate-x-1 group-hover:text-brand" />
      </Link>
    </div>
  );
}
