import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Check, MessageSquareText, Plug, Terminal } from 'lucide-react';
import { CopyButton } from '@/components/gallery/CopyButton';
import { PageHeader } from '@/components/site/PageHeader';
import { Reveal } from '@/components/site/Reveal';
import { registry } from '@/registry';
import { useSeo } from '@/lib/useSeo';

const REGISTRY_URL = 'https://codergallery.com/r/{name}.json';

const COMPONENTS_JSON = `{
  "registries": {
    "@codergallery": "${REGISTRY_URL}"
  }
}`;

type Client = { id: string; name: string; command?: string; file: string; config: string; after: ReactNode };

const MCP_JSON = `{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}`;

const CLIENTS: Client[] = [
  {
    id: 'claude',
    name: 'Claude Code',
    command: 'npx shadcn@latest mcp init --client claude',
    file: '.mcp.json',
    config: MCP_JSON,
    after: (
      <>
        Restart Claude Code and run <code className="ic">/mcp</code>. You should see <b>shadcn</b> marked as connected.
      </>
    ),
  },
  {
    id: 'cursor',
    name: 'Cursor',
    command: 'npx shadcn@latest mcp init --client cursor',
    file: '.cursor/mcp.json',
    config: MCP_JSON,
    after: (
      <>
        Open <b>Cursor Settings</b>, find <b>MCP</b> and switch on the <b>shadcn</b> server.
      </>
    ),
  },
  {
    id: 'codex',
    name: 'Codex',
    file: '~/.codex/config.toml',
    config: `[mcp_servers.shadcn]
command = "npx"
args = ["shadcn@latest", "mcp"]`,
    after: <>Codex reads this file when it starts, so restart Codex after you save it.</>,
  },
  {
    id: 'vscode',
    name: 'VS Code',
    command: 'npx shadcn@latest mcp init --client vscode',
    file: '.vscode/mcp.json',
    config: `{
  "servers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}`,
    after: (
      <>
        Open <code className="ic">.vscode/mcp.json</code> and press <b>Start</b> next to the shadcn server. Copilot can then use it in agent mode.
      </>
    ),
  },
];

const PROMPTS = [
  'Show me the hero sections in the @codergallery registry',
  'Add @codergallery/orbit-hero to my landing page',
  'Build a pricing page with the odometer pricing and FAQ stack from @codergallery',
  'Find a CoderGallery text animation for my headline and install the TypeScript + Tailwind version',
];

const FLAVORS = [
  { label: 'JavaScript + CSS', suffix: '' },
  { label: 'TypeScript + CSS', suffix: '-ts' },
  { label: 'JavaScript + Tailwind', suffix: '-tw' },
  { label: 'TypeScript + Tailwind', suffix: '-ts-tw' },
];

/** Flat token colours for the small snippets on this page (JSON, TOML, shell). */
function tint(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /("(?:[^"\\]|\\.)*")(\s*[:=])?|^(\[[^\]\n]+\])|^(\$ )/gm;
  let last = 0;
  let k = 0;
  for (const m of code.matchAll(re)) {
    if (m.index > last) out.push(code.slice(last, m.index));
    if (m[1]) {
      out.push(<span key={k++} className={m[2] ? 't' : 's'}>{m[1]}</span>);
      if (m[2]) out.push(m[2]);
    } else if (m[3]) out.push(<span key={k++} className="k">{m[3]}</span>);
    else if (m[4]) out.push(<span key={k++} className="c">{m[4]}</span>);
    last = m.index + m[0].length;
  }
  out.push(code.slice(last));
  return out;
}

function Snippet({ code, label, prompt = false }: { code: string; label: string; prompt?: boolean }) {
  return (
    <div className="code-h overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-[rgb(236_232_223_/_0.1)] py-2 pl-4 pr-2">
        <span className="text-[11px] uppercase tracking-[0.12em] text-[#8A867C]">{label}</span>
        <CopyButton text={code} className="copy-h" />
      </div>
      <pre className="overflow-x-auto px-4 py-3.5">
        <code>{tint(prompt ? `$ ${code}` : code)}</code>
      </pre>
    </div>
  );
}

function Step({ n, title, children, i = 0 }: { n: string; title: ReactNode; children: ReactNode; i?: number }) {
  return (
    <Reveal i={i}>
      <section className="rule-2 grid gap-6 pt-10 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-12">
        <div>
          <span className="serif-num text-4xl">{n}</span>
          <h2 className="mt-3 text-2xl font-medium tracking-tight">{title}</h2>
        </div>
        <div className="min-w-0">{children}</div>
      </section>
    </Reveal>
  );
}

export default function UseWithAI() {
  useSeo(
    'Use CoderGallery with AI: Cursor, Claude Code and Codex (free MCP) | CoderGallery',
    `Let Cursor, Claude Code, Codex or VS Code search and install ${registry.length} free animated React components. Free setup with the shadcn MCP server, no account and no API key.`,
    '/ai',
  );
  const [client, setClient] = useState(CLIENTS[0].id);
  const c = CLIENTS.find((x) => x.id === client) ?? CLIENTS[0];

  return (
    <div className="container pb-16 pt-32 sm:pt-40">
      <PageHeader
        eyebrow="Use with AI"
        aside="Free · No account · No API key"
        title={
          <>
            Ask your AI for <em>a hero.</em>
          </>
        }
        lede={`Connect Cursor, Claude Code, Codex or VS Code to CoderGallery in two small steps. Your AI can then search all ${registry.length} components and install the one you describe, straight into your project.`}
      >
        <Reveal i={3}>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
            {['Free and open, nothing to sign up for', 'Runs on your computer through npx', 'Works with any shadcn project'].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <Check size={16} style={{ color: 'var(--h-accent)' }} />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </PageHeader>

      <div className="mt-20 space-y-16">
        <Step n="01" title={<>Add CoderGallery to your project</>}>
          <p className="muted max-w-xl leading-relaxed">
            Open <code className="ic">components.json</code> in the root of your project and add a <code className="ic">registries</code> entry. This tells shadcn, and your AI, where CoderGallery lives.
          </p>
          <div className="mt-6 max-w-2xl">
            <Snippet code={COMPONENTS_JSON} label="components.json" />
          </div>
          <p className="muted mt-4 max-w-xl text-[14.5px] leading-relaxed">
            No <code className="ic">components.json</code> yet? Run <code className="ic">npx shadcn@latest init</code> first. It works with Vite, Next.js and most React setups.
          </p>
        </Step>

        <Step n="02" title={<>Connect your AI editor</>} i={1}>
          <p className="muted max-w-xl leading-relaxed">
            Your editor talks to the free shadcn MCP server, which reads the CoderGallery registry. Pick your editor.
          </p>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="AI editor">
            {CLIENTS.map((x) => (
              <button key={x.id} role="tab" aria-selected={client === x.id} onClick={() => setClient(x.id)} className="tab-h">
                {x.name}
              </button>
            ))}
          </div>
          <div className="mt-6 max-w-2xl space-y-4" role="tabpanel" aria-label={c.name}>
            {c.command && (
              <>
                <Snippet code={c.command} label="Run in your project" prompt />
                <p className="meta !normal-case !tracking-normal">Or add it yourself:</p>
              </>
            )}
            <Snippet code={c.config} label={c.file} />
            <p className="flex gap-3 pt-1 text-[15px] leading-relaxed">
              <Plug size={17} className="mt-1 shrink-0" style={{ color: 'var(--h-accent)' }} />
              <span>{c.after}</span>
            </p>
          </div>
        </Step>

        <Step n="03" title={<>Ask for what you want</>} i={2}>
          <p className="muted max-w-xl leading-relaxed">Describe the section in plain words, or name the component. Copy one of these to try it.</p>
          <ul className="mt-6 max-w-2xl">
            {PROMPTS.map((p) => (
              <li key={p} className="rule flex items-center justify-between gap-4 py-4 last:border-b last:border-[color:var(--h-line)]">
                <span className="flex items-start gap-3 text-[15.5px]">
                  <MessageSquareText size={17} className="muted mt-[3px] shrink-0" />
                  {p}
                </span>
                <CopyButton text={p} className="exh-btn shrink-0" />
              </li>
            ))}
          </ul>
          <div className="panel-h mt-8 max-w-2xl p-6">
            <span className="meta">Pick your flavour</span>
            <p className="muted mt-3 text-[15px] leading-relaxed">Every component comes in four versions. Add the ending to the name, or just tell your AI which one you use.</p>
            <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2.5 font-mono text-[13px] sm:grid-cols-2">
              {FLAVORS.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-3">
                  <dt className="muted font-sans text-[14px]">{f.label}</dt>
                  <dd>orbit-hero{f.suffix}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Step>
      </div>

      <div className="mt-24 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="panel-h flex h-full flex-col p-8">
            <span className="flex items-center justify-between">
              <span className="meta">No AI editor?</span>
              <Terminal size={18} className="muted" />
            </span>
            <h3 className="mt-5 text-xl font-medium tracking-tight">Install from the terminal</h3>
            <p className="muted mt-2 text-[15px] leading-relaxed">After step 01, any component is one short command away. The same command works without step 01 if you use the full link from a component page.</p>
            <div className="mt-auto pt-6">
              <Snippet code="npx shadcn@latest add @codergallery/orbit-hero" label="Terminal" prompt />
            </div>
          </div>
        </Reveal>
        <Reveal i={1}>
          <div className="panel-h flex h-full flex-col p-8">
            <span className="flex items-center justify-between">
              <span className="meta">Lovable, Bolt or v0?</span>
              <Bot size={18} className="muted" />
            </span>
            <h3 className="mt-5 text-xl font-medium tracking-tight">Paste a ready-made prompt</h3>
            <p className="muted mt-2 text-[15px] leading-relaxed">
              Browser builders can't start the MCP server on your computer. Every component page has a <b>Copy prompt for AI</b> button with the full source inside, so you can paste it straight into the chat.
            </p>
            <Link to="/components" className="h-link mt-auto self-start pt-6">
              Browse the components <ArrowRight size={15} className="h-arrow" />
            </Link>
          </div>
        </Reveal>
      </div>

      <Reveal>
        <div className="rule-2 mt-24 grid gap-10 pt-10 md:grid-cols-3">
          {[
            ['Is it really free?', 'Yes. The shadcn MCP server is free and open source, and CoderGallery is free. There is no account, key or paid plan.'],
            ['Where does the code go?', 'Into your project, like any shadcn component. The files are yours to change, with no package to keep updated.'],
            ['Does it need the internet?', 'Only to fetch the components from codergallery.com. Everything else runs on your own computer.'],
          ].map(([q, a]) => (
            <div key={q}>
              <h3 className="font-medium">{q}</h3>
              <p className="muted mt-2 text-[15px] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
