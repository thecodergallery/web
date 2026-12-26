import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHeader } from '@/components/site/PageHeader';
import { Facts, Faq, Timeline, Updated } from '@/components/site/Company';
import { company, companyFaq, counts, founder, PHOTO } from '@/lib/company';
import { useSeo } from '@/lib/useSeo';

const HERE = [
  ['/components', 'React components', `${counts.components} components and page sections`],
  ['/components/templates', 'Templates', `${counts.templates} complete sites`],
  ['/ai', 'MCP server', 'Use the library from your AI editor'],
  ['/learn', 'Lessons', `${counts.lessons} lessons in JavaScript, React and TypeScript`],
  ['/playground', 'Playground', 'Run code in the browser'],
];

export default function About() {
  useSeo('About CoderGallery: free React components, made by one developer', company.short, '/about');
  return (
    <div className="container pg">
      <PageHeader title="Made for coders." quiet="Free to use." lede={company.short} />

      <section className="pg-block co-split" aria-labelledby="story-title">
        <h2 id="story-title" className="hm-title">Share what helps. <span className="hm-quiet">Keep it free.</span></h2>
        <div className="co-prose">{company.story.map((p) => <p key={p}>{p}</p>)}</div>
      </section>

      <section className="pg-block" aria-labelledby="facts-title">
        <h2 id="facts-title" className="hm-title">At a glance.</h2>
        <Facts items={company.facts} />
      </section>

      <section className="pg-block co-split" aria-labelledby="here-title">
        <h2 id="here-title" className="hm-title">What's here.</h2>
        <ul className="row-list">
          {HERE.map(([to, title, note]) => (
            <li key={to}><Link to={to}><span><strong>{title}</strong><small>{note}</small></span><i aria-hidden="true"><ArrowUpRight size={19} /></i></Link></li>
          ))}
        </ul>
      </section>

      <section className="pg-block co-split" aria-labelledby="time-title">
        <h2 id="time-title" className="hm-title">So far, <span className="hm-quiet">and next.</span></h2>
        <Timeline items={company.timeline} />
      </section>

      <section className="pg-block co-person" aria-labelledby="who-title">
        <img src={PHOTO} width={480} height={480} alt="" loading="lazy" />
        <div>
          <h2 id="who-title">{founder.name}</h2>
          <p>{founder.short}</p>
          <Link to="/founder" className="alt-action">Read his story <ArrowRight size={16} className="hm-arrow" /></Link>
        </div>
      </section>

      <Faq id="about-faq" title="Good to know." quiet="About CoderGallery." items={companyFaq} />
      <Updated />
    </div>
  );
}
