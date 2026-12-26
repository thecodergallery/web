import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { CopyButton } from '@/components/gallery/CopyButton';
import { PageHeader } from '@/components/site/PageHeader';
import { Profiles } from '@/components/site/Company';
import { companyProfiles, EMAIL } from '@/lib/company';
import { useSeo } from '@/lib/useSeo';

export default function Contact() {
  useSeo('Contact CoderGallery', `Email CoderGallery at ${EMAIL}, report a bug on GitHub, or find the official Instagram, X and GitHub accounts.`, '/contact');
  return (
    <div className="container pg">
      <PageHeader title="Say hello." quiet="Saifullah reads it." lede="For business, press and partnerships, email is best.">
        <div className="hm-actions">
          <a href={`mailto:${EMAIL}`} className="main-action">{EMAIL} <Mail size={16} /></a>
          <CopyButton text={EMAIL} label="Copy address" className="alt-action" />
        </div>
      </PageHeader>

      <section className="pg-block co-split" aria-labelledby="bug-title">
        <h2 id="bug-title" className="hm-title">Found a bug? <span className="hm-quiet">Tell us on GitHub.</span></h2>
        <div>
          <p className="hm-lead">Open an issue with the component's name and what went wrong.</p>
          <div className="hm-actions">
            <a href="https://github.com/thecodergallery/web/issues" target="_blank" rel="noreferrer" className="alt-action">Open an issue <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="pg-block co-split" aria-labelledby="accounts-title">
        <h2 id="accounts-title" className="hm-title">Official accounts.</h2>
        <div>
          <Profiles items={companyProfiles} />
          <p className="co-note">Looking for logos or facts? See the <Link to="/press">press kit</Link>. For Saifullah's own profiles, see the <Link to="/founder">founder page</Link>.</p>
        </div>
      </section>
    </div>
  );
}
