import MorphingNavbar from './MorphingNavbar';
import VideoHero from './VideoHero';
import StatsBand from './StatsBand';
import ServicesGrid from './ServicesGrid';
import GalleryMasonry from './GalleryMasonry';
import HowItWorksSteps from './HowItWorksSteps';
import TestimonialColumns from './TestimonialColumns';
import ContactSection from './ContactSection';
import LocationsHours from './LocationsHours';
import WordmarkFooter from './WordmarkFooter';

/**
 * ConstructionTemplate — a whole site for a builder or construction firm,
 * put together from ten CoderGallery sections: navbar, video hero, numbers,
 * services with prices, a project gallery, the build process, client words,
 * a quote request form, the office and yard with opening hours, and footer.
 * Add your own site film to the hero, then change the words right here.
 * Dark or light theme, one accent colour.
 */

const anchor = { scrollMarginTop: 80 };

export default function ConstructionTemplate({
  brand = 'Northbeam Build',
  theme = 'dark', // 'dark' | 'light'
  accent = '#E8A13A',
  video = '',
  height = '100svh',
  scrollContainer,
  className = '',
}) {
  const look = { theme, accent };
  return (
    <div className={className} style={{ background: theme === 'light' ? '#f4f1ea' : '#121210' }}>
      <MorphingNavbar
        brand={brand}
        links={[
          { label: 'Services', href: '#services' },
          { label: 'Projects', href: '#projects' },
          { label: 'How we work', href: '#process' },
          { label: 'Contact', href: '#quote' },
        ]}
        ctaLabel="Get a quote"
        ctaHref="#quote"
        signInLabel=""
        scrollContainer={scrollContainer}
        {...look}
      />
      <main>
        <VideoHero
          eyebrow="Builders since 1998"
          title="We build the places you live in."
          text="Homes, extensions and full renovations, built by our own crews and finished on the day we promised."
          primaryLabel="Get a free quote"
          primaryHref="#quote"
          secondaryLabel="See our projects"
          secondaryHref="#projects"
          src={video}
          stats={[
            { value: '640+', label: 'Homes finished' },
            { value: '27 yrs', label: 'On site' },
            { value: '4.9/5', label: 'From 380 reviews' },
          ]}
          height={height}
          {...look}
        />
        <StatsBand
          eyebrow="By the numbers"
          title="On time, on budget, and still here when you call."
          text="Figures from every job we finished in the last five years."
          stats={[
            { value: 96, suffix: '%', label: 'Projects finished on the agreed date', fill: 0.96 },
            { value: 0, prefix: '$', label: 'Surprise costs on a fixed quote', fill: 0.02 },
            { value: 5, suffix: ' yrs', label: 'Guarantee on all our work', fill: 0.5 },
            { value: 38, label: 'Builders on our own payroll', fill: 0.38 },
          ]}
          {...look}
        />
        <div id="services" style={anchor}>
          <ServicesGrid linkHref="#quote" {...look} />
        </div>
        <div id="projects" style={anchor}>
          <GalleryMasonry
            eyebrow="Projects"
            title="Recent work around the county."
            text="A few of the homes we finished this year. Click any picture to see it bigger."
            images={[
              { title: 'Oak kitchen with a skylight', category: 'Kitchens', ratio: 1.25 },
              { title: 'Two storey rear extension', category: 'Extensions', ratio: 0.8 },
              { title: 'Timber-frame family home', category: 'New builds', ratio: 1.3 },
              { title: 'Walk-in shower and stone tiles', category: 'Bathrooms', ratio: 0.9 },
              { title: 'Glass box kitchen extension', category: 'Extensions', ratio: 1.1 },
              { title: 'Three new homes on Mill Lane', category: 'New builds', ratio: 0.85 },
              { title: 'Painted shaker kitchen', category: 'Kitchens', ratio: 1 },
              { title: 'Loft conversion with dormer', category: 'Extensions', ratio: 1.35 },
            ]}
            {...look}
          />
        </div>
        <div id="process" style={anchor}>
          <HowItWorksSteps
            eyebrow="How we work"
            title="From first visit to handing you the keys."
            text="One named site lead, a weekly walk-round and a fixed price you agree before we lift a brick."
            steps={[
              {
                title: 'Free site visit',
                text: 'We measure up, listen to what you want and talk through budgets honestly.',
                detail: 'Within a week',
                icon: 'calendar',
              },
              {
                title: 'A fixed quote',
                text: 'Drawings, a line-by-line price and a start date, all in writing.',
                detail: '5 working days',
                icon: 'pen',
              },
              {
                title: 'We build',
                text: 'Our own crews on site every day, and a walk-round with you every Friday.',
                detail: 'As agreed',
                icon: 'search',
              },
              {
                title: 'Handover',
                text: 'A final snagging check together, the keys, and a five year guarantee.',
                detail: 'On the day',
                icon: 'check',
              },
            ]}
            buttonLabel="Book a site visit"
            buttonHref="#quote"
            scrollContainer={scrollContainer}
            {...look}
          />
        </div>
        <TestimonialColumns
          eyebrow="Client words"
          title="Built right, and finished on time."
          testimonials={[
            {
              quote: 'Our extension was finished two days early, and the site was tidy every single evening.',
              name: 'Claire and Tom',
              role: 'Rear extension',
            },
            {
              quote: 'The quote was the final bill. I did not think builders like this existed.',
              name: 'Marcus L.',
              role: 'Kitchen refit',
            },
            {
              quote: 'Friday walk-rounds meant we always knew exactly where things stood.',
              name: 'Priya N.',
              role: 'Loft conversion',
            },
            {
              quote: 'They found rot in the roof and fixed it without drama or a big surprise bill.',
              name: 'Jon B.',
              role: 'Roofing',
            },
            {
              quote: 'Same crew from the first day to the last. They felt like part of the family.',
              name: 'Ana and Luis',
              role: 'New build',
            },
            {
              quote: 'Two years on, they still came back the same week to adjust a door.',
              name: 'Rachel S.',
              role: 'Guarantee visit',
            },
          ]}
          {...look}
        />
        <div id="quote" style={anchor}>
          <ContactSection
            eyebrow="Free quote"
            title="Tell us about your project."
            text="A rough idea is enough. We will call you within a day to book a free site visit."
            details={[
              { label: 'Phone', value: '+1 (555) 014 9090', href: 'tel:+15550149090' },
              { label: 'Email', value: 'quotes@yourdomain.com', href: 'mailto:quotes@yourdomain.com' },
              { label: 'Area', value: 'Within 40 miles of Portview' },
            ]}
            topics={['Kitchen', 'Bathroom', 'Extension', 'New build']}
            submitLabel="Request a quote"
            successTitle="Thanks, we will call you."
            {...look}
          />
        </div>
        <LocationsHours
          eyebrow="Office and yard"
          title="Come and see the materials."
          text="Pick tiles, timber and worktops at our yard, with a cup of coffee and someone who knows them."
          locations={[
            {
              name: 'Northbeam yard',
              area: 'Mill Quarter',
              address: '7 Foundry Road, Portview',
              phone: '+1 (555) 014 9090',
              email: 'yard@yourdomain.com',
              hours: ['07:30-17:00', '07:30-17:00', '07:30-17:00', '07:30-17:00', '07:30-16:00', '08:00-12:00', null],
              x: 55,
              y: 48,
              note: 'Showroom upstairs, parking for vans.',
            },
          ]}
          {...look}
        />
      </main>
      <WordmarkFooter
        word={brand}
        tagline="Homes, extensions and renovations, built by our own crews since 1998."
        columns={[
          {
            title: 'Services',
            links: [
              { label: 'Kitchens', href: '#services' },
              { label: 'Extensions', href: '#services' },
              { label: 'New builds', href: '#services' },
            ],
          },
          {
            title: 'Company',
            links: [
              { label: 'Projects', href: '#projects' },
              { label: 'How we work', href: '#process' },
              { label: 'Careers' },
            ],
          },
          {
            title: 'Contact',
            links: [{ label: 'Free quote', href: '#quote' }, { label: 'Instagram' }, { label: 'Houzz' }],
          },
        ]}
        note={`© ${new Date().getFullYear()} ${brand}. Licensed and insured.`}
        {...look}
      />
    </div>
  );
}
