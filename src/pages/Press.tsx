import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { CopyButton } from '@/components/gallery/CopyButton';
import { PageHeader } from '@/components/site/PageHeader';
import { Facts, Updated } from '@/components/site/Company';
import { company, EMAIL, founder, LOGO, PHOTO } from '@/lib/company';
import { useSeo } from '@/lib/useSeo';

const FILES = [
  { src: '/favicon.svg', name: 'codergallery-logo.svg', title: 'Logo, vector', note: 'SVG', fit: 'mark' },
  { src: LOGO, name: 'codergallery-logo.png', title: 'Logo, transparent', note: 'PNG, 1024 × 1024', fit: 'mark' },
  { src: PHOTO, name: 'saifullah-khan.jpg', title: 'Founder photo', note: 'JPG, 480 × 480', fit: 'photo' },
];
const TEXTS = [['About CoderGallery', company.short], ['About Saifullah Khan', founder.short]];

export default function Press() {
  useSeo('CoderGallery press kit: logo, founder photo and facts', 'Logo, founder photo, ready-to-use descriptions and checked facts about CoderGallery and its founder, Saifullah Khan.', '/press');
  return (
    <div className="container pg">
      <PageHeader title="Press kit." quiet="Take what you need." lede="Logo, photo, descriptions and facts for writing about CoderGallery." />

      <section className="pg-block" aria-labelledby="files-title">
        <h2 id="files-title" className="hm-title">Images.</h2>
        <ul className="co-files">
          {FILES.map((f) => (
            <li key={f.src}>
              <div data-fit={f.fit}><img src={f.src} alt="" loading="lazy" /></div>
              <p><strong>{f.title}</strong><small>{f.note}</small></p>
              <a href={f.src} download={f.name} className="hm-round" aria-label={`Download ${f.title.toLowerCase()}`}><Download size={17} /></a>
            </li>
          ))}
        </ul>
      </section>

      <section className="pg-block co-split" aria-labelledby="text-title">
        <h2 id="text-title" className="hm-title">Descriptions <span className="hm-quiet">to copy.</span></h2>
        <div className="co-texts">
          {TEXTS.map(([title, text]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              <CopyButton text={text} label="Copy text" className="alt-action is-small" />
            </div>
          ))}
        </div>
      </section>

      <section className="pg-block" aria-labelledby="facts-title">
        <h2 id="facts-title" className="hm-title">Facts.</h2>
        <Facts items={company.facts} />
        <p className="co-note">Write the name as one word with a capital C and G: CoderGallery.</p>
      </section>

      <section className="pg-block co-split" aria-labelledby="more-title">
        <h2 id="more-title" className="hm-title">Need something else?</h2>
        <div>
          <p className="hm-lead">Write to <a className="co-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
          <div className="hm-actions">
            <Link to="/founder" className="alt-action">Founder biography <ArrowRight size={16} className="hm-arrow" /></Link>
            <Link to="/about" className="alt-action">About CoderGallery <ArrowRight size={16} className="hm-arrow" /></Link>
          </div>
        </div>
      </section>
      <Updated />
    </div>
  );
}
