var e=`.changelog {
  --cl-bg: var(--cg-bg, #121210);
  --cl-fg: var(--cg-fg, #ece8df);
  --cl-muted: var(--cg-muted, rgba(236, 232, 223, 0.62));
  --cl-line: var(--cg-border, rgba(236, 232, 223, 0.14));
  --cl-improved: #8fa3b8;
  --cl-fixed: #d98e6e;
  container-type: inline-size;
  background: var(--cl-bg);
  color: var(--cl-fg);
}

.changelog[data-theme='light'] {
  --cl-bg: var(--cg-bg, #f4f1ea);
  --cl-fg: var(--cg-fg, #121210);
  --cl-muted: var(--cg-muted, rgba(18, 18, 16, 0.62));
  --cl-line: var(--cg-border, rgba(18, 18, 16, 0.12));
}

.changelog__inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(64px, 9cqi, 120px) clamp(20px, 5cqi, 56px);
}

.changelog__head {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
  margin-bottom: clamp(36px, 5cqi, 64px);
}

.changelog__eyebrow {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--cl-muted);
}

.changelog__title {
  margin: 0;
  font-size: clamp(2.2rem, 5.2cqi, 3.75rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.changelog__text {
  max-width: 28em;
  margin: 0;
  color: var(--cl-muted);
  font-size: clamp(1rem, 1.5cqi, 1.125rem);
  line-height: 1.55;
}

.changelog__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
}

.changelog__pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border: 1px solid var(--cl-line);
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
  transition:
    background-color 0.2s,
    border-color 0.2s,
    color 0.2s;
}

.changelog__pill[data-kind='new']::before,
.changelog__pill[data-kind='improved']::before,
.changelog__pill[data-kind='fixed']::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--cl-accent);
}

.changelog__pill[data-kind='improved']::before {
  background: var(--cl-improved);
}

.changelog__pill[data-kind='fixed']::before {
  background: var(--cl-fixed);
}

.changelog__pill[aria-pressed='true'] {
  border-color: var(--cl-fg);
  background: var(--cl-fg);
  color: var(--cl-bg);
}

.changelog__pill:focus-visible,
.changelog__nav-item:focus-visible {
  outline: 2px solid var(--cg-focus,var(--cl-fg));
  outline-offset: 2px;
}

.changelog__layout {
  display: grid;
  gap: 40px;
}

.changelog__nav {
  display: none;
}

.changelog__nav-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0 0 0 14px;
  border-left: 1px solid var(--cl-line);
  list-style: none;
}

.changelog__nav-item {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  padding: 10px 12px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: var(--cl-muted);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.changelog__nav-item::before {
  content: '';
  position: absolute;
  top: 50%;
  left: -15px;
  width: 2px;
  height: 0;
  background: var(--cl-accent);
  transform: translateY(-50%);
  transition: height 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.changelog__nav-item:hover {
  color: var(--cl-fg);
}

.changelog__nav-item[aria-current='true'] {
  background: var(--cl-line);
  color: var(--cl-fg);
}

.changelog__nav-item[aria-current='true']::before {
  height: 60%;
}

.changelog__nav-version {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 14px;
  font-weight: 600;
}

.changelog__nav-date {
  font-size: 12px;
  opacity: 0.94;
}

.changelog__releases {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}

.changelog__release {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 32px 0;
  border-top: 1px solid var(--cl-line);
  opacity: 0;
  transform: translateY(18px);
  transition:
    opacity 0.6s,
    transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.changelog__release[data-seen] {
  opacity: 1;
  transform: none;
}

.changelog__release:first-child {
  padding-top: 0;
  border-top: 0;
}

.changelog__release-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.changelog__version {
  padding: 5px 12px;
  border: 1px solid var(--cl-line);
  border-radius: 999px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  font-weight: 600;
}

.changelog__version[data-latest] {
  border-color: var(--cl-accent);
  background: var(--cl-accent);
  color: var(--cg-ink, #121210);
}

.changelog__date {
  color: var(--cl-muted);
  font-size: 14px;
}

.changelog__release-title {
  margin: 4px 0 0;
  font-size: clamp(1.4rem, 2.8cqi, 2rem);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.changelog__summary {
  max-width: 36em;
  margin: 0;
  color: var(--cl-muted);
  font-size: 16px;
  line-height: 1.55;
}

.changelog__changes {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 6px 0 0;
  padding: 0;
  list-style: none;
}

.changelog__change {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  font-size: 16px;
  line-height: 1.5;
  animation: changelog-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(var(--k) * 50ms);
}

@keyframes changelog-in {
  from {
    opacity: 0;
    transform: translateX(-8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.changelog__badge {
  flex: none;
  width: 84px;
  margin-top: 1px;
  padding: 3px 0;
  border-radius: 6px;
  background: var(--cl-accent);
  color: var(--cg-ink, #121210);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-align: center;
  text-transform: uppercase;
}

.changelog__badge[data-type='improved'] {
  background: var(--cl-improved);
}

.changelog__badge[data-type='fixed'] {
  background: var(--cl-fixed);
}

.changelog__empty {
  margin: 0;
  color: var(--cl-muted);
  font-size: 15px;
}

@container (min-width: 860px) {
  .changelog__layout[data-nav] {
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 56px;
  }

  .changelog__nav {
    display: block;
    position: sticky;
    top: 32px;
    align-self: start;
  }
}

@media (prefers-reduced-motion: reduce) {
  .changelog__release {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .changelog__change {
    animation: none;
  }
}
`;export{e as default};