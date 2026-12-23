import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { TemplatePreviewLink } from '@/components/gallery/TemplatePreviewLink';
import { getItem, isVisible } from '@/registry';
import { itemsIn } from '@/lib/categoryPages';
import { useInView, useScrollProgress } from '@/lib/motion';

const thumbs = import.meta.glob<string>('/src/assets/templates/*.webp', { eager: true, import: 'default' });
const picks = [
  ['agency-template', 'For studios that want their work to do the talking.'],
  ['saas-template', 'For products that need to explain themselves fast.'],
  ['portfolio-template', 'For people who want to be remembered by name.'],
  ['law-firm-template', 'For firms that sell trust before anything else.'],
].filter(([slug]) => isVisible(slug));

export function Templates() {
  const head = useInView<HTMLDivElement>(0.4);
  const stack = useScrollProgress<HTMLDivElement>();
  if (!picks.length) return null;
  return (
    <section className="gallery-width hm-section" aria-labelledby="templates-title">
      <div ref={head} className="hm-head hm-reveal">
        <h2 id="templates-title" className="hm-title">Or start with the whole site. <span className="hm-quiet">{itemsIn('Templates').length} templates, ready to edit.</span></h2>
        <Link to="/components/templates" className="alt-action">All templates <ArrowRight size={16} className="hm-arrow" /></Link>
      </div>
      <div ref={stack} className="hm-stack" style={{ ['--n' as string]: picks.length }}>
        {picks.map(([slug, line], i) => {
          const item = getItem(slug)!;
          return (
            <article key={slug} className="hm-sheet" style={{ ['--i' as string]: i }}>
              <div className="hm-sheet-card">
                <div className="hm-sheet-copy">
                  <h3>{item.name}</h3>
                  <p>{line}</p>
                  <div>
                    <TemplatePreviewLink item={item} className="main-action" />
                    <Link to={`/components/${slug}`} className="alt-action">Get the code <ArrowUpRight size={16} /></Link>
                  </div>
                </div>
                <Link to={`/components/${slug}`} className="hm-sheet-shot" tabIndex={-1} aria-hidden="true">
                  <img src={thumbs[`/src/assets/templates/${slug}.webp`]} alt="" width="1368" height="900" loading="lazy" decoding="async" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
