import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Check, MessageSquareText, Plug, Terminal } from 'lucide-react';
import { CopyButton } from '@/components/gallery/CopyButton';
import { PageHeader } from '@/components/site/PageHeader';
import { Reveal } from '@/components/site/Reveal';
import { registry } from '@/registry';
import { useSeo } from '@/lib/useSeo';

const MCP_URL = 'https://mcp.codergallery.com/mcp';
const REGISTRY_URL = 'https://codergallery.com/r/{name}.json';

const COMPONENTS_JSON = `{
  "registries": {
    "@codergallery": "${REGISTRY_URL}"
  }
}`;

type Client = { id: string; name: string; command?: string; file?: string; config?: string; steps?: ReactNode[]; after?: ReactNode };

const CLIENTS: Client[] = [
  {
    id: 'claude',
    name: 'Claude Code',
    command: `claude mcp add --transport http codergallery ${MCP_URL}`,
    after: (
      <>
        Run <code className="ic">/mcp</code> in Claude Code. You should see <b>codergallery</b> marked as connected.
      </>
    ),
  },
  {
    id: 'cursor',
    name: 'Cursor',
    file: '.cursor/mcp.json',
    config: `{
  "mcpServers": {
    "codergallery": {
      "url": "${MCP_URL}"
    }
  }
}`,
    after: (
      <>
        Put it in <code className="ic">~/.cursor/mcp.json</code> instead to use it in every project. Then open <b>Cursor Settings</b>, find <b>MCP</b> and switch on <b>codergallery</b>.
      </>
    ),
  },
  {
    id: 'codex',
    name: 'Codex',
    file: '~/.codex/config.toml',
    config: `[mcp_servers.codergallery]
url = "${MCP_URL}"`,
    after: <>Codex reads this file when it starts, so restart Codex after you save it.</>,
  },
  {
    id: 'vscode',
    name: 'VS Code',
    file: '.vscode/mcp.json',
    config: `{
  "servers": {
    "codergallery": {
      "type": "http",
      "url": "${MCP_URL}"
    }
  }
}`,
    after: (
      <>
        Open <code className="ic">.vscode/mcp.json</code> and press <b>Start</b> next to codergallery. Copilot can then use it in agent mode.
      </>
    ),
  },
  {
    id: 'lovable',
    name: 'Lovable',
    steps: [
      <>
        Open <b>Connectors</b>, press <b>Add custom</b> and choose <b>MCP server</b>.
      </>,
      <>
        Name it <b>CoderGallery</b> and keep <b>Direct connection</b>.
      </>,
      <>Paste the server link from above as the Server URL.</>,
      <>
        Choose <b>No authentication</b>, then press <b>Add server</b>.
      </>,
    ],
    after: <>Lovable can now pull CoderGallery sections into any project you build.</>,
  },
];

const PROMPTS = [
  'Find a hero section on CoderGallery for my SaaS landing page',
  "Add CoderGallery's Orbit Hero to my home page with our own headline",
  "Build a pricing page with CoderGallery's Odometer Pricing and FAQ Stack",
  "What props does CoderGallery's Glyph Hero take?",
];

const TOOLS = [
  ['search_components', 'Finds the right piece from a plain description'],
  ['get_component', 'Props, defaults and a usage example'],
  ['get_component_code', 'Full source in any of the four flavours'],
  ['get_install_command', 'The one-line install for your package manager'],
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
    'CoderGallery MCP server: React components in Cursor, Claude Code, Codex and Lovable | CoderGallery',
    `Connect Cursor, Claude Code, Codex, VS Code or Lovable to the free CoderGallery MCP server. Your AI can search ${registry.length} animated React components and page sections, read their props and install them. No account, no API key.`,
    '/ai',
  );
  const [client, setClient] = useState(CLIENTS[0].id);
  const c = CLIENTS.find((x) => x.id === client) ?? CLIENTS[0];

  return (
    <div className="container pb-16 pt-32 sm:pt-40">
      <PageHeader
        eyebrow="Use with AI"
        aside="MCP server · Free · No API key"
        title={
          <>
            Ask your AI for <em>a hero.</em>
          </>
        }
        lede={`Connect your AI editor to the CoderGallery MCP server with one link. It can then search all ${registry.length} components, read their props and install the one you describe, straight into your project.`}
      >
        <Reveal i={3}>
          <div className="code-h mt-10 flex max-w-2xl items-center justify-between gap-3 py-2 pl-5 pr-2">
            <span className="flex min-w-0 items-center gap-3">
              <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: 'var(--h-accent)' }} aria-hidden="true" />
              <code className="truncate text-[14px] text-[#ECE8DF]">{MCP_URL}</code>
            </span>
            <CopyButton text={MCP_URL} label="Copy link" className="copy-h !inline-flex !w-auto shrink-0 items-center gap-2 whitespace-nowrap px-3 text-[12.5px]" />
          </div>
        </Reveal>
        <Reveal i={4}>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
            {['Free, with no account or key', 'One link for every editor', 'Always has the newest components'].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <Check size={16} style={{ color: 'var(--h-accent)' }} />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </PageHeader>

      <div className="mt-20 space-y-16">
        <Step n="01" title={<>Connect your AI editor</>}>
          <p className="muted max-w-xl leading-relaxed">Pick your editor. It takes one command or one small file.</p>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="AI editor">
            {CLIENTS.map((x) => (
              <button key={x.id} role="tab" aria-selected={client === x.id} onClick={() => setClient(x.id)} className="tab-h">
                {x.name}
              </button>
            ))}
          </div>
          <div className="mt-6 max-w-2xl space-y-4" role="tabpanel" aria-label={c.name}>
            {c.command && <Snippet code={c.command} label="Run in your terminal" prompt />}
            {c.config && <Snippet code={c.config} label={c.file ?? 'Config'} />}
            {c.steps && (
              <ol className="panel-h divide-y divide-[color:var(--h-line)]">
                {c.steps.map((step, i) => (
                  <li key={i} className="flex gap-4 px-5 py-4 text-[15px] leading-relaxed">
                    <span className="serif-num w-5 shrink-0 text-xl leading-none">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            )}
            {c.after && (
              <p className="flex gap-3 pt-1 text-[15px] leading-relaxed">
                <Plug size={17} className="mt-1 shrink-0" style={{ color: 'var(--h-accent)' }} />
                <span>{c.after}</span>
              </p>
            )}
          </div>
        </Step>

        <Step n="02" title={<>Ask for what you want</>} i={1}>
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
            <span className="meta">What your AI can do</span>
            <dl className="mt-5 space-y-3">
              {TOOLS.map(([name, what]) => (
                <div key={name} className="grid gap-1 sm:grid-cols-[13rem_1fr] sm:gap-4">
                  <dt className="font-mono text-[13px]">{name}</dt>
                  <dd className="muted text-[14.5px]">{what}</dd>
                </div>
              ))}
            </dl>
            <p className="muted mt-5 border-t border-[color:var(--h-line)] pt-4 text-[14.5px] leading-relaxed">
              It picks JavaScript or TypeScript, plain CSS or Tailwind to match your project. Every component has zero dependencies besides React.
            </p>
          </div>
        </Step>
      </div>

      <div className="mt-24 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="panel-h flex h-full flex-col p-8">
            <span className="flex items-center justify-between">
              <span className="meta">Already use shadcn?</span>
              <Terminal size={18} className="muted" />
            </span>
            <h3 className="mt-5 text-xl font-medium tracking-tight">Add CoderGallery as a registry</h3>
            <p className="muted mt-2 text-[15px] leading-relaxed">
              Add this to <code className="ic">components.json</code> and any component is one short command away. It also works with the shadcn MCP server.
            </p>
            <div className="mt-auto space-y-3 pt-6">
              <Snippet code={COMPONENTS_JSON} label="components.json" />
              <Snippet code="npx shadcn@latest add @codergallery/orbit-hero" label="Terminal" prompt />
            </div>
          </div>
        </Reveal>
        <Reveal i={1}>
          <div className="panel-h flex h-full flex-col p-8">
            <span className="flex items-center justify-between">
              <span className="meta">Bolt, v0 or ChatGPT?</span>
              <Bot size={18} className="muted" />
            </span>
            <h3 className="mt-5 text-xl font-medium tracking-tight">Paste a ready-made prompt</h3>
            <p className="muted mt-2 text-[15px] leading-relaxed">
              No MCP in your tool? Every component page has a <b>Copy prompt for AI</b> button with the full source inside, so you can paste it straight into the chat.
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
            ['Is it really free?', 'Yes. The CoderGallery MCP server and every component are free. There is no account, key or paid plan.'],
            ['Where does the code go?', 'Into your project, as plain files you own. There is no package to install or keep updated.'],
            ['How does it stay current?', 'The server reads the live catalog on codergallery.com, so new components show up in your editor the day they ship.'],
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
