import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronRight, FileCode2 } from 'lucide-react';
import { CopyButton } from '@/components/gallery/CopyButton';
import { agentSetup, MCP_URL } from '@/lib/agentSetup';
import { useFlavor } from '@/lib/flavor';
import { registry } from '@/registry';
import { LogoMark } from './Logo';
import './AgentSetup.css';

const editors = Object.values(agentSetup);
type Editor = keyof typeof agentSetup;

function EditorIcon({ id }: { id: Editor }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {id === 'claude' && (
        <g stroke="#da7148" strokeWidth="2.3" strokeLinecap="round">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M12 12V${i % 3 === 0 ? 3 : 2}`} transform={`rotate(${i * 30} 12 12)`} />
          ))}
        </g>
      )}
      {id === 'cursor' && (
        <g fill="currentColor">
          <path d="M12 1 22 6.5 12 12 2 6.5Z" />
          <path d="M2 6.5 12 12v11L2 17.5Z" opacity=".38" />
          <path d="M12 12 22 6.5v11L12 23Z" opacity=".78" />
        </g>
      )}
      {id === 'codex' && (
        <>
          <path fill="#3879ff" d="M5.5 20A5.5 5.5 0 0 1 4 9.2a8.1 8.1 0 0 1 15.7.6A5.2 5.2 0 0 1 18.8 20Z" />
          <path d="m7 10 3 3-3 3m5 0h4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

const paths = ['M0 57 H16 C56 57 44 21 84 21 H100', 'M0 70 H100', 'M0 83 H16 C56 83 44 119 84 119 H100'];

export function AgentSetup() {
  const [selected, select] = useState<Editor>('codex');
  const editor = agentSetup[selected];
  const [flavor] = useFlavor();
  const language = flavor.lang === 'ts' ? 'TypeScript' : 'JavaScript';
  const styling = flavor.styling === 'tw' ? 'Tailwind' : 'CSS';
  const example = registry.find((item) => item.slug === 'odometer-pricing') ?? registry[0];
  const prompt = `Add CoderGallery’s ${example.name} to my page using ${language} and ${styling}.`;

  return (
    <section className="agent-setup gallery-width" aria-labelledby="agent-heading" id="use-with-ai">
      <div className="agent-heading">
        <h2 className="gallery-title" id="agent-heading">
          <span>Connect once.</span> Build with <em>AI.</em>
        </h2>
        <div>
          <p>
            Give your editor access to all {registry.length} CoderGallery components. Describe what you need and it can
            add the code to your project.
          </p>
          <Link className="h-link" to={`/ai?editor=${selected}`}>
            Setup guide <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <div className="agent-steps">
        <div className="agent-step agent-setup-step">
          <div className="agent-art">
            <div className="agent-command" key={selected}>
              <code className="agent-ghost" aria-hidden="true">
                $ npm run dev
              </code>
              <div className="agent-line">
                {'command' in editor ? (
                  <code>
                    <b>$</b> {editor.command}
                  </code>
                ) : (
                  <code>
                    <b>{editor.file}</b>
                    <br />
                    {MCP_URL}
                  </code>
                )}
                <CopyButton
                  text={'command' in editor ? editor.command : editor.config}
                  srLabel={`Copy ${editor.name} ${'command' in editor ? 'command' : 'configuration'}`}
                  className="agent-copy"
                />
              </div>
              <code className="agent-ghost" aria-hidden="true">
                $ npx shadcn@latest add …
              </code>
            </div>
          </div>
          <div aria-live="polite">
            {'command' in editor ? (
              <>
                <h3>Run one command</h3>
                <p>Run the command in your terminal, then reopen {editor.name} to use CoderGallery’s MCP server.</p>
              </>
            ) : (
              <>
                <h3>Copy the Cursor config</h3>
                <p>
                  Merge the copied JSON into <code>{editor.file}</code> and enable CoderGallery in Cursor’s MCP
                  settings.
                </p>
              </>
            )}
          </div>
        </div>
        <div className="agent-step agent-picker">
          <div className="agent-art">
            <div className="agent-map">
              <div className="agent-logo">
                <LogoMark className="h-9 w-9" />
              </div>
              <svg viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true">
                {editors.map(({ id }, i) => (
                  <g key={id} className={id === selected ? 'is-active' : ''}>
                    <path d={paths[i]} vectorEffect="non-scaling-stroke" />
                    <circle cx="100" cy={21 + 49 * i} r="2.8" />
                    {id === selected && (
                      <path className="agent-pulse" pathLength="100" d={paths[i]} vectorEffect="non-scaling-stroke" />
                    )}
                  </g>
                ))}
              </svg>
              <div className="agent-editors" role="group" aria-label="Choose your editor">
                {editors.map(({ id, name }) => (
                  <button key={id} type="button" aria-pressed={id === selected} onClick={() => select(id)}>
                    <EditorIcon id={id} /> {name}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div>
            <h3>Choose your editor</h3>
            <p>Select an editor to see its setup. CoderGallery needs no account or API key.</p>
          </div>
        </div>
        <div className="agent-step">
          <div className="agent-art">
            <div className="agent-terminal">
              <div className="agent-titlebar">
                <i aria-hidden="true" />
                ~/my-app
              </div>
              <div className="agent-prompt">
                <ChevronRight size={14} aria-hidden="true" />
                <code>{prompt}</code>
                <CopyButton className="agent-copy" text={prompt} srLabel="Copy example prompt" />
              </div>
              <Link to={`/components/${example.slug}?tab=code`} className="agent-result">
                <FileCode2 size={15} /> {example.file}.{flavor.lang === 'ts' ? 'tsx' : 'jsx'}{' '}
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
          <div>
            <h3>Ask for a component</h3>
            <p>Try the example in {editor.name}, or describe a section and let your agent find a match.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
