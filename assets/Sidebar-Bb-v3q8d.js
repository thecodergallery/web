var e=`import { useState, useRef, useEffect, useId, type ReactNode, type CSSProperties } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='sidebar'] {
  --m-a: var(--cg-accent, var(--m-accent-prop, #ff5a1f));
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='sidebar'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
/* Hatch: swings down on a hinge along its top edge. */
[data-mech] [data-m~='hatch'] {
  transform-origin: top;
  animation: m-hatch 0.46s var(--m-snap);
}
@keyframes m-hatch {
  from {
    transform: perspective(900px) rotateX(-72deg);
  }
}
/* Grip: ridges for the thumb. */
[data-mech] [data-m~='grip'] {
  background-image: repeating-linear-gradient(90deg, transparent 0 3px, rgb(0 0 0 / 0.28) 3px 5px);
  background-position: center;
}
/* Cap: a small printed keycap. */
[data-mech] [data-m~='cap'] {
  border: 1px solid var(--m-rim);
  border-radius: 6px;
  background: var(--m-face);
  color: var(--m-ink);
  box-shadow: 0 2px 0 var(--m-edge);
}
[data-mech='sidebar'] [data-m~='row'] {
  border-radius: 10px;
  transition: translate 0.18s var(--m-snap), box-shadow 0.18s var(--m-snap), background-color 0.18s;
}
[data-mech='sidebar'] [data-m~='row']:active {
  translate: 0 2px;
}
[data-mech='sidebar'] [data-m~='row'][aria-current='page'],
[data-mech='sidebar'] [data-m~='row'][aria-current='true'] {
  box-shadow: inset 3px 0 0 var(--m-a), inset 0 2px 5px rgb(0 0 0 / 0.3);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export interface SidebarItem {
  label: string;
  icon?: ReactNode;
  count?: number;
  pages?: string[];
}
export interface SidebarProps {
  theme?: 'dark' | 'light';
  mode?: 'auto' | 'open' | 'rail' | 'phone';
  /** On small screens: start with the drawer open. */
  defaultOpen?: boolean;
  workspaceName?: string;
  radius?: number;
  inboxCount?: number;
  taskCount?: number;
  showCounts?: boolean;
  showSearch?: boolean;
  showSections?: boolean;
  showAccount?: boolean;
  resizable?: boolean;
  onWidthChange?: (width: number) => void;
  onModeChange?: (mode: 'open' | 'rail') => void;
  width?: number;
  accent?: string;
  items?: SidebarItem[];
  workspaces?: string[];
  account?: string;
  defaultPage?: string;
  onNavigate?: (page: string, workspace: string) => void;
  onWorkspaceChange?: (workspace: string) => void;
  /** Anchor for links such as #pricing. */
  id?: string;
  className?: string;
}
const glyphs = {
  home: 'M3 10 12 3l9 7v10H3z M9 20v-7h6v7',
  inbox: 'M3 13l3-9h12l3 9v7H3z M3 13h5l1 3h6l1-3h5',
  tasks: 'M21 12a9 9 0 1 1-4-7 M8 11l4 4 9-10',
  folder: 'M3 6a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v10H3z',
  files: 'M6 3h8l5 5v13H6z M14 3v6h5 M9 13h6m-6 4h4',
  team: 'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M3 20v-1a7 6 0 0 1 14 0v1 M18 5q5 4 0 7m1 3q3 2 2 5',
  chart: 'M4 20V10m8 10V3m8 17v-7',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
  panel: 'M3 4h18v16H3z M9 4v16',
  chevron: 'M9 6l6 6-6 6',
  arrows: 'M8 9l4-4 4 4m-8 6 4 4 4-4',
  logo: 'M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5',
  settings: 'M3 7h4m4 0h10M3 17h10m4 0h4M7 4h4v6H7zM13 14h4v6h-4z',
  close: 'M6 6l12 12M6 18 18 6',
};
function icon(name: keyof typeof glyphs) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      style={{ flexShrink: 0 }}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      <path d={glyphs[name]} />
    </svg>
  );
}
const sample: SidebarItem[] = [
  { label: 'Home', icon: icon('home') },
  { label: 'Inbox', icon: icon('inbox'), count: 8 },
  { label: 'My tasks', icon: icon('tasks'), count: 3 },
  { label: 'Projects', icon: icon('folder'), pages: ['Website refresh', 'Design system', 'Launch plan'] },
  { label: 'Documents', icon: icon('files'), pages: ['All documents', 'Shared with me'] },
  { label: 'Team', icon: icon('team') },
  { label: 'Reports', icon: icon('chart') },
];
export default function Sidebar({
  theme = 'dark',
  mode = 'auto',
  defaultOpen = false,
  workspaceName = 'Forma Studio',
  radius = 16,
  inboxCount = 8,
  taskCount = 3,
  showCounts = true,
  showSearch = true,
  showSections = true,
  showAccount = true,
  resizable = true,
  onWidthChange = undefined,
  onModeChange = undefined,
  width = 272,
  accent = '#FF5A1F',
  items = sample,
  workspaces = [workspaceName.trim() || 'Workspace', 'North Labs', 'Personal'],
  account = 'Alex Morgan',
  defaultPage = 'Inbox',
  onNavigate = undefined,
  onWorkspaceChange = undefined,
  id: anchor,
  className = '',
}: SidebarProps) {
  const root = useRef<HTMLDivElement>(null),
    search = useRef<HTMLInputElement>(null),
    toggle = useRef<HTMLButtonElement>(null),
    menuButton = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ start: number; size: number; last: number; time: number; speed: number } | null>(null);
  const [narrow, setNarrow] = useState(false),
    [rail, fold] = useState(mode === 'rail'),
    [opened, show] = useState(defaultOpen || mode === 'phone'),
    [size, resize] = useState(width),
    [held, hold] = useState(false),
    [offset, shift] = useState(0);
  const [page, select] = useState(defaultPage),
    [workspace, switchTo] = useState(workspaces[0] ?? 'Workspace'),
    [groups, expand] = useState<string[]>(['Projects']),
    [menu, popup] = useState(''),
    [query, filter] = useState(''),
    [hover, peek] = useState(''),
    [searching, find] = useState(false);
  useEffect(() => {
    if (!showSearch) {
      filter('');
      find(false);
    }
  }, [showSearch]);
  useEffect(() => switchTo(workspaces[0] ?? 'Workspace'), [workspaces[0]]);
  const id = useId(),
    phone = mode === 'phone' || (mode === 'auto' && narrow),
    mini = rail && !phone,
    light = theme === 'light';
  const line = \`var(--cg-border, \${light ? '#e5e5e5' : '#262626'})\`,
    muted = \`var(--cg-muted, \${light ? '#525252' : '#a3a3a3'})\`,
    fg = \`var(--cg-fg, \${light ? '#0a0a0a' : '#f5f5f5'})\`,
    bg = \`var(--cg-bg, \${light ? '#fff' : '#0a0a0a'})\`,
    fill = \`color-mix(in oklab, \${bg}, \${fg} 8%)\`,
    tint = \`var(--cg-accent, \${accent})\`,
    onTint = \`var(--cg-on-accent, oklch(from \${tint} clamp(0, (0.64 - l) * 1000, 1) 0 0))\`;
  const clamp = (v: number) => Math.max(222, Math.min(372, v));
  const actual = held && !phone ? size : mini ? 60 : clamp(size);
  useEffect(() => {
    const small = window.matchMedia('(max-width: 767px)');
    const read = () => setNarrow(small.matches);
    read();
    small.addEventListener('change', read);
    return () => small.removeEventListener('change', read);
  }, []);
  // On a small screen the open drawer lies over the page, so a tap beside it closes it.
  const over = mode === 'auto' && narrow && opened;
  useEffect(() => {
    if (!over) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) show(false);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [over]);
  useEffect(() => {
    fold(mode === 'rail');
    show(defaultOpen || mode === 'phone');
    popup('');
    peek('');
  }, [mode, defaultOpen]);
  useEffect(() => resize(width), [width]);
  useEffect(() => {
    if (searching && !mini) search.current?.focus();
  }, [searching, mini]);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) {
        popup('');
        peek('');
      }
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);
  // Ctrl K works from anywhere on the page, unless something else already used it.
  useEffect(() => {
    if (!showSearch) return;
    const quick = (e: globalThis.KeyboardEvent) => {
      if (e.defaultPrevented || !(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'k') return;
      e.preventDefault();
      show(true);
      fold(false);
      find(true);
      popup('');
      requestAnimationFrame(() => search.current?.focus());
    };
    window.addEventListener('keydown', quick);
    return () => window.removeEventListener('keydown', quick);
  }, [showSearch]);
  function dismiss() {
    popup('');
    peek('');
    filter('');
    find(false);
  }
  function navigate(label: string) {
    select(label);
    dismiss();
    onNavigate?.(label, workspace);
    if (phone) {
      show(false);
      requestAnimationFrame(() => menuButton.current?.focus());
    }
  }
  function collapse() {
    dismiss();
    if (phone) {
      show(false);
      requestAnimationFrame(() => menuButton.current?.focus());
    } else {
      fold(!rail);
      requestAnimationFrame(() => toggle.current?.focus());
      onModeChange?.(rail ? 'open' : 'rail');
    }
  }
  const small = mini || (held && !phone && size < 165);
  const chip: CSSProperties = {
    display: 'grid',
    placeItems: 'center',
    width: 26,
    height: 26,
    flexShrink: 0,
    borderRadius: 8,
    background: tint,
    color: onTint,
  };
  const row = (item: SidebarItem) => {
    const children = item.pages ?? [],
      group = children.length > 0,
      open = groups.includes(item.label),
      isActive = page === item.label || (small && children.includes(page));
    const match = query.toLowerCase(),
      filtered = item.label.toLowerCase().includes(match)
        ? children
        : children.filter((p) => p.toLowerCase().includes(match));
    if (match && !item.label.toLowerCase().includes(match) && !filtered.length) return null;
    const hint = small && hover === item.label;
    const pick = () => {
      if (!group) {
        navigate(item.label);
        return;
      }
      if (small) {
        peek(item.label);
        return;
      }
      expand(open ? groups.filter((g) => g !== item.label) : groups.concat(item.label));
    };
    return (
      <div
        key={item.label}
        style={{ position: 'relative' }}
        onMouseEnter={() => {
          if (small && !menu) peek(item.label);
        }}
        onMouseLeave={() => peek('')}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) peek('');
        }}
      >
        <button data-m="row"
          type="button"
          className="relative box-border flex gap-[11px] items-center w-full h-[38px] border-0 px-3 py-0 rounded-[10px] bg-transparent text-inherit cursor-pointer whitespace-nowrap text-left motion-safe:transition-colors hover:bg-[var(--cgs-fill)] aria-[current=page]:bg-[var(--cgs-fill)] focus-visible:outline-2"
          aria-label={item.label}
          aria-current={isActive ? 'page' : undefined}
          aria-expanded={group ? (small ? hint : open || !!query) : undefined}
          onFocus={() => {
            if (small) peek(item.label);
          }}
          onClick={pick}
        >
          {item.icon ?? icon('files')}
          {!small && <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.label}</span>}
          {showCounts && !!item.count && (
            <span
              style={{
                fontSize: small ? 10 : 12,
                lineHeight: small ? '15px' : '19px',
                minWidth: small ? 15 : 20,
                padding: '0 3px',
                textAlign: 'center',
                borderRadius: 7,
                background: small ? tint : line,
                color: small ? onTint : fg,
                position: small ? 'absolute' : 'static',
                right: 0,
                top: 0,
              }}
            >
              {item.count}
            </span>
          )}
          {!small && group && (
            <span style={{ display: 'flex', transform: open || query ? 'rotate(90deg)' : 'none' }}>
              {icon('chevron')}
            </span>
          )}
        </button>
        {hint && (
          <div
            style={{
              position: 'absolute',
              left: 37,
              top: 0,
              zIndex: 5,
              padding: '0 6px',
              width: 'max-content',
              minWidth: 92,
              maxWidth: 190,
              borderRadius: '0 10px 10px 0',
              background: fill,
            }}
          >
            <div style={{ padding: '10px 8px' }}>{item.label}</div>
            {children.map((p) => (
              <button data-m="row"
                type="button"
                className="relative box-border flex gap-[11px] items-center w-full h-[38px] border-0 px-3 py-0 rounded-[10px] bg-transparent text-inherit cursor-pointer whitespace-nowrap text-left motion-safe:transition-colors hover:bg-[var(--cgs-fill)] aria-[current=page]:bg-[var(--cgs-fill)] focus-visible:outline-2"
                key={p}
                onClick={() => navigate(p)}
              >
                {p}
              </button>
            ))}
          </div>
        )}
        {!small && group && (open || query) && (
          <div style={{ marginLeft: 21, borderLeft: '1px solid ' + line, paddingLeft: 9 }}>
            {filtered.map((p) => (
              <button data-m="row"
                type="button"
                key={p}
                className="relative box-border flex gap-[11px] items-center w-full h-[38px] border-0 px-3 py-0 rounded-[10px] bg-transparent text-inherit cursor-pointer whitespace-nowrap text-left motion-safe:transition-colors hover:bg-[var(--cgs-fill)] aria-[current=page]:bg-[var(--cgs-fill)] focus-visible:outline-2"
                style={{ height: 32, fontSize: 13 }}
                aria-current={page === p ? 'page' : undefined}
                onClick={() => navigate(p)}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };
  const rows = items.map((item) =>
    row(
      items === sample && item.label === 'Inbox'
        ? { ...item, count: inboxCount }
        : items === sample && item.label === 'My tasks'
          ? { ...item, count: taskCount }
          : item,
    ),
  );
  function section(text: string) {
    return (
      <div style={{ height: 34, display: 'flex', alignItems: 'center', padding: '0 12px', color: muted, fontSize: 13 }}>
        {small ? <span style={{ width: 18, borderTop: '1px solid ' + line }} /> : text}
      </div>
    );
  }
  const button: CSSProperties = { width: 30, padding: 6, height: 30, flexShrink: 0 };
  const handle = (
    <button data-m="row"
      type="button"
      className="relative box-border flex gap-[11px] items-center w-full h-[38px] border-0 px-3 py-0 rounded-[10px] bg-transparent text-inherit cursor-pointer whitespace-nowrap text-left motion-safe:transition-colors hover:bg-[var(--cgs-fill)] aria-[current=page]:bg-[var(--cgs-fill)] focus-visible:outline-2"
      ref={toggle}
      style={button}
      aria-label={phone ? 'Close sidebar' : mini ? 'Expand sidebar' : 'Collapse sidebar'}
      onClick={collapse}
    >
      {icon(phone ? 'close' : 'panel')}
    </button>
  );
  const openDrawer = () => {
    show(true);
    requestAnimationFrame(() => toggle.current?.focus());
  };
  return (
    <div id={anchor} data-mech="sidebar" data-theme={theme}
      ref={root}
      className={'w-full min-w-0 flex items-start text-sm font-medium text-left ' + className}
      style={{ ['--m-accent-prop' as string]: accent,  '--cgs-fill': fill, color: fg, ...(over ? { position: 'relative', minHeight: 44 } : {}) } as CSSProperties}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          if (menu || searching || hover) {
            dismiss();
            toggle.current?.focus();
          } else if (phone) collapse();
        }
      }}
      onPointerDown={(e) => {
        if (!(e.target as Element).closest('[data-popup]')) popup('');
      }}
    >
      {phone && !opened ? (
        <button data-m="row"
          ref={menuButton}
          type="button"
          className="relative box-border flex gap-[11px] items-center w-full h-[38px] border-0 px-3 py-0 rounded-[10px] bg-transparent text-inherit cursor-pointer whitespace-nowrap text-left motion-safe:transition-colors hover:bg-[var(--cgs-fill)] aria-[current=page]:bg-[var(--cgs-fill)] focus-visible:outline-2"
          aria-label="Open sidebar"
          style={{ background: bg, width: 'fit-content', border: '1px solid ' + line }}
          onClick={openDrawer}
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={(e) => {
            if (
              e.currentTarget.hasPointerCapture(e.pointerId) &&
              e.clientX - e.currentTarget.getBoundingClientRect().left > 145
            )
              openDrawer();
          }}
        >
          {icon('panel')}Menu
        </button>
      ) : (
        <nav
          data-m="pane"
          id={id}
          aria-label="Workspace"
          className="relative box-border max-w-full min-h-[578px] flex flex-col py-[9px] px-2 border border-solid rounded-[10px] motion-safe:transition-[width,transform] motion-safe:duration-[360ms] motion-safe:ease-[cubic-bezier(0.3,1.5,0.5,1)]"
          style={{
            width: actual,
            borderRadius: radius,
            background: bg,
            borderColor: line,
            transform: 'translateX(' + offset + 'px)',
            transition: held ? 'none' : undefined,
            ...(over ? { position: 'absolute', zIndex: 50, top: 0, left: 0, maxWidth: 'calc(100vw - 32px)' } : {}),
          }}
          onTouchStart={(e) => {
            if (phone && e.touches[0]) drag.current = { start: e.touches[0].clientX, size, last: 0, time: 0, speed: 0 };
          }}
          onTouchMove={(e) => {
            if (phone && drag.current && e.touches[0]) shift(Math.min(0, e.touches[0].clientX - drag.current.start));
          }}
          onTouchCancel={() => shift(0)}
          onTouchEnd={() => {
            if (offset < -65) collapse();
            shift(0);
            drag.current = null;
          }}
        >
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 4 }} data-popup="">
            <button data-m="row"
              type="button"
              className="relative box-border flex gap-[11px] items-center w-full h-[38px] border-0 px-3 py-0 rounded-[10px] bg-transparent text-inherit cursor-pointer whitespace-nowrap text-left motion-safe:transition-colors hover:bg-[var(--cgs-fill)] aria-[current=page]:bg-[var(--cgs-fill)] focus-visible:outline-2"
              style={{ paddingLeft: 8, flex: 1, minWidth: 0 }}
              aria-label="Switch workspace"
              aria-expanded={menu === 'workspace'}
              onClick={() => popup(menu === 'workspace' ? '' : 'workspace')}
            >
              <span style={chip}>{icon('logo')}</span>
              {!small && (
                <>
                  <strong style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{workspace}</strong>
                  {icon('arrows')}
                </>
              )}
            </button>
            {!small && handle}
            {menu === 'workspace' && (
              <div data-m="hatch"
                className="absolute left-0 z-[9] border border-solid rounded-[10px] box-border w-[200px] p-[5px]"
                style={{ background: bg, borderColor: line, top: 43 }}
              >
                {workspaces.map((w) => (
                  <button data-m="row"
                    type="button"
                    className="relative box-border flex gap-[11px] items-center w-full h-[38px] border-0 px-3 py-0 rounded-[10px] bg-transparent text-inherit cursor-pointer whitespace-nowrap text-left motion-safe:transition-colors hover:bg-[var(--cgs-fill)] aria-[current=page]:bg-[var(--cgs-fill)] focus-visible:outline-2"
                    key={w}
                    onClick={() => {
                      switchTo(w);
                      onWorkspaceChange?.(w);
                      dismiss();
                      root.current?.querySelector<HTMLElement>('[aria-label="Switch workspace"]')?.focus();
                    }}
                  >
                    {w}
                    {w === workspace ? ' ✓' : ''}
                  </button>
                ))}
              </div>
            )}
          </div>
          {small ? (
            <div style={{ display: 'grid', placeItems: 'center', height: 40 }}>{handle}</div>
          ) : (
            showSearch && (
              <div
                style={{ height: 40, display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', color: muted }}
              >
                {icon('search')}
                <input
                  type="search"
                  aria-label="Search navigation"
                  placeholder="Search"
                  ref={search}
                  value={query}
                  onFocus={() => find(true)}
                  onChange={(e) => filter(e.target.value)}
                  style={{
                    background: 'transparent',
                    border: 0,
                    color: fg,
                    font: 'inherit',
                    minWidth: 0,
                    width: '100%',
                    padding: 0,
                  }}
                />
                {!query && <kbd data-m="cap" style={{ whiteSpace: 'nowrap', fontSize: 13 }}>Ctrl K</kbd>}
              </div>
            )
          )}
          {showSections && section('Overview')}
          {rows.slice(0, 3)}
          {showSections && !query && section('Workspace')}
          {rows.slice(3)}
          {query && !rows.some(Boolean) && <div style={{ padding: 12, color: muted }}>No pages found</div>}
          <div style={{ marginTop: 'auto', paddingTop: 18 }}>{row({ label: 'Settings', icon: icon('settings') })}</div>
          {showAccount && (
            <div
              style={{ position: 'relative', borderTop: '1px solid ' + line, paddingTop: 7, marginTop: 5 }}
              data-popup=""
            >
              <button data-m="row"
                type="button"
                className="relative box-border flex gap-[11px] items-center w-full h-[38px] border-0 px-3 py-0 rounded-[10px] bg-transparent text-inherit cursor-pointer whitespace-nowrap text-left motion-safe:transition-colors hover:bg-[var(--cgs-fill)] aria-[current=page]:bg-[var(--cgs-fill)] focus-visible:outline-2"
                style={{ paddingLeft: 8, overflow: 'hidden' }}
                aria-label="Account"
                aria-expanded={menu === 'account'}
                onClick={() => popup(menu === 'account' ? '' : 'account')}
              >
                <span
                  style={{
                    ...chip,
                    borderRadius: '50%',
                    fontSize: 13,
                    background: light ? '#f2f2f2' : '#1c1c1c',
                    color: light ? '#525252' : '#a3a3a3',
                  }}
                >
                  {account
                    .split(' ')
                    .filter((t) => /^[\\p{L}\\p{N}]/u.test(t))
                    .map((t) => t[0])
                    .join('')
                    .slice(0, 2)}
                </span>
                {!small && (
                  <>
                    <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis' }}>{account}</span>
                    {icon('arrows')}
                  </>
                )}
              </button>
              {menu === 'account' && (
                <div data-m="hatch"
                  className="absolute left-0 z-[9] border border-solid rounded-[10px] box-border w-[200px] p-[5px]"
                  style={{ background: bg, borderColor: line, bottom: 42 }}
                >
                  {['Profile', 'Preferences'].map((p) => (
                    <button data-m="row"
                      type="button"
                      key={p}
                      className="relative box-border flex gap-[11px] items-center w-full h-[38px] border-0 px-3 py-0 rounded-[10px] bg-transparent text-inherit cursor-pointer whitespace-nowrap text-left motion-safe:transition-colors hover:bg-[var(--cgs-fill)] aria-[current=page]:bg-[var(--cgs-fill)] focus-visible:outline-2"
                      onClick={() => {
                        navigate(p);
                        if (!phone) root.current?.querySelector<HTMLElement>('[aria-label="Account"]')?.focus();
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
          {resizable && !phone && (
            <div data-m="grip"
              role="separator"
              aria-label="Resize sidebar"
              aria-orientation="vertical"
              tabIndex={0}
              aria-valuemin={60}
              aria-valuemax={372}
              aria-valuenow={actual}
              className="absolute top-[14px] bottom-[14px] -right-[5px] w-[10px] cursor-ew-resize touch-none rounded-[6px] hover:bg-[var(--cgs-fill)]"
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                  e.preventDefault();
                  const v = actual + (e.key === 'ArrowRight' ? 12 : -12);
                  fold(v < 222 && e.key === 'ArrowLeft');
                  resize(clamp(v));
                  onWidthChange?.(clamp(v));
                  onModeChange?.(v < 222 && e.key === 'ArrowLeft' ? 'rail' : 'open');
                }
              }}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = { start: e.clientX, size: actual, last: e.clientX, time: e.timeStamp, speed: 0 };
                hold(true);
                resize(actual);
                dismiss();
              }}
              onPointerMove={(e) => {
                const d = drag.current;
                if (!d || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
                d.speed = (e.clientX - d.last) / Math.max(1, e.timeStamp - d.time);
                d.last = e.clientX;
                d.time = e.timeStamp;
                const v = Math.max(60, Math.min(372, d.size + e.clientX - d.start));
                resize(v);
                fold(v < 165);
              }}
              onLostPointerCapture={(e) => {
                const d = drag.current;
                if (!d) return;
                hold(false);
                const v = d.size + d.last - d.start;
                fold(v + (e.timeStamp - d.time < 100 ? d.speed * 65 : 0) < 165);
                resize(v < 222 ? width : clamp(v));
                onWidthChange?.(v < 222 ? width : clamp(v));
                onModeChange?.(v + (e.timeStamp - d.time < 100 ? d.speed * 65 : 0) < 165 ? 'rail' : 'open');
                drag.current = null;
              }}
            />
          )}
        </nav>
      )}
    <style>{mech}</style></div>
  );
}
`;export{e as default};