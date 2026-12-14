import type { CSSProperties, RefObject } from 'react';
import AnnouncementBar from './AnnouncementBar';
import MorphingNavbar from './MorphingNavbar';
import VideoHero from './VideoHero';
import ServicesGrid from './ServicesGrid';
import BookingWidget from './BookingWidget';
import TeamGrid from './TeamGrid';
import TestimonialColumns from './TestimonialColumns';
import FAQStack from './FAQStack';
import LocationsHours from './LocationsHours';
import WordmarkFooter from './WordmarkFooter';

/**
 * DentalClinicTemplate — a whole site for a dental clinic, put together
 * from ten CoderGallery sections: announcement bar, navbar, video hero,
 * treatments with prices, online booking, the team, patient reviews, FAQ,
 * clinics with live opening hours and footer. Add your own clinic film to
 * the hero, then change the words right here. Light or dark theme, one
 * accent colour.
 */
export interface DentalClinicTemplateProps {
  /** Clinic name, used in the navbar and the footer. */
  brand?: string;
  /** Colour theme for every section. */
  theme?: 'dark' | 'light';
  /** Accent colour for every section. */
  accent?: string;
  /** Background video for the hero. Empty plays a soft moving light. */
  video?: string;
  /** Minimum height of the hero. */
  height?: string;
  /** Optional scrolling element; the window by default. */
  scrollContainer?: RefObject<HTMLElement | null>;
  className?: string;
}

const anchor: CSSProperties = { scrollMarginTop: 80 };

export default function DentalClinicTemplate({
  brand = 'Brightside Dental',
  theme = 'light', // 'dark' | 'light'
  accent = '#8CC7B5',
  video = '',
  height = '100svh',
  scrollContainer,
  className = '',
}: DentalClinicTemplateProps) {
  const look = { theme, accent };
  return (
    <div className={className} style={{ background: theme === 'light' ? '#f4f1ea' : '#121210' }}>
      <AnnouncementBar
        messages={[
          { tag: 'New patients', text: 'Check-up, x-rays and a clean for $59 this month.', linkLabel: 'Book now', href: '#book' },
          { tag: 'New', text: 'Evening appointments on Wednesdays until 8pm.', linkLabel: 'Pick a time', href: '#book' },
          { text: 'Toothache? We keep same-day emergency slots every morning.', linkLabel: 'Call us', href: '#visit' },
        ]}
        {...look}
      />
      <MorphingNavbar
        brand={brand}
        links={[
          { label: 'Treatments', href: '#treatments' },
          { label: 'Our team', href: '#team' },
          { label: 'Questions', href: '#faq' },
          { label: 'Find us', href: '#visit' },
        ]}
        ctaLabel="Book online"
        ctaHref="#book"
        signInLabel=""
        scrollContainer={scrollContainer}
        {...look}
      />
      <main>
        <VideoHero
          eyebrow="Family dentist in Portview"
          title="A dentist you will actually look forward to."
          text="Gentle care for the whole family, clear prices before we start, and appointments that run on time."
          primaryLabel="Book online"
          primaryHref="#book"
          secondaryLabel="See treatments"
          secondaryHref="#treatments"
          src={video}
          stats={[
            { value: '4.9/5', label: 'From 1,200 reviews' },
            { value: 'Same week', label: 'New patient visits' },
            { value: 'Until 8pm', label: 'On Wednesdays' },
          ]}
          height={height}
          {...look}
        />
        <div id="treatments" style={anchor}>
          <ServicesGrid
            eyebrow="Treatments"
            title="Everything for a healthy smile, with prices up front."
            text="You will always know the cost before we start. Spread larger treatments over 12 months with no interest."
            linkLabel="Book a check-up"
            linkHref="#book"
            services={[
              {
                title: 'Check-up and clean',
                text: 'A full check, x-rays when needed and a hygienist clean.',
                icon: 'tooth',
                price: '$89',
                duration: '45 minutes',
                includes: ['X-rays included', 'Written treatment plan'],
                tag: '$59 for new patients',
                category: 'Everyday',
                featured: true,
              },
              {
                title: 'Emergency visit',
                text: 'Pain, a broken tooth or a lost filling, seen the same day.',
                icon: 'bolt',
                price: '$120',
                duration: 'Same day',
                includes: ['Pain relief first'],
                category: 'Everyday',
              },
              {
                title: 'Children',
                text: 'Friendly check-ups that make the dentist feel like fun.',
                icon: 'smile',
                duration: 'Free for under 18s',
                includes: ['Sticker guaranteed'],
                category: 'Everyday',
              },
              {
                title: 'Teeth whitening',
                text: 'Brighter teeth in one visit, or with gentle trays at home.',
                icon: 'sparkle',
                price: '$320',
                duration: '1 hour',
                includes: ['Shade check before and after'],
                category: 'Cosmetic',
              },
              {
                title: 'Invisible braces',
                text: 'Clear aligners that straighten teeth without wires.',
                icon: 'heart',
                price: '$2,900',
                duration: '6 to 12 months',
                includes: ['3D scan, no messy moulds', '0% finance'],
                category: 'Cosmetic',
              },
              {
                title: 'Implants',
                text: 'A strong, natural-looking new tooth that lasts for years.',
                icon: 'shield',
                price: '$1,950',
                duration: '2 to 3 visits',
                includes: ['10 year guarantee'],
                category: 'Restorative',
              },
            ]}
            {...look}
          />
        </div>
        <div id="book" style={anchor}>
          <BookingWidget
            eyebrow="Book online"
            title="Pick a time that suits you."
            text="Choose a treatment, a day and a time. You will get a text to confirm, and a reminder the day before."
            services={[
              { name: 'New patient check-up', duration: '60 min', price: '$59' },
              { name: 'Check-up and clean', duration: '45 min', price: '$89' },
              { name: 'Emergency visit', duration: '30 min', price: '$120' },
              { name: 'Whitening consultation', duration: '20 min', price: 'Free' },
            ]}
            times={['8:30 AM', '9:15 AM', '10:00 AM', '10:45 AM', '11:30 AM', '1:30 PM', '2:15 PM', '3:00 PM', '3:45 PM', '4:30 PM']}
            closedDays={[0]}
            note="Free to cancel up to 24 hours before."
            buttonLabel="Book appointment"
            {...look}
          />
        </div>
        <div id="team" style={anchor}>
          <TeamGrid
            eyebrow="Our team"
            title="Gentle hands, and plenty of patience."
            text="Four dentists, three hygienists and a front desk who will remember your name."
            people={[
              { name: 'Dr. Nadia Rahman', role: 'Principal dentist', team: 'Dentists' },
              { name: 'Dr. Leo Walsh', role: 'Implants and braces', team: 'Dentists' },
              { name: 'Dr. Mei Tanaka', role: "Children's dentist", team: 'Dentists' },
              { name: 'Dr. Sam Okoye', role: 'General dentist', team: 'Dentists' },
              { name: 'Ruth Allen', role: 'Lead hygienist', team: 'Hygienists' },
              { name: 'Jonas Berg', role: 'Hygienist', team: 'Hygienists' },
              { name: 'Carla Diaz', role: 'Practice manager', team: 'Front desk' },
            ]}
            hiringLabel=""
            {...look}
          />
        </div>
        <TestimonialColumns
          eyebrow="Reviews"
          title="Nervous patients, now regulars."
          testimonials={[
            { quote: 'I had not been to a dentist in nine years. Dr. Rahman never once made me feel bad about it.', name: 'Alicia P.', role: 'Google review' },
            { quote: 'My daughter now asks when she can go back. That says it all.', name: 'Ben H.', role: 'Parent' },
            { quote: 'Cracked a tooth on a Sunday, seen at 8:30 on Monday, out by 9.', name: 'Raj M.', role: 'Emergency visit' },
            { quote: 'The price on the plan was the price on the bill. No surprises.', name: 'Erin C.', role: 'Implant patient' },
            { quote: 'Booking online took a minute and the reminders are spot on.', name: 'Tomás L.', role: 'Google review' },
            { quote: 'The aligners were easier than I expected and the results are great.', name: 'Hana W.', role: 'Invisible braces' },
          ]}
          {...look}
        />
        <div id="faq" style={anchor}>
          <FAQStack
            eyebrow="Questions"
            title="Good to know before your visit."
            text="Anything else, give the front desk a call. We are happy to talk it through."
            contactLabel="Call the clinic"
            contactHref="#visit"
            items={[
              {
                question: 'I am nervous about the dentist. Can you help?',
                answer: 'Most of our patients were. Tell us when you book and we will take it slowly, explain each step and agree a stop signal.',
              },
              {
                question: 'Do you take my insurance?',
                answer: 'We work with most major dental plans and send the claim for you. Bring your card to your first visit.',
              },
              {
                question: 'Can I spread the cost of treatment?',
                answer: 'Yes. Treatments over $500 can be paid over 12 months with no interest.',
              },
              {
                question: 'What if I have toothache today?',
                answer: 'Call us at 8am. We keep emergency slots free every morning for exactly this.',
              },
              {
                question: 'From what age should children come?',
                answer: 'From their first tooth, or by their first birthday. Check-ups are free for children under 18.',
              },
            ]}
            {...look}
          />
        </div>
        <div id="visit" style={anchor}>
          <LocationsHours
            eyebrow="Find us"
            title="Two clinics, both easy to park at."
            text="Both clinics have step-free access, free parking and the same team rota, so you can visit either one."
            twelveHour
            locations={[
              {
                name: 'Harbour Street',
                area: 'Old Town',
                address: '22 Harbour Street, Portview',
                phone: '+1 (555) 014 5150',
                email: 'harbour@yourdomain.com',
                hours: ['08:00-18:00', '08:00-18:00', '08:00-20:00', '08:00-18:00', '08:00-17:00', '09:00-13:00', null],
                x: 36,
                y: 60,
                note: 'Free parking behind the clinic.',
              },
              {
                name: 'Northgate',
                area: 'Hillside',
                address: '81 Northgate Road, Portview',
                phone: '+1 (555) 014 5162',
                hours: ['09:00-17:30', '09:00-17:30', '09:00-17:30', '09:00-17:30', '09:00-16:00', '09:00-13:00', null],
                x: 24,
                y: 24,
                note: 'Next to the Northgate bus stop.',
              },
            ]}
            {...look}
          />
        </div>
      </main>
      <WordmarkFooter
        word={brand}
        tagline="Gentle family dentistry in Portview, with prices you know before we start."
        columns={[
          {
            title: 'Treatments',
            links: [
              { label: 'Check-ups', href: '#treatments' },
              { label: 'Whitening', href: '#treatments' },
              { label: 'Invisible braces', href: '#treatments' },
            ],
          },
          {
            title: 'Clinic',
            links: [
              { label: 'Book online', href: '#book' },
              { label: 'Our team', href: '#team' },
              { label: 'Find us', href: '#visit' },
            ],
          },
          { title: 'Follow', links: [{ label: 'Instagram' }, { label: 'Facebook' }, { label: 'Google reviews' }] },
        ]}
        note={`© ${new Date().getFullYear()} ${brand}. All rights reserved.`}
        {...look}
      />
    </div>
  );
}
