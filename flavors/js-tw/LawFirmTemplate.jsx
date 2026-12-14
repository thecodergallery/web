import AnnouncementBar from './AnnouncementBar';
import MorphingNavbar from './MorphingNavbar';
import DepartureBoardHero from './DepartureBoardHero';
import LogoMarquee from './LogoMarquee';
import ServicesGrid from './ServicesGrid';
import StatsBand from './StatsBand';
import HowItWorksSteps from './HowItWorksSteps';
import TeamGrid from './TeamGrid';
import TestimonialColumns from './TestimonialColumns';
import FAQStack from './FAQStack';
import LocationsHours from './LocationsHours';
import ContactSection from './ContactSection';
import WordmarkFooter from './WordmarkFooter';

/**
 * LawFirmTemplate — a whole site for a law firm, put together from thirteen
 * CoderGallery sections: announcement bar, navbar, hero, press logos,
 * practice areas, results, how a case works, the team, client words, FAQ,
 * offices with opening hours, a consultation form and footer. Change the
 * words right here to fit your firm. Dark or light theme, one accent colour.
 */

const anchor = { scrollMarginTop: 80 };

export default function LawFirmTemplate({
  brand = 'Hale & Mercer',
  theme = 'dark', // 'dark' | 'light'
  accent = '#C9A76B',
  height = '100svh',
  scrollContainer,
  className = '',
}) {
  const look = { theme, accent };
  return (
    <div className={className} style={{ background: theme === 'light' ? '#f4f1ea' : '#121210' }}>
      <AnnouncementBar
        messages={[
          {
            tag: 'Free',
            text: 'Your first 30 minute consultation is free, by phone or in person.',
            linkLabel: 'Book it',
            href: '#contact',
          },
          {
            text: 'Named a top employment firm in the 2026 City Legal Guide.',
            linkLabel: 'Our results',
            href: '#results',
          },
        ]}
        {...look}
      />
      <MorphingNavbar
        brand={brand}
        links={[
          { label: 'Practice areas', href: '#practice' },
          { label: 'Results', href: '#results' },
          { label: 'Our team', href: '#team' },
          { label: 'Offices', href: '#offices' },
        ]}
        ctaLabel="Free consultation"
        ctaHref="#contact"
        signInLabel=""
        scrollContainer={scrollContainer}
        {...look}
      />
      <main>
        <DepartureBoardHero
          lead="We stand beside you in"
          words={['INJURY', 'FAMILY', 'BUSINESS', 'PROPERTY']}
          board="Practice areas"
          status="Taking new cases"
          text="Straight answers from lawyers who return your calls. Thirty years of winning cases for people and small businesses across the county."
          primaryLabel="Free consultation"
          primaryHref="#contact"
          secondaryLabel="Practice areas"
          secondaryHref="#practice"
          height={height}
          {...look}
        />
        <LogoMarquee
          eyebrow="As featured in"
          title="Trusted by the people who write about law."
          logos={[
            'City Legal Guide',
            'The Ledger',
            'Bar Review',
            'Law Weekly',
            'Courtside',
            'The Brief',
            'Counsel Today',
            'Verdict',
          ]}
          rows={1}
          {...look}
        />
        <div id="practice" style={anchor}>
          <ServicesGrid
            eyebrow="Practice areas"
            title="Six areas of law. One team that knows your case."
            text="Every case gets a named partner and a clear plan in writing. Fixed fees where we can, and no fee at all if we lose an injury claim."
            priceLabel="Fixed fee from"
            linkLabel="Talk to a lawyer"
            linkHref="#contact"
            services={[
              {
                title: 'Personal injury',
                text: 'Road accidents, injuries at work and medical negligence.',
                icon: 'shield',
                duration: 'You pay only if we win',
                includes: ['Free case review', 'Home and hospital visits', 'Medical experts arranged'],
                tag: 'No win, no fee',
                featured: true,
              },
              {
                title: 'Family law',
                text: 'Divorce, separation, child arrangements and prenups.',
                icon: 'family',
                price: '$450',
                duration: 'First meeting free',
                includes: ['Mediation first', 'Calm, private meetings'],
              },
              {
                title: 'Employment',
                text: 'Unfair dismissal, discrimination and settlement agreements.',
                icon: 'briefcase',
                price: '$350',
                duration: 'Reply within a day',
                includes: ['For staff and employers'],
              },
              {
                title: 'Property',
                text: 'Buying, selling, leases and boundary disputes.',
                icon: 'house',
                price: '$900',
                duration: 'Online case tracker',
                includes: ['Fixed fee conveyancing'],
              },
              {
                title: 'Wills and estates',
                text: 'Wills, power of attorney, probate and trusts.',
                icon: 'document',
                price: '$280',
                duration: 'Home visits available',
                includes: ['Free will storage'],
              },
              {
                title: 'Business disputes',
                text: 'Contracts, debt recovery and partnership disputes.',
                icon: 'scale',
                price: '$600',
                duration: 'Plain-English advice',
                includes: ['Court only as a last resort'],
              },
            ]}
            {...look}
          />
        </div>
        <div id="results" style={anchor}>
          <StatsBand
            eyebrow="Results"
            title="Thirty years of standing our ground."
            text="What our clients have won with us. Figures from our case records, checked every year."
            stats={[
              { value: 2400, suffix: '+', label: 'Cases won for our clients', fill: 0.9 },
              { value: 94, suffix: '%', label: 'Settled without going to court', fill: 0.94 },
              { value: 48, prefix: '$', suffix: 'M', label: 'Recovered for clients since 2015', fill: 0.7 },
              { value: 31, label: 'Years in practice', fill: 0.31 },
            ]}
            {...look}
          />
        </div>
        <HowItWorksSteps
          eyebrow="How it works"
          title="What happens after you call us."
          text="No jargon and no surprise bills. You always know what happens next and what it costs."
          steps={[
            {
              title: 'A free first call',
              text: 'Tell us what happened. We tell you honestly if you have a case.',
              detail: 'Day 1',
              icon: 'chat',
            },
            {
              title: 'We look into it',
              text: 'We gather the facts, the papers and the people who saw it happen.',
              detail: 'Week 1 to 2',
              icon: 'search',
            },
            {
              title: 'A plan in writing',
              text: 'Your options, the likely outcome and the fee, on one page.',
              detail: 'Week 2',
              icon: 'pen',
            },
            {
              title: 'We see it through',
              text: 'We negotiate hard and go to court only if it is the best way to win.',
              detail: 'Until it is done',
              icon: 'check',
            },
          ]}
          buttonLabel="Start with a free call"
          buttonHref="#contact"
          scrollContainer={scrollContainer}
          {...look}
        />
        <div id="team" style={anchor}>
          <TeamGrid
            eyebrow="Our team"
            title="The lawyers who will take your call."
            text="Eleven lawyers, two offices and one rule: you speak to a real lawyer, not a call centre."
            people={[
              { name: 'Eleanor Hale', role: 'Founding partner, injury', team: 'Partners' },
              { name: 'James Mercer', role: 'Founding partner, business', team: 'Partners' },
              { name: 'Amara Osei', role: 'Partner, family law', team: 'Partners' },
              { name: 'Lucas Brandt', role: 'Employment lawyer', team: 'Associates' },
              { name: 'Sofia Marin', role: 'Property lawyer', team: 'Associates' },
              { name: 'Owen Carter', role: 'Wills and estates', team: 'Associates' },
              { name: 'Grace Liu', role: 'Client care lead', team: 'Client care' },
            ]}
            hiringLabel="Join the firm"
            hiringText="We are looking for a trainee lawyer to start in September."
            hiringHref="#contact"
            {...look}
          />
        </div>
        <TestimonialColumns
          eyebrow="Client words"
          title="People we have stood beside."
          testimonials={[
            {
              quote: 'They took my injury claim when two other firms would not, and won it in eight months.',
              name: 'Daniel R.',
              role: 'Personal injury',
            },
            {
              quote: 'Eleanor answered every call herself. I never once felt like a case number.',
              name: 'Priya S.',
              role: 'Personal injury',
            },
            {
              quote: 'A hard divorce handled with real kindness, and a fair result for our kids.',
              name: 'Marcus T.',
              role: 'Family law',
            },
            {
              quote: 'They settled my dismissal case in six weeks without going to a tribunal.',
              name: 'Hannah K.',
              role: 'Employment',
            },
            {
              quote: 'Clear fees from day one. The final bill was exactly what they quoted.',
              name: 'Tom W.',
              role: 'Property',
            },
            {
              quote: 'They recovered a debt we had given up on, and kept the client relationship intact.',
              name: 'Lena F.',
              role: 'Business owner',
            },
          ]}
          {...look}
        />
        <FAQStack
          eyebrow="Questions"
          title="Before you call."
          text="The things people ask us most. If yours is not here, the first call is free."
          contactLabel="Ask a lawyer"
          contactHref="#contact"
          items={[
            {
              question: 'How much will my case cost?',
              answer:
                'Injury claims are no win, no fee. Most other work has a fixed fee that we agree in writing before we start.',
            },
            {
              question: 'Do I have a case?',
              answer:
                'Tell us what happened on a free 30 minute call. We will say honestly whether it is worth pursuing.',
            },
            {
              question: 'How long will it take?',
              answer:
                'Simple matters take weeks, court cases can take a year or more. Your written plan gives a realistic timeline.',
            },
            {
              question: 'Will I have to go to court?',
              answer:
                'Rarely. More than nine in ten of our cases settle without a hearing, and we prepare you fully if one is needed.',
            },
            {
              question: 'Can you visit me at home or in hospital?',
              answer: 'Yes. For injury and estate work we come to you, at no extra cost within the county.',
            },
          ]}
          {...look}
        />
        <div id="offices" style={anchor}>
          <LocationsHours
            eyebrow="Offices"
            title="Two offices, and home visits when you need them."
            text="Walk in during opening hours or book a time that suits you, including early mornings."
            twelveHour
            locations={[
              {
                name: 'Market Square',
                area: 'City centre',
                address: '3 Market Square, Portview',
                phone: '+1 (555) 014 3300',
                email: 'city@yourdomain.com',
                hours: ['08:00-18:00', '08:00-18:00', '08:00-18:00', '08:00-18:00', '08:00-17:00', '09:00-12:00', null],
                x: 46,
                y: 55,
                note: 'Step-free access from Bank Street.',
              },
              {
                name: 'Riverside',
                area: 'Mill Quarter',
                address: '18 Weaver Lane, Portview',
                phone: '+1 (555) 014 3311',
                hours: ['09:00-17:00', '09:00-17:00', '09:00-17:00', '09:00-17:00', '09:00-16:00', null, null],
                x: 72,
                y: 30,
                note: 'Free parking for clients.',
              },
            ]}
            {...look}
          />
        </div>
        <div id="contact" style={anchor}>
          <ContactSection
            eyebrow="Free consultation"
            title="Tell us what happened."
            text="Everything you tell us is confidential. A lawyer will call you back within one working day."
            details={[
              { label: 'Phone', value: '+1 (555) 014 3300', href: 'tel:+15550143300' },
              { label: 'Email', value: 'hello@yourdomain.com', href: 'mailto:hello@yourdomain.com' },
              { label: 'Hours', value: 'Mon to Fri, 8am to 6pm' },
            ]}
            topics={['Personal injury', 'Family', 'Employment', 'Something else']}
            submitLabel="Request a call back"
            successTitle="Thank you."
            {...look}
          />
        </div>
      </main>
      <WordmarkFooter
        word={brand}
        tagline="Lawyers for people and small businesses. Straight answers since 1995."
        columns={[
          {
            title: 'Practice',
            links: [
              { label: 'Personal injury', href: '#practice' },
              { label: 'Family law', href: '#practice' },
              { label: 'Employment', href: '#practice' },
            ],
          },
          {
            title: 'Firm',
            links: [
              { label: 'Our team', href: '#team' },
              { label: 'Results', href: '#results' },
              { label: 'Offices', href: '#offices' },
            ],
          },
          {
            title: 'Contact',
            links: [{ label: 'Free consultation', href: '#contact' }, { label: 'Careers' }, { label: 'Complaints' }],
          },
        ]}
        note={`© ${new Date().getFullYear()} ${brand}. All rights reserved. Attorney advertising.`}
        {...look}
      />
    </div>
  );
}
