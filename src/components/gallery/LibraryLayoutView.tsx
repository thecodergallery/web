import { useEffect, useState } from 'react';
import { Outlet, useParams } from 'react-router-dom';
import { X } from 'lucide-react';
import { ComponentSidebar } from './ComponentSidebar';

import type { LibraryContext } from './useLibrary';

/**
 * Shell for /components and /components/:slug: a floating side panel on the left
 * that stays mounted while you move between components, and the page on the right.
 */
export function LibraryLayout() {
  const { slug } = useParams();
  const [browse, setBrowse] = useState(false);

  const [previousSlug, setPreviousSlug] = useState(slug);
  if (previousSlug !== slug) {
    setPreviousSlug(slug);
    setBrowse(false);
  }

  useEffect(() => {
    if (!browse) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setBrowse(false);
    window.addEventListener('keydown', esc);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', esc);
      document.documentElement.style.overflow = '';
    };
  }, [browse]);

  return (
    <div className="lib-shell">
      <aside className="lib-side" aria-label="Component list">
        <ComponentSidebar current={slug} />
      </aside>

      {browse && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="All components">
          <button type="button" className="lib-scrim absolute inset-0" aria-label="Close" onClick={() => setBrowse(false)} />
          <div className="lib-sheet">
            <button type="button" onClick={() => setBrowse(false)} className="exh-btn absolute right-3 top-3 z-10 !h-8 !w-8" aria-label="Close">
              <X size={15} />
            </button>
            <ComponentSidebar current={slug} onNavigate={() => setBrowse(false)} />
          </div>
        </div>
      )}

      <div className="lib-main">
        <Outlet context={{ openBrowse: () => setBrowse(true) } satisfies LibraryContext} />
      </div>
    </div>
  );
}
