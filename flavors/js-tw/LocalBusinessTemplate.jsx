import MorphingNavbar from './MorphingNavbar';
import DepartureBoardHero from './DepartureBoardHero';
import RestaurantMenu from './RestaurantMenu';
import GalleryMasonry from './GalleryMasonry';
import TestimonialColumns from './TestimonialColumns';
import BookingWidget from './BookingWidget';
import FAQStack from './FAQStack';
import ContactSection from './ContactSection';
import WordmarkFooter from './WordmarkFooter';

/**
 * LocalBusinessTemplate — a whole site for a local business, shown as a
 * restaurant, put together from nine CoderGallery sections: navbar, hero,
 * menu, photo gallery, reviews, table booking, FAQ, visit details and
 * footer. Change the words right here, or swap the menu for services to
 * fit a salon, a clinic or a shop. Dark or light theme, one accent colour.
 */

const anchor = { scrollMarginTop: 80 };

export default function LocalBusinessTemplate({
  brand = 'Olive & Ash',
  theme = 'dark', // 'dark' | 'light'
  accent = '#D98E6E',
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
          { label: 'Menu', href: '#menu' },
          { label: 'Gallery', href: '#gallery' },
          { label: 'Book', href: '#book' },
          { label: 'Visit', href: '#visit' },
        ]}
        ctaLabel="Book a table"
        ctaHref="#book"
        signInLabel=""
        scrollContainer={scrollContainer}
        {...look}
      />
      <main>
        <DepartureBoardHero
          lead="Tonight the kitchen is serving"
          words={['LAMB', 'OCTOPUS', 'SOUVLAKI', 'BAKLAVA']}
          board="Tonight"
          status="Open till 10"
          text="A small Greek kitchen on Harbour Street. Charcoal grill, natural wine and a table that is worth the wait."
          primaryLabel="Book a table"
          primaryHref="#book"
          secondaryLabel="See the menu"
          secondaryHref="#menu"
          height={height}
          {...look}
        />
        <div id="menu" style={anchor}>
          <RestaurantMenu buttonHref="#book" {...look} />
        </div>
        <div id="gallery" style={anchor}>
          <GalleryMasonry
            eyebrow="Gallery"
            title="The room, the grill and the plates."
            text="A few pictures from a normal week. Click any picture to see it bigger."
            images={[
              { title: 'Lamb shoulder off the charcoal', category: 'Food', ratio: 1.25 },
              { title: 'The long table by the window', category: 'The room', ratio: 0.8 },
              { title: 'Grilled octopus with fava', category: 'Food', ratio: 1 },
              { title: 'Terrace on a summer night', category: 'Terrace', ratio: 1.3 },
              { title: 'Baklava and Greek coffee', category: 'Food', ratio: 0.85 },
              { title: 'The open kitchen', category: 'The room', ratio: 1.1 },
              { title: 'Natural wine wall', category: 'The room', ratio: 1.35 },
              { title: 'Lanterns over the terrace', category: 'Terrace', ratio: 0.9 },
            ]}
            {...look}
          />
        </div>
        <TestimonialColumns
          eyebrow="Reviews"
          title="What our guests say."
          testimonials={[
            {
              quote: 'The lamb is the best I have had outside Athens. We booked again before we left.',
              name: 'Elena M.',
              role: 'Google review',
            },
            {
              quote: 'Warm, loud in the best way, and the staff remembered our names.',
              name: 'Chris B.',
              role: 'Regular',
            },
            {
              quote: 'Booked a table for eight on the website in a minute. Smooth night.',
              name: 'Aisha R.',
              role: 'Birthday dinner',
            },
            { quote: 'Order the octopus. Then order it again.', name: 'Ben T.', role: 'Food blogger' },
            { quote: 'Lovely terrace and a wine list worth asking about.', name: 'Maya L.', role: 'Google review' },
            { quote: 'Our kids loved it and nobody minded the noise.', name: 'Jon P.', role: 'Family dinner' },
          ]}
          {...look}
        />
        <div id="book" style={anchor}>
          <BookingWidget
            eyebrow="Reservations"
            title="Book a table."
            text="Pick the size of your table, a day and a time. You will get a confirmation straight away."
            services={[
              { name: 'Table for 2', duration: '2 hours' },
              { name: 'Table for 4', duration: '2 hours' },
              { name: 'Table for 6', duration: '2.5 hours' },
              { name: 'Terrace, any size', duration: '2 hours' },
            ]}
            times={['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM']}
            closedDays={[1]}
            note="Closed on Mondays. For groups over eight, call us."
            buttonLabel="Book table"
            {...look}
          />
        </div>
        <FAQStack
          eyebrow="Good to know"
          title="Before you come."
          text="The things people ask us most. Anything else, give us a call."
          contactLabel="Call us"
          contactHref="#visit"
          items={[
            {
              question: 'Do you take walk-ins?',
              answer:
                'Yes, at the bar and on the terrace. Booking is the only way to be sure of a table on Fridays and Saturdays.',
            },
            {
              question: 'Can you cater for allergies?',
              answer:
                'Most dishes can be made without gluten, dairy or nuts. Tell your server and the kitchen will guide you.',
            },
            {
              question: 'Is there parking nearby?',
              answer: 'There is a public car park two minutes away on Quay Road, free after 6pm.',
            },
            {
              question: 'Are children welcome?',
              answer: 'Always. We have high chairs and a smaller menu for children under ten.',
            },
            {
              question: 'Do you host private events?',
              answer: 'The back room seats up to 24. Send us a message below with your date and group size.',
            },
          ]}
          {...look}
        />
        <div id="visit" style={anchor}>
          <ContactSection
            eyebrow="Visit"
            title="Find us on Harbour Street."
            text="Questions, private events or catering? Send us a note and we will reply the same day."
            details={[
              { label: 'Address', value: '14 Harbour Street' },
              { label: 'Hours', value: 'Tue to Sun, 5pm to 10pm' },
              { label: 'Phone', value: '+1 (555) 014 7731', href: 'tel:+15550147731' },
            ]}
            topics={['Reservation', 'Private event', 'Catering', 'Something else']}
            {...look}
          />
        </div>
      </main>
      <WordmarkFooter
        word={brand}
        tagline="Greek kitchen and wine bar on Harbour Street."
        columns={[
          {
            title: 'Eat',
            links: [
              { label: 'Menu', href: '#menu' },
              { label: 'Book a table', href: '#book' },
              { label: 'Gift cards' },
            ],
          },
          {
            title: 'Visit',
            links: [
              { label: 'Find us', href: '#visit' },
              { label: 'Private events', href: '#visit' },
              { label: 'Jobs' },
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
