var e=`import type { CSSProperties } from 'react';
const styles = \`.directory-404 {
  container-type: inline-size;
  --bg: var(--cg-bg, #fff);
  --fg: var(--cg-fg, #101011);
  --sub: var(--cg-muted, #54545a);
  --line: var(--cg-border, #ddd);
  background: var(--bg);
  color: var(--fg);
  font: 16px/1.5 var(--cg-font-body, system-ui, sans-serif);
  width: 100%;
}
.directory-404[data-theme='dark'] {
  --bg: var(--cg-bg, #101010);
  --fg: var(--cg-fg, #fafafa);
  --sub: var(--cg-muted, #bdbdc4);
  --line: var(--cg-border, #353535);
}
.directory-404 * {
  box-sizing: border-box;
}
.directory-404 .layout {
  min-height: var(--height);
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 48px 6%;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.directory-404 h1 {
  font: 550 clamp(38px, 6.4cqw, 89px)/1.03 var(--cg-font-display, system-ui);
  letter-spacing: -0.066em;
  margin: 14px 0;
  text-wrap: balance;
}
.directory-404 p {
  margin: 14px auto 22px;
  max-width: 40ch;
  color: var(--sub);
  font-size: clamp(15px, 1.8cqw, 19px);
}
.directory-404 small {
  font: 12px monospace;
  letter-spacing: 0.14em;
}
.directory-404 .home {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  background: var(--fg);
  color: var(--bg);
  text-decoration: none;
  border-radius: 999px;
  padding: 12px 22px;
  font-size: 14px;
  font-weight: 550;
  margin-top: 14px;
}
.directory-404 .home span {
  transition: transform 0.22s;
}
.directory-404 .home:hover span {
  transform: translateX(-4px);
}
.directory-404 a:focus-visible {
  outline: 3px solid var(--cg-focus, var(--a));
  outline-offset: 4px;
}
.directory-404 small {
  display: block;
  font: 600 clamp(80px, 12cqw, 160px)/1 system-ui;
  letter-spacing: -0.09em;
}
.directory-404 h1 {
  font-size: clamp(26px, 3.2cqw, 46px);
}
.directory-404 code {
  color: var(--a);
  background: var(--fg);
  padding: 4px 8px;
  border-radius: 4px;
  font: 13px monospace;
}
.directory-404[data-theme='dark'] code {
  background: #222;
}
.directory-404 nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  width: 100%;
}
.directory-404 nav a {
  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: space-between;
  gap: 44px;
  border: 1px solid var(--line);
  padding: 20px;
  border-radius: 14px;
  color: inherit;
  text-decoration: none;
  transition: transform 0.25s;
}
.directory-404 nav a:hover {
  border-color: var(--a);
  transform: translateY(-4px);
}
.directory-404 nav svg {
  color: var(--a);
}
.directory-404 .layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5%;
  text-align: left;
}
.directory-404 p {
  margin-left: 0;
}
@container (max-width:680px) {
  .directory-404 .layout {
    display: flex;
    gap: 34px;
    text-align: center;
  }
  .directory-404 p {
    margin-inline: auto;
  }
  .directory-404 .void {
    order: -1;
    max-width: 270px;
  }
}
.directory-404[data-still] * {
  animation: none;
  transition: none;
}
@media (prefers-reduced-motion: reduce) {
  .directory-404 * {
    animation: none !important;
    transition: none !important;
  }
}
\`;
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
  className?: string;
}
export default function Directory404({
  theme = 'dark',
  accent = '#ff985e',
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
  className = '',
}: Directory404Props) {
  return (
    <section
      className={'directory-404 ' + className}
      data-theme={theme}
      style={{ '--a': 'var(--cg-accent,' + accent + ')', '--height': height + 'px' } as CSSProperties}
    >
      <style>{styles}</style>
      <div className="layout relative isolate overflow-hidden">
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