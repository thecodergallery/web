var e=`import type { CSSProperties } from 'react';
import './Directory404.css';
export interface Directory404Props {
  theme?: 'light' | 'dark';
  accent?: string;
  title?: string;
  message?: string;
  button?: string;
  href?: string;
  path?: string;
  height?: number;
  showCode?: boolean;
  browse?: string;
  docs?: string;
  journal?: string;
  contact?: string;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}
export default function Directory404({
  theme = 'dark',
  accent = '#FF5A1F',
  title = 'Page missing.',
  message = 'This address may have changed. Try one of these destinations.',
  button = 'Back to home',
  href = '/',
  path = '/journal/field-notes',
  height = 620,
  showCode = true,
  browse = '/components',
  docs = '/components/introduction',
  journal = '/blog/',
  contact = '/links',
  id,
  className = '',
}: Directory404Props) {
  return (
    <section id={id} data-mech="directory-404"
      className={'directory-404 ' + className}
      data-theme={theme}
      style={{ '--a': 'var(--cg-accent,' + accent + ')', '--height': height + 'px' } as CSSProperties}
    >
      <div className="layout">
        <div>
          {showCode && <small>404</small>}
          <h1>{title}</h1>
          {message && <p>{message}</p>}
          <div>{path && <code>{path}</code>}</div>
          {button && (
            <a className="home" href={href}>
              <span aria-hidden="true">←</span>
              {button}
            </a>
          )}
        </div>
        <nav aria-label="Suggested destinations">
          {[
            ['Browse', browse, 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],
            ['Docs', docs, 'M4 3h13l3 3v15H4zM8 10h8M8 14h6'],
            ['Journal', journal, 'M4 20l1-5L17 3l4 4L9 19zM14 6l4 4'],
            ['Links', contact, 'M2 5h20v14H2zM2 5l10 8L22 5'],
          ].map(([text, url, icon]) => (
            <a key={text} href={url}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d={icon} />
              </svg>
              <span>{text} ↗</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
`;export{e as default};