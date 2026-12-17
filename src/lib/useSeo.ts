import { useEffect } from 'react';

export const SITE = 'https://codergallery.com';

export type Head = { title: string; description: string; path: string; noindex?: boolean };

/** During pre-rendering the page's head values are collected here (see src/entry-server.tsx). */
export const ssrHead: { current: Head | null } = { current: null };

function collectHead(head: Head) {
  ssrHead.current = head;
}

/** Sets title, description and canonical for client-side navigation.
 *  The pre-render step writes the same values into each page's static HTML. */
export function useSeo(title: string, description: string, path: string, noindex = false) {
  if (typeof document === 'undefined') collectHead({ title, description, path, noindex });
  useEffect(() => {
    document.title = title;
    const set = (selector: string, attr: string, value: string, create: () => HTMLElement) => {
      let el = document.head.querySelector(selector) as HTMLElement | null;
      if (!el) {
        el = create();
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };
    set('meta[name="description"]', 'content', description, () => Object.assign(document.createElement('meta'), { name: 'description' }));
    if (noindex) {
      set('meta[name="robots"]', 'content', 'noindex', () => Object.assign(document.createElement('meta'), { name: 'robots' }));
      document.head.querySelector('link[rel="canonical"]')?.remove();
      return;
    }
    document.head.querySelector('meta[name="robots"]')?.remove();
    set('link[rel="canonical"]', 'href', SITE + path, () => Object.assign(document.createElement('link'), { rel: 'canonical' }));
  }, [title, description, path, noindex]);
}
