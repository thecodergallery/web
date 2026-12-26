import { useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { CopyButton } from '@/components/gallery/CopyButton';
import { PageHeader } from '@/components/site/PageHeader';
import { AskDemo } from './AskDemo';
import { registry } from '@/registry';
import { agentSetup, MCP_URL } from '@/lib/agentSetup';
import { aiFaq } from '@/lib/aiFaq';
import { useSeo } from '@/lib/useSeo';

const REGISTRY_URL = 'https://codergallery.com/r/{name}.json';

const COMPONENTS_JSON = `{
  "registries": {
    "@codergallery": "${REGISTRY_URL}"
  }
}`;

type Client = { id: string; name: string; command?: string; file?: string; config?: string; steps?: ReactNode[]; after?: ReactNode };

const CLIENTS: Client[] = [
  {
    ...agentSetup.claude,
    after: (
      <>
        Run <code className="ic">/mcp</code> in Claude Code. You should see <b>codergallery</b> marked as connected.
      </>
    ),
  },
  {
    ...agentSetup.cursor,
    after: (
      <>
        Put it in <code className="ic">~/.cursor/mcp.json</code> instead to use it in every project. Then open <b>Cursor Settings</b>, find <b>MCP</b> and switch on <b>codergallery</b>.
      </>
    ),
  },
  {
    ...agentSetup.codex,
    file: '~/.codex/config.toml',
    config: `[mcp_servers.codergallery]
url = "${MCP_URL}"`,
    after: <>Use either the command or the configuration file. Restart Codex to load the server.</>,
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

const example = registry[0];
const PROMPTS = [
  'Find a SaaS template on CoderGallery',
  "List the available CoderGallery templates",
  `Install CoderGallery's ${example.name} in my project`,
  `What props does CoderGallery's ${example.name} take?`,
  'Build a pricing page with CoderGallery in the Soft style',
];

const TOOLS = [
  ['search_components', 'Finds the right piece from a plain description'],
  ['get_component', 'Props, defaults and a usage example'],
  ['get_component_code', 'Full source in any of the four flavours and three UI styles'],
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
    <div className="code-h code-card">
      <div className="flex items-center justify-between gap-3 border-b border-[rgb(236_232_223_/_0.1)] py-2 pl-4 pr-2">
        <span className="text-[13px] text-[#9a9aa2]">{label}</span>
        <CopyButton text={code} className="copy-h" />
      </div>
      <pre className="overflow-x-auto px-4 py-3.5">
        <code>{tint(prompt ? `$ ${code}` : code)}</code>
      </pre>
    </div>
  );
}

export default function UseWithAI() {
  useSeo(
    'CoderGallery MCP server: React components in Cursor, Claude Code and Codex',
    `Connect Cursor, Claude Code, Codex, VS Code or Lovable to the free CoderGallery MCP server. Your AI can search ${registry.length} animated React components and page sections, read their props and install them. No account, no API key.`,
    '/ai',
  );
  const [params] = useSearchParams();
  const [client, setClient] = useState(() => CLIENTS.find((x) => x.id === params.get('editor'))?.id ?? CLIENTS[0].id);

  const at = CLIENTS.findIndex((x) => x.id === client);
  return (
    <div className="container pg">
      <div className="ai-top">
        <PageHeader
          title="Give your AI"
          quiet="better components."
          lede={`Connect your editor to the free CoderGallery MCP server. It can then search all ${registry.length} components, read their props and add the one you describe to your project.`}
        >
          <div className="hm-command ai-link">
            <code>{MCP_URL}</code>
            <CopyButton text={MCP_URL} label="Copy link" className="main-action is-small" />
          </div>
          <p className="muted mt-4 text-[15px]">No account and no API key. New components show up by themselves.</p>
        </PageHeader>
        <AskDemo />
      </div>

      <section className="pg-block" aria-labelledby="setup-title">
        <h2 id="setup-title" className="hm-title">Pick your editor. <span className="hm-quiet">One command or one small file.</span></h2>
        <div className="ai-setup">
          <div className="ai-tabs" role="tablist" aria-label="AI editor" style={{ ['--at' as string]: at }}>
            {CLIENTS.map((x) => (
              <button key={x.id} role="tab" aria-selected={client === x.id} onClick={() => setClient(x.id)}>{x.name}</button>
            ))}
          </div>
          {/* All panels stay in the page, so search engines and AI tools can read every setup. */}
          {CLIENTS.map((c) => (
            <div key={c.id} hidden={client !== c.id} className="ai-panel" role="tabpanel" aria-label={c.name}>
              {c.command && <Snippet code={c.command} label="Run in your terminal" prompt />}
              {c.config && <Snippet code={c.config} label={c.command ? `Or add to ${c.file}` : c.file ?? 'Config'} />}
              {c.steps && <ol>{c.steps.map((step, i) => <li key={i}>{step}</li>)}</ol>}
              {c.after && <p>{c.after}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="pg-block" aria-labelledby="tools-title">
        <h2 id="tools-title" className="hm-title">What it can do <span className="hm-quiet">once it's connected.</span></h2>
        <dl className="ai-tools">
          {TOOLS.map(([name, what]) => <div key={name}><dt>{what}</dt><dd>{name}</dd></div>)}
        </dl>
        <div className="ai-prompts">
          <p>Copy one to try it:</p>
          {PROMPTS.map((p) => <CopyButton key={p} text={p} label={p} className="alt-action" />)}
        </div>
      </section>

      <section className="pg-block" aria-labelledby="other-title">
        <h2 id="other-title" className="hm-title">No MCP? <span className="hm-quiet">Two other ways in.</span></h2>
        <div className="ai-other">
          <div>
            <h3>Install by name with shadcn</h3>
            <p className="muted">CoderGallery is in the <a className="h-link" href="https://ui.shadcn.com/docs/directory" target="_blank" rel="noreferrer">shadcn registry directory</a>, so any component is one short command away.</p>
            <Snippet code={`npx shadcn@latest add @codergallery/${example.slug}`} label="Terminal" prompt />
            <p className="muted">Using the shadcn MCP server? Add CoderGallery to <code className="ic">components.json</code> so it can search the library.</p>
            <Snippet code={COMPONENTS_JSON} label="components.json" />
          </div>
          <div>
            <h3>Paste a ready-made prompt</h3>
            <p className="muted">For Bolt, v0 or ChatGPT: every component page has a <b>Copy for AI</b> button with the full source inside. Paste it straight into the chat.</p>
            <Link to="/components" className="alt-action">Browse components <ArrowRight size={16} className="hm-arrow" /></Link>
          </div>
        </div>
      </section>

      <section className="pg-block hm-faq" aria-labelledby="ai-faq">
        <h2 id="ai-faq" className="hm-title">Good to know. <span className="hm-quiet">Before you connect.</span></h2>
        <div>
          {aiFaq.map(([q, a]) => <details key={q}><summary>{q} <Plus size={20} /></summary><p>{a}</p></details>)}
        </div>
      </section>
    </div>
  );
}
