import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bot, Code2, Eye, RotateCcw, Terminal } from 'lucide-react';
import { aiPrompt, getItem, installCommand, registry, type Control } from '@/registry';
import { CopyButton } from '@/components/gallery/CopyButton';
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
  const item = getItem(slug);
  const [values, setValues] = useState(item ? toned(item) : {});
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const [file, setFile] = useState(0);

  useEffect(() => {
    setValues(item ? toned(item) : {});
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
    <div className="container pb-16 pt-32 sm:pt-36">
      <Reveal>
        <div className="rule flex items-center justify-between gap-4 pt-4">
          <Link to="/components" className="h-link meta !text-[11.5px]">
            <ArrowLeft size={13} className="h-arrow" /> The collection
          </Link>
          <span className="meta">
            No. {pad(index + 1)} · {item.category}
          </span>
        </div>
      </Reveal>

      <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
        <Reveal i={1}>
          <h1 className="h-page">{item.name}</h1>
          <p className="muted mt-4 max-w-2xl text-[1.0625rem] leading-relaxed">{item.tagline}</p>
        </Reveal>
        <div className="flex flex-wrap gap-2">
          <CopyButton text={aiPrompt(item)} label="Copy prompt for AI" icon={<Bot size={15} />} />
          <CopyButton text={installCommand(item.slug)} label="Copy install command" icon={<Terminal size={15} />} />
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-10 flex gap-2 sm:inline-flex" role="tablist">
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

      {tab === 'preview' ? (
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
            <h2 className="text-2xl font-medium tracking-tight"><span className="serif-num mr-2">I.</span>Install</h2>
            <p className="mt-1 text-sm text-fg-2">With the shadcn CLI in any React project:</p>
            <div className="mt-3">
              <CodeBlock code={installCommand(item.slug)} />
            </div>
            <p className="mt-3 text-sm text-fg-2">Or copy the two files below into your project. No other dependencies.</p>
          </section>
          <section>
            <h2 className="text-2xl font-medium tracking-tight"><span className="serif-num mr-2">II.</span>Source</h2>
            <div className="mt-3 flex gap-2">
              {item.files.map((f, i) => (
                <button key={f.name} onClick={() => setFile(i)} aria-pressed={file === i} className={`tab-h !py-1.5 font-mono !text-[13px] ${file === i ? 'is-on' : ''}`}>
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

      <Link to={`/components/${next.slug}`} className="work group rule-2 mt-16 flex items-center justify-between pt-8">
        <div>
          <div className="meta">Next work · No. {pad(registry.indexOf(next) + 1)}</div>
          <div className="work-title h-title mt-3">{next.name}</div>
        </div>
        <ArrowRight size={28} className="h-arrow muted" />
      </Link>
    </div>
  );
}
