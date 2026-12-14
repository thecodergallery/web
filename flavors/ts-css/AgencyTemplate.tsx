import type { CSSProperties, RefObject } from 'react';
import MorphingNavbar from './MorphingNavbar';
import ContourCTA from './ContourCTA';
import StatsBand from './StatsBand';
import CaseStudyShowcase from './CaseStudyShowcase';
import BeforeAfterSlider from './BeforeAfterSlider';
import HowItWorksSteps from './HowItWorksSteps';
import TeamGrid from './TeamGrid';
import TestimonialColumns from './TestimonialColumns';
import ContactSection from './ContactSection';
import WordmarkFooter from './WordmarkFooter';

/**
 * AgencyTemplate — a whole site for a design studio or agency, put together
 * from ten CoderGallery sections: navbar, hero, numbers, case studies, a
 * before and after slider, process, team, client quotes, contact form and
 * footer. Change the words right here, or swap a section for another one.
 * Dark or light theme, one accent colour for the whole page.
 */
export interface AgencyTemplateProps {
  /** Studio name, used in the navbar and the footer. */
  brand?: string;
  /** Colour theme for every section. */
  theme?: 'dark' | 'light';
  /** Accent colour for every section. */
  accent?: string;
  /** Optional scrolling element; the window by default. */
  scrollContainer?: RefObject<HTMLElement | null>;
  className?: string;
}

const anchor: CSSProperties = { scrollMarginTop: 80 };

export default function AgencyTemplate({
  brand = 'Studio Atlas',
  theme = 'dark', // 'dark' | 'light'
  accent = '#D98E6E',
  scrollContainer,
  className = '',
}: AgencyTemplateProps) {
  const look = { theme, accent };
  return (
    <div className={className} style={{ background: theme === 'light' ? '#f4f1ea' : '#121210' }}>
      <MorphingNavbar
        brand={brand}
        links={[
          { label: 'Work', href: '#work' },
          { label: 'Process', href: '#process' },
          { label: 'Team', href: '#team' },
          { label: 'Contact', href: '#contact' },
        ]}
        ctaLabel="Start a project"
        ctaHref="#contact"
        signInLabel=""
        scrollContainer={scrollContainer}
        {...look}
      />
      <main>
        <ContourCTA
          eyebrow="Independent design studio"
          title="Websites that bring in work."
          text="We design and build sites for businesses that have outgrown their old one. Strategy, design and code under one roof."
          primaryLabel="See our work"
          primaryHref="#work"
          secondaryLabel="Start a project"
          secondaryHref="#contact"
          {...look}
        />
        <StatsBand
          eyebrow="Track record"
          title="Ten years of sites that pay for themselves."
          text="Averages across the projects we launched in the last three years."
          stats={[
            { value: 140, suffix: '+', label: 'Sites launched' },
            { value: 3.2, suffix: 'x', decimals: 1, label: 'More enquiries after launch' },
            { value: 98, suffix: '%', label: 'Clients who come back' },
            { value: 21, label: 'Days from kickoff to launch' },
          ]}
          {...look}
        />
        <div id="work" style={anchor}>
          <CaseStudyShowcase {...look} />
        </div>
        <BeforeAfterSlider {...look} />
        <div id="process" style={anchor}>
          <HowItWorksSteps buttonHref="#contact" scrollContainer={scrollContainer} {...look} />
        </div>
        <div id="team" style={anchor}>
          <TeamGrid
            title="The people behind the work."
            text="A small studio. You talk to the people who design and build your site, from the first call to launch."
            hiringHref="#contact"
            {...look}
          />
        </div>
        <TestimonialColumns
          eyebrow="Client words"
          title="What it is like to work with us."
          testimonials={[
            { quote: 'Our phone started ringing the week the new site went live.', name: 'Dana Ortiz', role: 'Owner, Ortiz Plumbing' },
            { quote: 'They asked better questions about our business than we had asked ourselves.', name: 'Sam Patel', role: 'Director, Lakeview Dental' },
            { quote: 'On time, on budget, and we can edit every page ourselves now.', name: 'Grace Kim', role: 'Manager, Harbor Yoga' },
            { quote: 'Bookings online went from almost none to most of them.', name: 'Leo Martin', role: 'Founder, Corner Barbers' },
            { quote: 'Weekly previews meant there were no surprises at the end.', name: 'Nia Brooks', role: 'Partner, Brooks Law' },
            { quote: 'The site finally looks like the quality of our work.', name: 'Omar Haddad', role: 'Owner, Haddad Builders' },
          ]}
          {...look}
        />
        <div id="contact" style={anchor}>
          <ContactSection
            eyebrow="Contact"
            title="Tell us about your project."
            text="A few lines is enough. We reply within one working day with next steps and a rough price."
            details={[
              { label: 'Email', value: 'hello@studioatlas.example', href: 'mailto:hello@studioatlas.example' },
              { label: 'Phone', value: '+1 (555) 014 2290', href: 'tel:+15550142290' },
              { label: 'Studio', value: '48 Mill Lane' },
            ]}
            topics={['New website', 'Redesign', 'Ongoing support', 'Something else']}
            {...look}
          />
        </div>
      </main>
      <WordmarkFooter
        word={brand}
        tagline="Websites for businesses that have outgrown their old one."
        columns={[
          { title: 'Studio', links: [{ label: 'Work', href: '#work' }, { label: 'Process', href: '#process' }, { label: 'Team', href: '#team' }] },
          { title: 'Contact', links: [{ label: 'Start a project', href: '#contact' }, { label: 'Email us' }, { label: 'Careers' }] },
          { title: 'Elsewhere', links: [{ label: 'Instagram' }, { label: 'Dribbble' }, { label: 'LinkedIn' }] },
        ]}
        note={`© ${new Date().getFullYear()} ${brand}. All rights reserved.`}
        {...look}
      />
    </div>
  );
}
