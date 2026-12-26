import { ArrowUpRight, Plus } from 'lucide-react';
import { UPDATED, type Moment } from '@/lib/company';

/** Pieces shared by the founder, about, press and contact pages. */
export const Facts = ({ items }: { items: [string, string][] }) => (
  <dl className="co-facts">
    {items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
  </dl>
);

export const Timeline = ({ items }: { items: Moment[] }) => (
  <ol className="co-time">
    {items.map((m) => (
      <li key={m.when + m.what}>
        <span>{m.when}</span>
        <div><strong>{m.what}</strong>{m.more && <p>{m.more}</p>}</div>
      </li>
    ))}
  </ol>
);

export const Profiles = ({ items }: { items: { name: string; handle: string; url: string }[] }) => (
  <ul className="row-list">
    {items.map((p) => (
      <li key={p.url}>
        <a href={p.url} target="_blank" rel="me noreferrer">
          <span><strong>{p.name}</strong><small>{p.handle}</small></span>
          <i aria-hidden="true"><ArrowUpRight size={19} /></i>
        </a>
      </li>
    ))}
  </ul>
);

export const Faq = ({ id, title, quiet, items }: { id: string; title: string; quiet: string; items: [string, string][] }) => (
  <section className="pg-block hm-faq" aria-labelledby={id}>
    <h2 id={id} className="hm-title">{title} <span className="hm-quiet">{quiet}</span></h2>
    <div>{items.map(([q, a]) => <details key={q}><summary>{q} <Plus size={20} /></summary><p>{a}</p></details>)}</div>
  </section>
);

export const Updated = () => <p className="co-updated">Last updated <time dateTime={UPDATED.iso}>{UPDATED.text}</time></p>;
