import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, BookOpen, Palette, Terminal, Bot, Boxes, Heart, LayoutTemplate, MousePointer2, PanelsTopLeft, Search, Sparkles, SquareStack, Type, Wand2, X, type LucideIcon } from 'lucide-react';
import { searchComponents } from '@/lib/componentSearch';
import { categories, isVisible, registry } from '@/registry';
import { useFavorites } from '@/lib/favorites';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** One icon per room, for the filter row at the top of the panel. */
const ROOM_ICON: Record<string, LucideIcon> = {
  Sections: PanelsTopLeft,
  Templates: LayoutTemplate,
  Backgrounds: Sparkles,
  'Text Animations': Type,
  'Cards & UI': SquareStack,
  'Scroll & Cursor': MousePointer2,
};

// These groups affect navigation only. Keep registry categories for the gallery filters.
const topics: Record<string, string[]> = {
  'Galleries & Carousels': ['orbit-prints', 'pinboard-editions', 'drift-atlas', 'passage-gallery', 'drum-strip', 'carousel', 'gallery-masonry', 'horizontal-showcase', 'before-after-slider'],
  '404 Pages': ['not-found-page', 'eclipse-404', 'ocean-404', 'grotto-404', 'directory-404', 'event-horizon-404'],
  'Heroes': ['waitlist-hero', 'prompt-hero', 'terminal-hero', 'departure-board-hero', 'glyph-hero', 'product-reveal-hero', 'orbit-hero', 'video-hero'],
  'Navigation': ['sidebar', 'morphing-dock', 'command-palette', 'dock', 'morphing-navbar', 'wordmark-footer', 'announcement-bar'],
  'Cards & Panels': ['card', 'spotlight-card', 'tilt-card', 'card-stack', 'expanding-panels', 'kinetic-knot', 'border-beam', 'tactile-keys', 'morphing-modal-cards'],
  'Forms & Accounts': ['step-form', 'upload-dropzone', 'contact-section', 'newsletter-signup', 'sign-in-panel', 'booking-widget', 'poll-card', 'quiz-deck'],
  'Dialogs & Onboarding': ['modal', 'toast-stack', 'product-tour', 'onboarding-checklist', 'cookie-banner'],
  'Features & Pricing': ['usage-pricing', 'bento-features', 'odometer-pricing', 'feature-tabs', 'comparison-table', 'integrations-grid', 'how-it-works-steps', 'faq-stack', 'services-grid'],
  'Testimonials & Trust': ['video-testimonials', 'testimonial-columns', 'logo-marquee', 'stats-band', 'case-study-showcase'],
  'AI & Agents': ['relay-board', 'patch-bay', 'crew-dispatch', 'model-dial', 'typing-deck'],
  'Charts & Maps': ['strip-recorder', 'piston-bars', 'tick-dial', 'day-keys', 'globe-reach', 'signal-map', 'lens-bars', 'chart-reveal', 'status-board'],
  'Tools & Media': ['color-picker', 'product-configurator', 'podcast-player', 'kanban-board', 'code-diff', 'code-tabs', 'terminal', 'flip-dot-weather'],
  'Company & News': ['careers-board', 'event-schedule', 'scroll-timeline', 'team-grid', 'blog-grid', 'changelog'],
  'Local Business': ['restaurant-menu', 'locations-hours'],
  'Calls to Action': ['contour-cta', 'keycap-cta'],
};

const topicBySlug = new Map(Object.entries(topics).flatMap(([title, slugs]) =>
  slugs.map((slug) => [slug, title] as const),
));
const bySlug = new Map(registry.map((item) => [item.slug, item]));
// A newly published component always appears, even before a topic is assigned.
const sidebarGroups = [...Object.keys(topics), ...categories].map((title) => ({
  title,
  items: registry.filter((item) => (topicBySlug.get(item.slug) ?? item.category) === title)
    .sort((a, b) => a.name.localeCompare(b.name, 'en'))
    .map((item) => item.slug),
}));

/**
 * The library's side panel: a count, a row of room filters, search (press "/"),
 * a few quick links and every component grouped by topic, favourites on top.
 */
export function ComponentSidebar({ current, onNavigate, autoFocus = false }: { current?: string; onNavigate?: () => void; autoFocus?: boolean }) {
  const [q, setQ] = useState('');
  const [room, setRoom] = useState('All');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const favs = useFavorites().favs.filter(isVisible);
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (autoFocus) input.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !t.isContentEditable && !t.closest('dialog')) {
        // The page and the open mobile sheet can both hold a panel: focus the one that shows.
        if (!input.current?.offsetParent) return;
        e.preventDefault();
        input.current.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [autoFocus]);

  // Keep the open component in view inside the panel, without moving the page.
  useIsoLayoutEffect(() => {
    const box = list.current;
    const el = box?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!box || !el) return;
    const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    if (top < box.scrollTop + 40 || top + el.offsetHeight > box.scrollTop + box.clientHeight - 40) {
      box.scrollTop = top - box.clientHeight / 2 + el.offsetHeight / 2;
    }
  }, [current, pathname, room, q]);

  const match = useMemo(() => {
    const slugs = new Set(searchComponents(registry, q)
      .filter((item) => room === 'All' || item.category === room)
      .map((item) => item.slug));
    const term = q.trim().toLowerCase();
    return (slug: string) => slugs.has(slug) || (!!term &&
      (room === 'All' || bySlug.get(slug)?.category === room) &&
      (topicBySlug.get(slug) ?? bySlug.get(slug)?.category ?? '').toLowerCase().includes(term));
  }, [q, room]);

  const groups = [
    ...(favs.length ? [{ title: 'Favourites', items: favs }] : []),
    ...sidebarGroups,
  ]
    .map((g) => ({ ...g, items: g.items.filter(match) }))
    .filter((g) => g.items.length);

  const filtered = !!q.trim() || room !== 'All';
  const allOn = pathname === '/components' && !new URLSearchParams(search).get('category');

  return (
    <nav aria-label="All components" className="lib-panel">
      <div className="lib-panel-head">
        <div className="flex items-center gap-2.5">
          <span className="lib-panel-mark" aria-hidden="true">
            <Boxes size={15} />
          </span>
          <span className="font-medium tracking-[-0.02em]">Components</span>
        </div>
        <span className="lib-count">{registry.length}</span>
      </div>

      <div className="lib-rooms" role="group" aria-label="Filter by room">
        <button type="button" aria-pressed={room === 'All'} onClick={() => { setExpanded({}); setRoom('All'); }} title="Every room" className="lib-room">
          <span className="text-[11px] font-semibold tracking-[0.02em]">All</span>
        </button>
        {categories.map((c) => {
          const Icon = ROOM_ICON[c] ?? Wand2;
          return (
            <button key={c} type="button" aria-pressed={room === c} onClick={() => { setExpanded({}); setRoom(room === c ? 'All' : c); }} title={c} aria-label={c} className="lib-room">
              <Icon size={15} />
            </button>
          );
        })}
      </div>

      <label className="lib-find">
        <Search size={14} className="muted pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          ref={input}
          value={q}
          onChange={(e) => { setQ(e.target.value); setExpanded({}); }}
          onKeyDown={(e) => e.key === 'Escape' && (setQ(''), e.currentTarget.blur())}
          placeholder={room === 'All' ? 'Filter…' : `Filter ${room.toLowerCase()}…`}
          aria-label="Filter components"
        />
        {q ? (
          <button type="button" onClick={() => setQ('')} aria-label="Clear filter" className="muted absolute right-2.5 top-1/2 -translate-y-1/2 hover:text-[color:var(--h-ink)]">
            <X size={14} />
          </button>
        ) : (
          <kbd className="kbd-h pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 lg:inline-grid" aria-hidden="true">
            /
          </kbd>
        )}
      </label>

      <div ref={list} className="lib-list side-scroll">
        {!q && room === 'All' && (
          <div className="lib-group">
            <div className="lib-group-title">Start here</div>
            <ul>
              {[
                { title: 'Introduction', to: '/components/introduction', icon: BookOpen },
                { title: 'Installation', to: '/components/installation', icon: Terminal },
                { title: 'Theming', to: '/components/theming', icon: Palette },
              ].map(({ title, to, icon: Icon }) => (
                <li key={to}>
                  <Link to={to} onClick={onNavigate} aria-current={pathname === to ? 'page' : undefined}
                    className={`lib-link ${pathname === to ? 'is-on' : ''}`}>
                    <Icon size={14} className="lib-link-icon" />
                    <span>{title}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/components" onClick={onNavigate} aria-current={allOn ? 'page' : undefined} className={`lib-link ${allOn ? 'is-on' : ''}`}>
                  <Boxes size={14} className="lib-link-icon" />
                  <span className="truncate">All components</span>
                </Link>
              </li>
              <li>
                <Link to="/ai" onClick={onNavigate} className="lib-link">
                  <Bot size={14} className="lib-link-icon" />
                  <span className="truncate">Use with AI</span>
                </Link>
              </li>
              <li>
                <Link to="/playground" onClick={onNavigate} className="lib-link">
                  <Wand2 size={14} className="lib-link-icon" />
                  <span className="truncate">Playground</span>
                </Link>
              </li>
            </ul>
          </div>
        )}

        {groups.map((g) => {
          const active = !!current && g.items.includes(current);
          const key = g.title + (filtered ? ':filtered' : '') + (active ? ':' + current : '');
          const open = expanded[key] ?? (filtered || active || g.title === 'Favourites');
          return (
          <div key={g.title} className="lib-topic">
            <button type="button" className="lib-topic-toggle" aria-expanded={open}
              onClick={() => setExpanded((prev) => ({ ...prev, [key]: !open }))}>
              <ChevronRight size={14} aria-hidden="true" />
              <span className="flex items-center gap-1.5">
                {g.title === 'Favourites' && <Heart size={11} className="fill-current" />}
                {g.title}
              </span>
              <span className="lib-group-count">{g.items.length}</span>
            </button>
            <ul hidden={!open}>
              {g.items.map((slug) => {
                const r = bySlug.get(slug)!;
                const on = slug === current;
                return (
                  <li key={`${g.title}-${slug}`}>
                    <Link to={`/components/${slug}`} onClick={onNavigate} aria-current={on ? 'page' : undefined} className={`lib-link ${on ? 'is-on' : ''}`}>
                      <span className="truncate">{r.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          );
        })}
        {!groups.length && <p className="muted px-2 text-[13px]">Nothing matches “{q}”.</p>}
      </div>
    </nav>
  );
}
