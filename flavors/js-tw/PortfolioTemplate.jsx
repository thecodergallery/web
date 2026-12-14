import MorphingNavbar from './MorphingNavbar';
import TerminalHero from './TerminalHero';
import LogoMarquee from './LogoMarquee';
import CaseStudyShowcase from './CaseStudyShowcase';
import ServicesGrid from './ServicesGrid';
import ScrollTimeline from './ScrollTimeline';
import TestimonialColumns from './TestimonialColumns';
import BlogGrid from './BlogGrid';
import ContactSection from './ContactSection';
import WordmarkFooter from './WordmarkFooter';

/**
 * PortfolioTemplate — a whole personal site for a designer or developer,
 * put together from ten CoderGallery sections: navbar, terminal hero,
 * client logos, case studies, services, a career timeline, client words,
 * writing, a contact form and footer. Change the words right here to make
 * it yours. Dark or light theme, one accent colour.
 */

const anchor = { scrollMarginTop: 80 };

export default function PortfolioTemplate({
  brand = 'Ada Reyes',
  theme = 'dark', // 'dark' | 'light'
  accent = '#9DB4F0',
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
          { label: 'Work', href: '#work' },
          { label: 'Services', href: '#services' },
          { label: 'About', href: '#about' },
          { label: 'Writing', href: '#writing' },
        ]}
        ctaLabel="Let's talk"
        ctaHref="#contact"
        signInLabel=""
        scrollContainer={scrollContainer}
        {...look}
      />
      <main>
        <TerminalHero
          eyebrow="Booking projects for January"
          title="I design and build fast, friendly websites."
          text="Independent designer and frontend developer. I help small teams turn rough ideas into sites people enjoy using."
          primaryLabel="See my work"
          primaryHref="#work"
          secondaryLabel="Get in touch"
          secondaryHref="#contact"
          note="Based in Lisbon, working with teams worldwide."
          terminalTitle="ada@studio"
          lines={[
            '$ whoami',
            '# Ada Reyes, designer and frontend developer',
            '$ cat skills.txt',
            'Figma, React, TypeScript, motion, design systems',
            '$ ls projects | wc -l',
            '47',
            '$ ./availability --month january',
            '✓ 2 slots open',
          ]}
          height={height}
          {...look}
        />
        <LogoMarquee
          eyebrow="Clients"
          title="Trusted by founders, studios and a few big names."
          logos={['Northwind', 'Lumen', 'Halcyon', 'Kestrel', 'Fathom', 'Orbital', 'Meridian', 'Juniper']}
          rows={1}
          {...look}
        />
        <div id="work" style={anchor}>
          <CaseStudyShowcase
            eyebrow="Selected work"
            title="Recent projects, and what they changed."
            text="Three sites from this year, designed and built by me from the first sketch to launch."
            allLabel="All projects"
            {...look}
          />
        </div>
        <div id="services" style={anchor}>
          <ServicesGrid
            eyebrow="Services"
            title="Ways we can work together."
            text="Fixed prices for clear scopes, or a monthly retainer when you need someone on call."
            linkLabel="Ask about a project"
            linkHref="#contact"
            services={[
              {
                title: 'Website design and build',
                text: 'A complete site, from wireframes to a fast launch on your hosting.',
                icon: 'sparkle',
                price: '$6,500',
                duration: '4 to 6 weeks',
                includes: ['Design in Figma', 'Built in React', 'Editable by your team'],
                tag: 'Most asked for',
                featured: true,
              },
              {
                title: 'Design systems',
                text: 'Components, tokens and docs your team will actually use.',
                icon: 'ruler',
                price: '$4,800',
                duration: '3 to 5 weeks',
                includes: ['Figma and code in sync'],
              },
              {
                title: 'Speed and polish',
                text: 'An audit and fixes for slow, clunky or hard to use pages.',
                icon: 'bolt',
                price: '$1,600',
                duration: '1 week',
                includes: ['Before and after report'],
              },
              {
                title: 'Monthly partner',
                text: 'Two days a month of design and code, whenever you need them.',
                icon: 'calendar',
                price: '$2,200',
                duration: 'Per month',
                includes: ['Cancel any time'],
              },
            ]}
            {...look}
          />
        </div>
        <div id="about" style={anchor}>
          <ScrollTimeline
            eyebrow="About"
            title="Ten years of making things for the web."
            text="From agency junior to running my own studio, with a lot of shipped work in between."
            entries={[
              {
                date: '2016',
                title: 'First job',
                text: 'Junior designer at a small agency in Porto, learning to code at night.',
              },
              {
                date: '2018',
                title: 'Frontend at Lumen',
                text: 'Built the design system used across four product teams.',
              },
              {
                date: '2021',
                title: 'Lead designer at Halcyon',
                text: 'Led the redesign that doubled sign-ups in a year.',
              },
              {
                date: '2023',
                title: 'Went independent',
                text: 'Started working directly with founders and small studios.',
              },
              {
                date: 'Now',
                title: 'Booking for January',
                text: 'Two project slots open. Say hello if you have something in mind.',
              },
            ]}
            scrollContainer={scrollContainer}
            {...look}
          />
        </div>
        <TestimonialColumns
          eyebrow="Kind words"
          title="What it is like to work with me."
          testimonials={[
            {
              quote: 'Ada took a messy brief and came back with a site our customers keep complimenting.',
              name: 'Maya Okafor',
              role: 'Founder, Northwind',
            },
            {
              quote: 'Design and code from one person meant nothing got lost along the way.',
              name: 'Theo Lindqvist',
              role: 'CTO, Lumen',
            },
            {
              quote: 'Our pages load in under a second now. Sales noticed before we told them.',
              name: 'Priya Raman',
              role: 'Head of growth, Halcyon',
            },
            {
              quote: 'Clear updates every Friday and no surprises on the invoice.',
              name: 'Daniel Ortiz',
              role: 'Studio owner',
            },
            {
              quote: 'The design system she built is still the backbone of our product.',
              name: 'Hana Sato',
              role: 'Design lead, Kestrel',
            },
            { quote: 'Fast, thoughtful and genuinely fun to work with.', name: 'Jon Park', role: 'Founder, Fathom' },
          ]}
          {...look}
        />
        <div id="writing" style={anchor}>
          <BlogGrid
            eyebrow="Writing"
            title="Notes on design and code."
            text="Short, practical pieces from client work. A new one most months."
            allLabel="All posts"
            posts={[
              {
                title: 'The hero section is too long. Here is how to cut it.',
                excerpt:
                  'Most visitors decide in a few seconds. I tested twelve hero layouts and kept the three that worked.',
                category: 'Design',
                date: 'Dec 11, 2026',
                readTime: '7 min',
                author: brand,
                href: '#',
              },
              {
                title: 'A design system in one week',
                category: 'Process',
                date: 'Nov 20, 2026',
                readTime: '9 min',
                author: brand,
                href: '#',
              },
              {
                title: 'Making a React site feel instant',
                category: 'Code',
                date: 'Oct 30, 2026',
                readTime: '6 min',
                author: brand,
                href: '#',
              },
              {
                title: 'How I price a website project',
                category: 'Process',
                date: 'Oct 2, 2026',
                readTime: '5 min',
                author: brand,
                href: '#',
              },
            ]}
            {...look}
          />
        </div>
        <div id="contact" style={anchor}>
          <ContactSection
            eyebrow="Contact"
            title="Have a project in mind?"
            text="Tell me a little about it. I reply to every message within two working days."
            details={[
              { label: 'Email', value: 'hello@yourdomain.com', href: 'mailto:hello@yourdomain.com' },
              { label: 'Based in', value: 'Lisbon, Portugal' },
              { label: 'Available', value: 'From January 2027' },
            ]}
            topics={['New website', 'Design system', 'Speed audit', 'Just saying hi']}
            {...look}
          />
        </div>
      </main>
      <WordmarkFooter
        word={brand}
        tagline="Independent designer and frontend developer, based in Lisbon."
        columns={[
          {
            title: 'Site',
            links: [
              { label: 'Work', href: '#work' },
              { label: 'Services', href: '#services' },
              { label: 'Writing', href: '#writing' },
            ],
          },
          {
            title: 'Elsewhere',
            links: [{ label: 'GitHub' }, { label: 'Dribbble' }, { label: 'LinkedIn' }],
          },
          {
            title: 'Contact',
            links: [
              { label: 'Email me', href: '#contact' },
              { label: 'Book a call', href: '#contact' },
            ],
          },
        ]}
        note={`© ${new Date().getFullYear()} ${brand}. Made by hand.`}
        {...look}
      />
    </div>
  );
}
