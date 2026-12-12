import { useEffect } from 'react';

const SITE = 'https://codergallery.com';

/** Sets title, description and canonical for client-side navigation.
 *  The pre-render step writes the same values into each page's static HTML. */
export function useSeo(title: string, description: string, path: string) {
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
    set('link[rel="canonical"]', 'href', SITE + path, () => Object.assign(document.createElement('link'), { rel: 'canonical' }));
  }, [title, description, path]);
}
