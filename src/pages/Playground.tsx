import { lazy, Suspense, useCallback, useEffectEvent, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Link2, Play, RotateCcw, Trash2 } from 'lucide-react';
import { compile, type Lang } from '@/components/playground/run';
import { useSeo } from '@/lib/useSeo';
import { PageHeader } from '@/components/site/PageHeader';

const Editor = lazy(() => import('@/components/playground/Editor'));

import { TEMPLATES } from '@/components/playground/templates';
export { TEMPLATES } from '@/components/playground/templates';

const LABEL: Record<Lang, string> = { javascript: 'JavaScript', react: 'React', typescript: 'TypeScript' };
type Line = { level: string; text: string };

const encode = (s: string) => btoa(unescape(encodeURIComponent(s)));
const decode = (s: string) => {
  try {
    return decodeURIComponent(escape(atob(s)));
  } catch {
    return null;
  }
};
const store = {
  get: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* storage unavailable: the code still runs, it just isn't remembered */
    }
  },
};

export default function Playground() {
  useSeo(
    'Playground: run JavaScript, React and TypeScript in your browser | CoderGallery',
    'A free in-browser playground for JavaScript, React and TypeScript. No install, no sign-up: write code and see the result instantly.',
    '/playground',
  );
  const [params, setParams] = useSearchParams();
  const initial = params.get('lang');
  const [lang, setLang] = useState<Lang>(initial === 'react' || initial === 'typescript' ? initial : 'javascript');
  const fromUrl = params.get('code');
  const [code, setCode] = useState(() => (fromUrl && decode(fromUrl)) || store.get(`cg-playground:${lang}`) || TEMPLATES[lang]);
  const [lines, setLines] = useState<Line[]>([]);
  const [frameKey, setFrameKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  // The editor only loads in the browser (the page is pre-rendered without it).
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);
  const pending = useRef<string | null>(null);

  const switchLang = (l: Lang) => {
    setLang(l);
    setCode(store.get(`cg-playground:${l}`) || TEMPLATES[l]);
    setLines([]);
    const next = new URLSearchParams();
    next.set('lang', l);
    setParams(next, { replace: true });
  };

  const run = useCallback(() => {
    setLines([]);
    let compiled: string;
    try {
      compiled = compile(code, lang);
    } catch (e) {
      setLines([{ level: 'error', text: `Syntax error: ${(e as Error).message}` }]);
      return;
    }
    pending.current = compiled;
    setFrameKey((k) => k + 1); // fresh iframe = clean state for every run
  }, [code, lang]);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      const d = e.data;
      if (!d || d.source !== 'cg-sandbox' || e.source !== frame.current?.contentWindow) return;
      if (d.type === 'ready' && pending.current !== null) {
        frame.current?.contentWindow?.postMessage({ source: 'cg-playground', code: pending.current, mode: lang === 'react' ? 'react' : 'script' }, '*');
        pending.current = null;
      }
      if (d.type === 'console') setLines((l) => [...l, d.args]);
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [lang]);

  useEffect(() => {
    store.set(`cg-playground:${lang}`, code);
  }, [code, lang]);

  // Run once on load so the output panel isn't empty.
  const runInitial = useEffectEvent(run);
  useEffect(() => {
    const frame = requestAnimationFrame(() => runInitial());
    return () => cancelAnimationFrame(frame);
  }, [lang]);

  const share = async () => {
    const url = `${location.origin}/playground?lang=${lang}&code=${encodeURIComponent(encode(code))}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      /* clipboard blocked: the URL is still in the address bar */
    }
    window.history.replaceState(null, '', url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const color = (level: string) => (level === 'error' ? 'text-[#D98E6E]' : level === 'warn' ? 'text-[#E3C98A]' : 'text-code-foreground');

  return (
    <div className="container pg pg-tight">
      <PageHeader
        title="Write. Run."
        quiet="See it."
        lede="JavaScript, React and TypeScript right in your browser. Nothing to install, no account needed. Your code is saved on this device."
      />

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
        <div className="hm-seg" role="tablist" aria-label="Language" style={{ ['--n' as string]: Object.keys(LABEL).length, ['--at' as string]: Object.keys(LABEL).indexOf(lang) }}>
          {(Object.keys(LABEL) as Lang[]).map((l) => (
            <button
              key={l}
              role="tab"
              aria-selected={lang === l}
              onClick={() => switchLang(l)}
            >
              {LABEL[l]}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setCode(TEMPLATES[lang])} className="alt-action is-small">
            <RotateCcw size={15} /> Reset
          </button>
          <button onClick={share} className="alt-action is-small">
            <Link2 size={15} /> {copied ? 'Link copied' : 'Share'}
          </button>
          <button onClick={run} className="main-action is-small">
            <Play size={15} /> Run
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="pl-pane">
        <div className="h-[460px] overflow-hidden bg-code lg:h-[560px]">
          <Suspense fallback={<div className="h-full animate-pulse bg-code" />}>
            {mounted && <Editor key={lang} value={code} language={lang} onChange={setCode} onRun={run} />}
          </Suspense>
        </div>
        </div>
        <div className="pl-pane">
        <div className="flex h-[460px] flex-col overflow-hidden bg-code lg:h-[560px]">
          <iframe
            key={frameKey}
            ref={frame}
            title="Playground output"
            src="/sandbox/frame.html"
            sandbox="allow-scripts"
            className={lang === 'react' ? 'min-h-0 flex-1 border-b border-white/10 bg-[#0a0a0c]' : 'hidden'}
          />
          <div className={`${lang === 'react' ? 'h-40' : 'flex-1'} overflow-auto`}>
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
              <span className="text-[13px] text-white/60">Console</span>
              <button onClick={() => setLines([])} className="text-white/50 hover:text-white" aria-label="Clear console">
                <Trash2 size={14} />
              </button>
            </div>
            <div className="space-y-1 p-4 font-mono text-[13px]">
              {lines.length === 0 && <div className="text-white/35">{lang === 'react' ? 'Logs from your component show here.' : 'Press Run to see output.'}</div>}
              {lines.map((l, i) => (
                <pre key={i} className={`whitespace-pre-wrap break-words ${color(l.level)}`}>
                  {l.text}
                </pre>
              ))}
            </div>
          </div>
        </div>
        </div>
      </div>
      <p className="muted mt-4 text-sm">Ctrl/Cmd + Enter runs your code. In React mode you can import from "react".</p>
    </div>
  );
}
