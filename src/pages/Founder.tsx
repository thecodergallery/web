import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHeader } from '@/components/site/PageHeader';
import { Facts, Faq, Profiles, Timeline, Updated } from '@/components/site/Company';
import { agency, app, founder, founderFaq, PHOTO, profiles } from '@/lib/company';
import { useSeo } from '@/lib/useSeo';

export default function Founder() {
  useSeo('Saifullah Khan, founder of CoderGallery', founder.short, '/founder');
  return (
    <div className="container pg">
      <div className="co-top">
        <PageHeader title="Saifullah Khan." quiet="Frontend developer." lede={founder.short}>
          <div className="hm-actions">
            <a href={profiles.linkedin.url} target="_blank" rel="me noreferrer" className="main-action">LinkedIn <ArrowUpRight size={16} /></a>
            <Link to="/contact" className="alt-action">Get in touch <ArrowRight size={16} className="hm-arrow" /></Link>
          </div>
        </PageHeader>
        <img className="co-photo" src={PHOTO} width={480} height={480} alt="Saifullah Khan, wearing glasses and a white T-shirt with green stars" fetchPriority="high" />
      </div>

      <section className="pg-block co-split" aria-labelledby="story-title">
        <h2 id="story-title" className="hm-title">It started <span className="hm-quiet">with an Instagram account.</span></h2>
        <div className="co-prose">{founder.story.map((p) => <p key={p}>{p}</p>)}</div>
      </section>

      <section className="pg-block" aria-labelledby="facts-title">
        <h2 id="facts-title" className="hm-title">At a glance.</h2>
        <Facts items={founder.facts} />
      </section>

      <section className="pg-block co-split" aria-labelledby="time-title">
        <h2 id="time-title" className="hm-title">Ten years, <span className="hm-quiet">step by step.</span></h2>
        <Timeline items={founder.timeline} />
      </section>

      <section className="pg-block co-split" aria-labelledby="else-title">
        <h2 id="else-title" className="hm-title">Find him <span className="hm-quiet">elsewhere.</span></h2>
        <div>
          <Profiles items={[profiles.linkedin, profiles.x, profiles.fiverr, agency, app]} />
          <p className="co-note">CoderGallery is also on Instagram and GitHub. Both are on the <Link to="/contact">contact page</Link>.</p>
        </div>
      </section>

      <Faq id="founder-faq" title="Asked about him." quiet="Short answers." items={founderFaq} />
      <Updated />
    </div>
  );
}
