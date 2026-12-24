import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { INSTAGRAM } from '@/components/site/SiteNav';
import { courseIndex, lessonCount } from '@/lib/learn';
import { useInView } from '@/lib/motion';

const questions = [
  ['Can I use these components in client projects?', 'Yes. All components, sections and templates are free for personal and commercial projects. You can edit the source to fit your project.'],
  ['How do I add a component to my app?', 'Open a component, adjust the preview and choose your language and styling. Run the shadcn command or copy the source files into your project. The usage example shows how to import and render it.'],
  ['What are Mechanical, Glass and Soft?', 'Three looks for the same components. Mechanical has solid edges and keys that press, Glass has see-through panels, and Soft has raised, cushioned surfaces. Props and code stay the same, so you can switch by installing the other version. Background and text effects look the same in every style, and templates keep their own design.'],
  ['Do I need TypeScript or Tailwind CSS?', 'You can choose JavaScript or TypeScript and pair either with plain CSS or Tailwind CSS. The components use React and work without a separate animation library.'],
  ['Can I use CoderGallery with an AI editor?', <>Yes. Copy a prompt with the component source into your editor, or <Link className="underline underline-offset-4" to="/ai">connect to the CoderGallery MCP server</Link> to search the library and install components.</>],
] as const;

export function Learn() {
  const ref = useInView<HTMLElement>(0.2);
  const lessons = courseIndex.reduce((n, c) => n + lessonCount(c), 0);
  return (
    <section ref={ref} className="gallery-width hm-section" aria-labelledby="learn-title">
      <div className="hm-head hm-reveal-child">
        <h2 id="learn-title" className="hm-title">New to React? <span className="hm-quiet">{lessons} short lessons you can run as you read.</span></h2>
        <Link to="/playground" className="alt-action">Open playground <ArrowRight size={16} className="hm-arrow" /></Link>
      </div>
      <ul className="hm-courses">
        {courseIndex.map((c, i) => (
          <li key={c.slug} style={{ ['--i' as string]: i }}>
            <Link to={`/learn/${c.slug}`}>
              <strong>{c.title}</strong>
              <span>{c.tagline}</span>
              <span>{lessonCount(c)} lessons</span>
              <i aria-hidden="true"><ArrowUpRight size={22} /></i>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Questions() {
  const ref = useInView<HTMLElement>(0.2);
  return (
    <section ref={ref} className="gallery-width hm-section hm-faq" aria-labelledby="faq-title">
      <h2 id="faq-title" className="hm-title hm-reveal-child">Before you copy. <span className="hm-quiet">Quick answers.</span></h2>
      <div className="hm-reveal-child" style={{ ['--i' as string]: 1 }}>
        {questions.map(([q, a]) => (
          <details key={q}>
            <summary>{q} <Plus size={20} /></summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Ending() {
  const ref = useInView<HTMLElement>(0.35);
  return (
    <section ref={ref} className="hm-end" aria-labelledby="end-title">
      <div className="hm-glow hm-end-glow" aria-hidden="true" />
      <div className="gallery-width">
        <h2 id="end-title" className="hm-display">
          <span className="hm-mask"><span>Take one.</span></span>
          <span className="hm-mask"><span className="hm-quiet">Make it yours.</span></span>
        </h2>
        <div className="hm-actions hm-reveal-child" style={{ ['--i' as string]: 3 }}>
          <Link to="/components" className="main-action">Browse components <ArrowRight size={17} className="hm-arrow" /></Link>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="alt-action">Follow @codergallery <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
