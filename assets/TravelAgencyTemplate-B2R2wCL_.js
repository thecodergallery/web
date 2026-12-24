var e=`import { useCallback, useEffect, useRef, useState } from 'react';
import './TravelAgencyTemplate.css';

/**
 * TravelAgencyTemplate — a whole site for an independent travel agency, with
 * sections made only for it: a thin top line and a route rail down the left
 * edge whose stops fill in as you scroll (a bottom bar with a slide-up list of
 * stops on phones), a hero of tall destination photos that widen to show the
 * best months, trip length and starting price, beside a Where, When, Who
 * search, trip style filters and trip cards, a day-by-day plan with a drawn
 * route and a day stepper, a 12-month best-time grid, a trip cost builder,
 * the planners, a traveller journal, booking protections in plain words,
 * questions and answers, a step-by-step enquiry with a live summary, and a
 * postcard footer with today's postmark. Change the words and photos right
 * here. Light or dark theme, one accent colour. Zero dependencies.
 *
 * Photos: Unsplash (free under the Unsplash License, no credit needed),
 * loaded from Unsplash's CDN at the size each slot needs. Replace the ids in
 * PHOTO with your own, or swap photo() for your own image URLs.
 * Fonts: Newsreader, Schibsted Grotesk and Spline Sans Mono from Google Fonts
 * (set fonts={false} to load your own).
 */

const PHOTO = {
  kyoto: '1493976040374-85c8e12f0c0e',
  amalfi: '1516483638261-f4dbaf036963',
  patagonia: '1501785888041-af3ef285b470',
  marrakech: '1597212618440-806262de4f6b',
  iceland: '1504829857797-ddff29c27927',
  peru: '1526392060635-9d6019884377',
  kyotoTrip: '1528360983277-13d401cdc186',
  amalfiTrip: '1498503182468-3b51cbb6cb24',
  patagoniaTrip: '1478827387698-1527781a4887',
  marrakechTrip: '1489749798305-4fea3ae63d43',
  icelandTrip: '1476610182048-b716b8518aae',
  peruTrip: '1587595431973-160d0d94add1',
  ines: '1494790108377-be9c29b29330',
  tomas: '1507003211169-0a1dd7228f2d',
  elise: '1438761681033-6461ffad8d80',
  arlo: '1472099645785-5658abf4ff4e',
};

/** One Unsplash photo at a given width (and an optional height for a fixed crop). */
function photo(id, w, h, faces = false) {
  return \`https://images.unsplash.com/photo-\${id}?auto=format&fit=crop\${faces ? '&crop=faces' : ''}&q=76&w=\${w}\${h ? \`&h=\${h}\` : ''}\`;
}

const PHONE = '+1 (604) 555-0176';
const TEL = \`tel:\${PHONE.replace(/[^+\\d]/g, '')}\`;
const ZONE = 'America/Vancouver';
const ADDRESS = ['12 Chart House Lane', 'Gastown, Vancouver', 'BC V6B 1A1, Canada'];

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const MON = MONTHS.map((m) => m.slice(0, 3));

const STOPS = [
  { id: 'md-top', label: 'Start' },
  { id: 'md-trips', label: 'Trips' },
  { id: 'md-plan', label: 'Day by day' },
  { id: 'md-when', label: 'When to go' },
  { id: 'md-cost', label: 'Cost' },
  { id: 'md-planners', label: 'Planners' },
  { id: 'md-journal', label: 'Journal' },
  { id: 'md-questions', label: 'Questions' },
  { id: 'md-enquire', label: 'Enquire' },
];

const DESTINATIONS = [
  {
    id: 'kyoto',
    place: 'Kyoto',
    country: 'Japan',
    photo: PHOTO.kyoto,
    coords: '35.01° N · 135.77° E',
    season: [0, 1, 2, 2, 1, 0, 0, 0, 1, 2, 2, 1],
  },
  {
    id: 'amalfi',
    place: 'Amalfi Coast',
    country: 'Italy',
    photo: PHOTO.amalfi,
    coords: '40.63° N · 14.60° E',
    season: [0, 0, 1, 2, 2, 1, 0, 0, 2, 2, 1, 0],
  },
  {
    id: 'patagonia',
    place: 'Patagonia',
    country: 'Chile',
    photo: PHOTO.patagonia,
    coords: '50.94° S · 73.41° W',
    season: [2, 2, 2, 1, 0, 0, 0, 0, 0, 1, 2, 2],
  },
  {
    id: 'marrakech',
    place: 'Marrakech & Atlas',
    country: 'Morocco',
    photo: PHOTO.marrakech,
    coords: '31.63° N · 7.99° W',
    season: [1, 1, 2, 2, 1, 0, 0, 0, 1, 2, 2, 1],
  },
  {
    id: 'iceland',
    place: 'Ring Road',
    country: 'Iceland',
    photo: PHOTO.iceland,
    coords: '64.96° N · 19.02° W',
    season: [1, 1, 1, 0, 1, 2, 2, 2, 1, 0, 0, 1],
  },
  {
    id: 'peru',
    place: 'Sacred Valley',
    country: 'Peru',
    photo: PHOTO.peru,
    coords: '13.33° S · 72.08° W',
    season: [0, 0, 0, 1, 2, 2, 2, 2, 2, 1, 0, 0],
  },
];

const TRIP_STYLES = [
  { key: 'all', label: 'All trips' },
  { key: 'slow', label: 'Slow & easy' },
  { key: 'wild', label: 'Wild places' },
  { key: 'food', label: 'Food & wine' },
  { key: 'culture', label: 'Culture' },
  { key: 'family', label: 'With children' },
];

const TRIPS = [
  {
    id: 'kyoto-slow',
    dest: 'kyoto',
    title: 'Temples, tea and the old roads',
    styles: ['slow', 'culture', 'food'],
    days: 10,
    from: 5240,
    pace: 'Easy',
    photo: PHOTO.kyotoTrip,
    summary:
      'Tokyo to Kyoto by rail, two nights in a mountain inn on the Kumano Kodo, and a morning with a tea master.',
    route: [
      ['Tokyo', 86, 24],
      ['Hakone', 70, 38],
      ['Kyoto', 46, 44],
      ['Kumano', 40, 86],
      ['Nara', 60, 64],
      ['Osaka', 20, 58],
    ],
    plan: [
      {
        days: '1–2',
        stop: 0,
        title: 'Arrive in Tokyo',
        text: 'A driver meets you off the plane. Your first evening is a walk through Yanaka with a local writer.',
        stay: 'Hotel in Ueno Park',
      },
      {
        days: '3',
        stop: 1,
        title: 'Lake Ashi and the hot springs',
        text: 'The slow train into the hills, a cedar-lined path to the shrine and an evening in your own onsen.',
        stay: 'Ryokan above the lake',
      },
      {
        days: '4–6',
        stop: 2,
        title: 'Three unhurried days in Kyoto',
        text: 'Gardens before the crowds, a tea ceremony in a private house and a night out in Pontocho.',
        stay: 'Machiya townhouse',
      },
      {
        days: '7–8',
        stop: 3,
        title: 'Walking the Kumano Kodo',
        text: 'Two half-day stages of the old pilgrim road. Your bags go ahead to the next inn.',
        stay: 'Family-run minshuku',
      },
      {
        days: '9',
        stop: 4,
        title: 'Deer park and the great hall',
        text: 'Nara early, then lunch with a sake brewer whose family has made it for nine generations.',
        stay: 'Kyoto townhouse',
      },
      {
        days: '10',
        stop: 5,
        title: 'Home from Osaka',
        text: 'A late check-out and a car to Kansai airport, timed to your flight.',
        stay: 'Flight home',
      },
    ],
  },
  {
    id: 'amalfi-food',
    dest: 'amalfi',
    title: 'Lemon groves and long lunches',
    styles: ['food', 'slow', 'family'],
    days: 8,
    from: 4380,
    pace: 'Easy',
    photo: PHOTO.amalfiTrip,
    summary: 'Naples, the coast road and Capri by boat, with a cooking class in a farmhouse above Ravello.',
    route: [
      ['Naples', 30, 26],
      ['Pompeii', 48, 40],
      ['Sorrento', 40, 58],
      ['Capri', 26, 78],
      ['Ravello', 66, 60],
      ['Positano', 54, 72],
    ],
    plan: [
      {
        days: '1',
        stop: 0,
        title: 'Pizza in Naples',
        text: 'Land, check in and eat at a family pizzeria your planner has known for fifteen years.',
        stay: 'Palazzo near the old port',
      },
      {
        days: '2',
        stop: 1,
        title: 'Pompeii with an archaeologist',
        text: 'A small-group walk with someone who digs there, then on to the coast by car.',
        stay: 'Villa in Sorrento',
      },
      {
        days: '3–4',
        stop: 2,
        title: 'Sorrento, slowly',
        text: 'Mornings free. One afternoon at a lemon farm, picking and pressing your own limoncello.',
        stay: 'Villa in Sorrento',
      },
      {
        days: '5',
        stop: 3,
        title: 'Capri by private boat',
        text: 'Round the island at your pace, a swim at the green grotto and lunch on the harbour.',
        stay: 'Villa in Sorrento',
      },
      {
        days: '6–7',
        stop: 4,
        title: 'Cooking above Ravello',
        text: 'Market in the morning, a kitchen on a terrace by noon, and the gardens of Villa Cimbrone.',
        stay: 'Farmhouse inn',
      },
      {
        days: '8',
        stop: 5,
        title: 'Positano and home',
        text: 'A last coffee on the beach, then a driver to Naples for your flight.',
        stay: 'Flight home',
      },
    ],
  },
  {
    id: 'patagonia-wild',
    dest: 'patagonia',
    title: 'Towers, ice fields and the wind',
    styles: ['wild'],
    days: 11,
    from: 6890,
    pace: 'Active',
    photo: PHOTO.patagoniaTrip,
    summary:
      'Torres del Paine on foot with a naturalist guide, then the ice fields by boat and a night at an estancia.',
    route: [
      ['Santiago', 40, 14],
      ['Punta Arenas', 58, 82],
      ['Puerto Natales', 46, 66],
      ['Torres del Paine', 34, 52],
      ['Grey Glacier', 22, 46],
      ['Estancia', 62, 58],
    ],
    plan: [
      {
        days: '1',
        stop: 0,
        title: 'Santiago',
        text: 'A gentle first day: the market, a wine bar in Lastarria and an early night.',
        stay: 'Townhouse hotel',
      },
      {
        days: '2',
        stop: 1,
        title: 'Fly to the south',
        text: 'Three hours to the end of the continent, then a drive along the Strait of Magellan.',
        stay: 'Harbour hotel',
      },
      {
        days: '3',
        stop: 2,
        title: 'Puerto Natales',
        text: 'Gear check with your guide and a short walk to stretch your legs above the fjord.',
        stay: 'Lodge on the water',
      },
      {
        days: '4–7',
        stop: 3,
        title: 'Inside Torres del Paine',
        text: 'Four days of walks chosen to the weather, from the base of the towers to the French Valley.',
        stay: 'Park lodge',
      },
      {
        days: '8–9',
        stop: 4,
        title: 'Grey Glacier by boat',
        text: 'Cross the lake to the ice face, then kayak among the bergs if the wind allows.',
        stay: 'Park lodge',
      },
      {
        days: '10–11',
        stop: 5,
        title: 'An estancia, then home',
        text: 'Ride with the gauchos, lamb on the fire, and a transfer to your flight.',
        stay: 'Working ranch',
      },
    ],
  },
  {
    id: 'marrakech-culture',
    dest: 'marrakech',
    title: 'Riads, souks and the High Atlas',
    styles: ['culture', 'food', 'family'],
    days: 7,
    from: 2960,
    pace: 'Steady',
    photo: PHOTO.marrakechTrip,
    summary: 'The medina with a historian, two nights in a Berber valley, and the desert at Agafay under the stars.',
    route: [
      ['Marrakech', 44, 30],
      ['Ourika', 58, 52],
      ['Imlil', 46, 70],
      ['Agafay', 26, 48],
      ['Essaouira', 12, 22],
    ],
    plan: [
      {
        days: '1–2',
        stop: 0,
        title: 'Into the medina',
        text: 'A historian takes you through the souks, then dinner on a rooftop as the call to prayer starts.',
        stay: 'Riad off the main square',
      },
      {
        days: '3',
        stop: 1,
        title: 'The Ourika valley',
        text: 'Saffron fields and a lunch of tagine in a village house, cooked with the family.',
        stay: 'Mountain guesthouse',
      },
      {
        days: '4',
        stop: 2,
        title: 'Walk the High Atlas',
        text: 'A half-day trail with a mule for the bags and views of Toubkal if the sky is clear.',
        stay: 'Kasbah in Imlil',
      },
      {
        days: '5',
        stop: 3,
        title: 'Agafay at night',
        text: 'The stone desert an hour from the city. Camels, a fire and more stars than you expect.',
        stay: 'Desert camp',
      },
      {
        days: '6–7',
        stop: 4,
        title: 'Essaouira and home',
        text: 'Sea air, the fish market and a slow afternoon on the ramparts before your flight.',
        stay: 'Seafront riad',
      },
    ],
  },
  {
    id: 'iceland-wild',
    dest: 'iceland',
    title: 'The Ring Road, at your own pace',
    styles: ['wild', 'family'],
    days: 9,
    from: 4720,
    pace: 'Steady',
    photo: PHOTO.icelandTrip,
    summary: 'A self-drive loop with a planner on call, glacier walks, black beaches and two nights in the north.',
    route: [
      ['Reykjavík', 22, 58],
      ['Golden Circle', 34, 50],
      ['Vík', 46, 82],
      ['Jökulsárlón', 70, 74],
      ['Mývatn', 64, 26],
      ['Snæfellsnes', 12, 40],
    ],
    plan: [
      {
        days: '1',
        stop: 0,
        title: 'Reykjavík',
        text: 'Collect your car at the airport, then a soak in a geothermal lagoon on the way into town.',
        stay: 'Harbour apartment',
      },
      {
        days: '2',
        stop: 1,
        title: 'The Golden Circle',
        text: 'Geysers, the rift valley and a waterfall, timed to miss the coaches.',
        stay: 'Farm hotel',
      },
      {
        days: '3–4',
        stop: 2,
        title: 'The south coast',
        text: 'Black sand at Reynisfjara and a guided walk on a glacier tongue, crampons supplied.',
        stay: 'Guesthouse in Vík',
      },
      {
        days: '5',
        stop: 3,
        title: 'The ice lagoon',
        text: 'Icebergs drift past to the sea. A boat trip if you want one, or just a flask and a bench.',
        stay: 'Lodge by the lagoon',
      },
      {
        days: '6–7',
        stop: 4,
        title: 'Two days in the north',
        text: 'Lava fields, hot pools and a whale boat out of Húsavík.',
        stay: 'Lakeside hotel',
      },
      {
        days: '8–9',
        stop: 5,
        title: 'Snæfellsnes and home',
        text: 'The peninsula on the way back, then a last night in town before your flight.',
        stay: 'Harbour apartment',
      },
    ],
  },
  {
    id: 'peru-culture',
    dest: 'peru',
    title: 'Machu Picchu, the long way round',
    styles: ['culture', 'wild'],
    days: 12,
    from: 5980,
    pace: 'Active',
    photo: PHOTO.peruTrip,
    summary: 'Lima for the food, a slow climb to altitude in the Sacred Valley, and Machu Picchu at first light.',
    route: [
      ['Lima', 14, 40],
      ['Cusco', 62, 62],
      ['Pisac', 70, 48],
      ['Ollantaytambo', 52, 42],
      ['Machu Picchu', 40, 30],
      ['Lake Titicaca', 84, 84],
    ],
    plan: [
      {
        days: '1–2',
        stop: 0,
        title: 'Lima, for the food',
        text: 'A market tour and ceviche with a chef, then a quiet evening by the cliffs in Barranco.',
        stay: 'Hotel in Barranco',
      },
      {
        days: '3–4',
        stop: 1,
        title: 'Cusco, slowly',
        text: 'Two easy days to get used to the altitude, with a walk through San Blas.',
        stay: 'Colonial house hotel',
      },
      {
        days: '5',
        stop: 2,
        title: 'Pisac market',
        text: 'Weavers, terraces and a lunch of corn and trout from the river.',
        stay: 'Valley hacienda',
      },
      {
        days: '6–7',
        stop: 3,
        title: 'Ollantaytambo',
        text: 'A living Inca town. Walk the terraces with a guide, then a free day to rest.',
        stay: 'Valley hacienda',
      },
      {
        days: '8–9',
        stop: 4,
        title: 'Machu Picchu at first light',
        text: 'The train into the cloud forest and an early entry before the day visitors arrive.',
        stay: 'Lodge in Aguas Calientes',
      },
      {
        days: '10–12',
        stop: 5,
        title: 'Lake Titicaca and home',
        text: 'The floating islands, a night with a family on Taquile, then a flight via Lima.',
        stay: 'Lakeside lodge',
      },
    ],
  },
];

const LEVELS = [
  { key: 'comfort', label: 'Comfort', note: 'Well-run hotels in good spots', factor: 1 },
  { key: 'boutique', label: 'Boutique', note: 'Small places with character', factor: 1.28 },
  { key: 'signature', label: 'Signature', note: 'The best room in the best house', factor: 1.7 },
];

const EXTRAS = [
  { key: 'transfers', label: 'Private transfers throughout', price: 340, per: 'group' },
  { key: 'guide', label: 'A private guide on walking days', price: 420, per: 'group' },
  { key: 'class', label: 'A cooking or craft class', price: 140, per: 'person' },
  { key: 'flights', label: 'We book your flights too', price: 0, per: 'group' },
];

const PLANNERS = [
  {
    key: 'ines',
    name: 'Inês Carvalho',
    role: 'Southern Europe and Morocco',
    base: 'Lisbon',
    years: 14,
    countries: 52,
    langs: 'Portuguese, Italian, French',
    photo: PHOTO.ines,
    line: 'Knows which terrace in Ravello is quiet at lunch, and why.',
  },
  {
    key: 'tomas',
    name: 'Tomás Reyes',
    role: 'South America',
    base: 'Vancouver',
    years: 11,
    countries: 31,
    langs: 'Spanish, Quechua basics',
    photo: PHOTO.tomas,
    line: 'Has walked the Paine circuit nine times, in every kind of weather.',
  },
  {
    key: 'elise',
    name: 'Elise Moreau',
    role: 'Japan and East Asia',
    base: 'Vancouver',
    years: 9,
    countries: 27,
    langs: 'Japanese, French',
    photo: PHOTO.elise,
    line: 'Lived in Kyoto for four years. Still gets letters from her landlady.',
  },
  {
    key: 'arlo',
    name: 'Arlo Brennan',
    role: 'The far north',
    base: 'Reykjavík',
    years: 7,
    countries: 23,
    langs: 'Icelandic, Norwegian',
    photo: PHOTO.arlo,
    line: 'Plans every route around the weather, and will call you if it turns.',
  },
];

const JOURNAL = [
  {
    trip: 'Temples, tea and the old roads',
    when: 'November 2026',
    name: 'Hannah & Theo',
    from: 'Toronto',
    rating: 5,
    text: 'We asked for slow and Elise took us at our word. The two nights on the Kumano Kodo were the best of our marriage, and the inn kept our boots dry by the fire without being asked. Every train was waiting where the plan said it would be.',
  },
  {
    trip: 'Lemon groves and long lunches',
    when: 'September 2026',
    name: 'The Okafor family',
    from: 'Calgary',
    rating: 5,
    text: 'Travelling with three children under ten is usually a project. This felt like a holiday. The boat day on Capri had a swim stop for the kids every hour, and the cooking class let them make their own pasta and eat all of it.',
  },
  {
    trip: 'Towers, ice fields and the wind',
    when: 'February 2026',
    name: 'Marcus Lee',
    from: 'Seattle',
    rating: 5,
    text: 'The wind on day five closed the pass. By breakfast Tomás had a new route, a new lodge and a boat to the glacier booked instead. I only found out how much he had moved when I read the updated plan on my phone.',
  },
  {
    trip: 'Riads, souks and the High Atlas',
    when: 'April 2026',
    name: 'Sofia Brandt',
    from: 'Victoria',
    rating: 4,
    text: 'The historian in the medina was worth the trip on his own. The desert camp was colder than I expected in April, so pack a jumper, but the blankets were thick and the dinner was the best I had in Morocco.',
  },
  {
    trip: 'The Ring Road, at your own pace',
    when: 'July 2026',
    name: 'Ellie & Sam',
    from: 'Portland',
    rating: 5,
    text: 'We drove it ourselves, but never felt alone. A text every morning with the weather and the road, and a call the one day a bridge closed. The farm hotel on night two had lamb soup we still talk about.',
  },
];

const PROMISES = [
  {
    title: 'Your money is held safely',
    text: 'Everything you pay sits in a client trust account until your trip starts, so it is never used to run the business.',
  },
  {
    title: 'A person to call, day or night',
    text: 'Your planner, or one of the team, answers within ten minutes, wherever you are and whatever the time at home.',
  },
  {
    title: 'Free changes up to 60 days out',
    text: 'Move dates, swap a hotel or add a night with no fee from us. You only pay any difference in price.',
  },
  {
    title: 'Rail first, where it works',
    text: 'We route by train before we route by plane, and we tell you the carbon of every flight we book.',
  },
];

const FAQ = [
  {
    q: 'How far ahead should we plan?',
    a: 'Six to nine months for peak seasons like cherry blossom in Japan or summer in Italy. Three months is often enough the rest of the year, and we have planned good trips in three weeks.',
  },
  {
    q: 'Do you book flights?',
    a: 'Yes, if you want us to. We will find the best routing and seats and add them to your plan. Many travellers use their own points, and we work around those too.',
  },
  {
    q: 'Are these trips fixed?',
    a: 'No. Every trip on this page is a starting point. Your planner changes the order, the pace and the places to fit you, and the price moves with it.',
  },
  {
    q: 'What does the deposit cover?',
    a: 'The deposit holds your rooms and guides. It is 20% of the trip price, and the balance is due 60 days before you travel.',
  },
  {
    q: 'What if something goes wrong while we are away?',
    a: 'You call one number. Your planner, or whoever is on duty, fixes it from our end: a new room, a new driver, a new route. You do not need to call anyone else.',
  },
  {
    q: 'Do you plan honeymoons and big birthdays?',
    a: 'Often. Tell us what the trip is for and we will plan around it, from a quiet table on the night itself to a private guide for the whole family.',
  },
];

const BUDGETS = [
  { key: 'b1', label: 'Under 3,000' },
  { key: 'b2', label: '3,000 to 5,000' },
  { key: 'b3', label: '5,000 to 8,000' },
  { key: 'b4', label: 'Over 8,000' },
];

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Schibsted+Grotesk:wght@400;500;600&family=Spline+Sans+Mono:wght@400;500&display=swap';

function useFonts(on) {
  useEffect(() => {
    if (!on || document.querySelector(\`link[href="\${FONTS_URL}"]\`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }, [on]);
}

function luminance(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const n = parseInt(m[1] ?? '', 16);
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
}

/** Pick whichever of near-black ink and white reads better on the accent. */
function textOn(hex) {
  const l = luminance(hex);
  if (l === null) return '#ffffff';
  const ink = 0.0094;
  return (l + 0.05) / (ink + 0.05) >= 1.05 / (l + 0.05) ? '#121618' : '#ffffff';
}

/** "a", "a and b", "a, b and c" */
function listJoin(items) {
  const list = items.filter(Boolean);
  return list.length < 2 ? (list[0] ?? '') : \`\${list.slice(0, -1).join(', ')} and \${list[list.length - 1]}\`;
}

function group(n) {
  return Math.round(n).toLocaleString('en-US');
}

/** Today's date in the agency's own time zone, known only once the page runs. */
function useToday() {
  const [today, setToday] = useState(null);
  useEffect(() => {
    const read = () => {
      const parts = new Intl.DateTimeFormat('en-US', {
        day: '2-digit',
        month: 'numeric',
        year: 'numeric',
        timeZone: ZONE,
      }).formatToParts(new Date());
      const get = (t) => parts.find((p) => p.type === t)?.value ?? '';
      const month0 = Number(get('month')) - 1;
      setToday({ day: get('day'), month: MON[month0]?.toUpperCase() ?? '', year: get('year'), month0 });
    };
    const first = requestAnimationFrame(read);
    const id = window.setInterval(read, 60000);
    return () => {
      cancelAnimationFrame(first);
      window.clearInterval(id);
    };
  }, []);
  return today;
}

function useReveal(root, scrollContainer) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      items.forEach((i) => i.setAttribute('data-shown', ''));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-shown', '');
            io.unobserve(e.target);
          }
        });
      },
      { root: scrollContainer?.current ?? null, threshold: 0.08 },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [root, scrollContainer]);
}

/**
 * Tracks which stop on the route rail you are at. Sets --md-progress (0 to 1)
 * and --md-view (the visible height in px) on the root, and reports the stop.
 */
function useRoute(root, scrollContainer, onStop) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const target = scrollContainer?.current ?? window;
    const sections = STOPS.map((s) => el.querySelector(\`#\${s.id}\`));
    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const box = target instanceof HTMLElement ? target.getBoundingClientRect() : null;
      const top = box ? box.top : 0;
      const height = box ? box.height : window.innerHeight;
      const scrollTop = target instanceof HTMLElement ? target.scrollTop : window.scrollY;
      const scrollMax =
        target instanceof HTMLElement
          ? target.scrollHeight - target.clientHeight
          : document.documentElement.scrollHeight - window.innerHeight;
      el.style.setProperty('--md-view', \`\${Math.round(height)}px\`);
      el.style.setProperty(
        '--md-progress',
        scrollMax > 0 ? Math.min(1, Math.max(0, scrollTop / scrollMax)).toFixed(4) : '0',
      );
      let stop = 0;
      sections.forEach((s, i) => {
        if (s && s.getBoundingClientRect().top - top <= height * 0.4) stop = i;
      });
      if (scrollMax > 0 && scrollTop >= scrollMax - 2) stop = STOPS.length - 1;
      if (stop !== last) {
        last = stop;
        onStop(stop);
      }
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    target.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      target.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [root, scrollContainer, onStop]);
}

/** Roving focus for a row of buttons: arrows, Home and End move and pick. */
function roving(e, i, n, pick, refs, vertical = false) {
  let to = -1;
  // A vertical list lies on its side on a phone, so it takes both pairs of arrows.
  const next = e.key === 'ArrowRight' || (vertical && e.key === 'ArrowDown');
  const prev = e.key === 'ArrowLeft' || (vertical && e.key === 'ArrowUp');
  if (next) to = (i + 1) % n;
  else if (prev) to = (i - 1 + n) % n;
  else if (e.key === 'Home') to = 0;
  else if (e.key === 'End') to = n - 1;
  if (to < 0) return;
  e.preventDefault();
  pick(to);
  refs[to]?.focus();
}

/** The agency's mark: a meridian line through a circle. */
function Mark({ size = 22 }) {
  return (
    <svg className="travel-template__mark" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 1.75v20.5M12 1.75c-3.2 3-4.6 6.4-4.6 10.25S8.8 19.25 12 22.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

function Arrow({ dir = 'right' }) {
  const rotate = { right: 0, down: 90, left: 180, up: 270 }[dir];
  return (
    <svg
      className="travel-template__arrow"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      aria-hidden="true"
      style={{ transform: \`rotate(\${rotate}deg)\` }}
    >
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

function PaceBars({ pace }) {
  const n = pace === 'Easy' ? 1 : pace === 'Steady' ? 2 : 3;
  return (
    <span className="travel-template__pace">
      <span className="travel-template__pace-bars" aria-hidden="true">
        {[1, 2, 3].map((i) => (
          <i key={i} data-on={i <= n || undefined} />
        ))}
      </span>
      {pace} pace
    </span>
  );
}

function Stars({ value }) {
  return (
    <span className="travel-template__stars" role="img" aria-label={\`\${value} out of 5\`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" data-on={i <= value || undefined}>
          <path d="M6 .8l1.6 3.4 3.7.4-2.8 2.5.8 3.7L6 8.9 2.7 10.8l.8-3.7L.7 4.6l3.7-.4z" />
        </svg>
      ))}
    </span>
  );
}

/** The day-by-day route, drawn as a line through numbered stops on a chart grid. */
function RouteMap({ trip, at }) {
  const stopIndex = trip.plan[at]?.stop ?? 0;
  const points = trip.route.map(([, x, y]) => \`\${x},\${y}\`).join(' ');
  // How far along the line the current stop is, by distance.
  const lens = [0];
  for (let i = 1; i < trip.route.length; i++) {
    const [, x1, y1] = trip.route[i - 1];
    const [, x2, y2] = trip.route[i];
    lens.push((lens[i - 1] ?? 0) + Math.hypot(x2 - x1, y2 - y1));
  }
  const total = lens[lens.length - 1] || 1;
  const progress = (lens[stopIndex] ?? 0) / total;
  return (
    <svg
      className="travel-template__map"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={\`Route map. Now at \${trip.route[stopIndex]?.[0]}, stop \${stopIndex + 1} of \${trip.route.length}.\`}
    >
      <g className="travel-template__map-grid" aria-hidden="true">
        {[10, 30, 50, 70, 90].map((v) => (
          <g key={v}>
            <line x1={v} y1="2" x2={v} y2="98" />
            <line x1="2" y1={v} x2="98" y2={v} />
          </g>
        ))}
      </g>
      <polyline className="travel-template__map-line" points={points} />
      <polyline
        className="travel-template__map-done"
        points={points}
        pathLength={1}
        style={{ strokeDashoffset: 1 - progress }}
      />
      {trip.route.map(([name, x, y], i) => (
        <g
          key={name}
          className="travel-template__map-stop"
          data-state={i < stopIndex ? 'done' : i === stopIndex ? 'now' : undefined}
          transform={\`translate(\${x} \${y})\`}
        >
          <circle r={i === stopIndex ? 2.6 : 1.7} />
          <text x={x > 70 ? -3.6 : 3.6} y="1.2" textAnchor={x > 70 ? 'end' : 'start'}>
            {String(i + 1).padStart(2, '0')} {name}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Reads the typed fields of a form: the field name (or its label) and its value. Choices made with buttons are added by the page. */
function readForm(form) {
  const values = {};
  for (const el of Array.from(form?.elements ?? [])) {
    if (!(el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement))
      continue;
    // Sliders and unnamed lists hold the page's own numbers and keys. The page adds the readable value itself.
    if (el.type === 'range' || (el instanceof HTMLSelectElement && !el.name)) continue;
    if (el.type === 'radio' || (el instanceof HTMLInputElement && el.type === 'checkbox' && !el.checked)) continue;
    const key =
      el.name ||
      (el.type === 'email'
        ? 'email'
        : (el.labels?.[0]?.querySelector('span')?.textContent ?? el.labels?.[0]?.textContent ?? el.id).trim());
    if (key) values[key] = el.value;
  }
  return values;
}

/** @param {Record<string, any>} props */
export default function TravelAgencyTemplate({
  brand = 'Meridian',
  email = '',
  theme = 'light',
  accent = '#1E6B66',
  decoration = 'default',
  currency = '$',
  fonts = true,
  scrollContainer = undefined,
  onSubmit,
  className = '',
}) {
  const handle = brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'brand';
  const EMAIL = email || \`plan@\${handle}.example\`;
  const root = useRef(null);
  // Forms go to onSubmit. Without it the page says that nothing was sent instead of pretending.
  const [notice, setNotice] = useState('');
  const sending = useRef(false);
  const deliver = async (name, form, chosen, done) => {
    if (sending.current) return;
    const place = form?.parentElement;
    const values = { ...readForm(form), ...chosen };
    setNotice('');
    if (onSubmit) {
      sending.current = true;
      try {
        await onSubmit(name, values);
      } catch {
        setNotice('That did not go through. Please try again.');
        return;
      } finally {
        sending.current = false;
      }
    } else setNotice('Demo form: nothing was sent. Connect it with the onSubmit prop.');
    done();
    // The form is often replaced by its answer. Move focus there, so keyboard users keep their place.
    window.setTimeout(() => {
      const answer = place?.querySelector('[role="status"]');
      if (!answer) return;
      const box = answer.getBoundingClientRect();
      if (box.top < 60 || box.bottom > window.innerHeight)
        answer.scrollIntoView({ block: 'center', behavior: 'instant' });
      if (document.activeElement && document.activeElement !== document.body) return;
      answer.tabIndex = -1;
      answer.style.outline = 'none';
      answer.focus({ preventScroll: true });
    }, 80);
  };

  const panelRefs = useRef([]);
  const dayRefs = useRef([]);
  const monthRefs = useRef([]);
  const entryRefs = useRef([]);
  const drawerButton = useRef(null);
  const drawerFirst = useRef(null);

  const [stop, setStop] = useState(0);
  const [drawer, setDrawer] = useState(false);
  const [dest, setDest] = useState(0);
  const [where, setWhere] = useState('any');
  const [whenMonth, setWhenMonth] = useState('any');
  const [who, setWho] = useState('2');
  const [style, setStyle] = useState('all');
  const [destFilter, setDestFilter] = useState('any');
  const [tripId, setTripId] = useState('kyoto-slow');
  const [day, setDay] = useState(0);
  const [month, setMonth] = useState(3);
  const [costTrip, setCostTrip] = useState('amalfi-food');
  const [people, setPeople] = useState(2);
  const [level, setLevel] = useState('boutique');
  const [extras, setExtras] = useState(['transfers']);
  const [entry, setEntry] = useState(0);
  const [faq, setFaq] = useState(0);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    dests: [],
    month: 'Flexible',
    nights: 10,
    adults: 2,
    children: 0,
    budget: 'b2',
    planner: 'any',
    name: '',
    email: '',
    note: '',
  });
  const [sent, setSent] = useState('');
  const [formError, setFormError] = useState('');
  const [posted, setPosted] = useState(false);
  const [postNote, setPostNote] = useState('');
  const today = useToday();

  useFonts(fonts);
  useReveal(root, scrollContainer);
  const onStop = useCallback((i) => setStop(i), []);
  useRoute(root, scrollContainer, onStop);

  // Start the best-time grid on this month once the page knows the date.
  const seeded = useRef(false);
  useEffect(() => {
    if (today && !seeded.current) {
      seeded.current = true;
      setMonth(today.month0);
    }
  }, [today]);

  // Close the stops drawer with Escape and send focus back to its button.
  useEffect(() => {
    if (!drawer) return;
    drawerFirst.current?.focus();
    const key = (e) => {
      if (e.key === 'Escape') {
        setDrawer(false);
        drawerButton.current?.focus();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [drawer]);

  const goTo = (id) => {
    setDrawer(false);
    const el = root.current?.querySelector(\`#\${id}\`);
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  };

  const money = (n) => \`\${currency}\${group(n)}\`;
  const trip = TRIPS.find((t) => t.id === tripId) ?? TRIPS[0];
  const plan = trip.plan[day] ?? trip.plan[0];
  const shownTrips = TRIPS.filter(
    (t) => (style === 'all' || t.styles.includes(style)) && (destFilter === 'any' || t.dest === destFilter),
  );
  const searchCount = TRIPS.filter(
    (t) =>
      (where === 'any' || t.dest === where) &&
      (whenMonth === 'any' || (DESTINATIONS.find((d) => d.id === t.dest)?.season[Number(whenMonth)] ?? 0) > 0),
  ).length;

  const pickTrip = (id, scroll = true) => {
    setTripId(id);
    setDay(0);
    if (scroll) goTo('md-plan');
  };

  const search = (e) => {
    e.preventDefault();
    setDestFilter(where);
    setStyle('all');
    const n = Number(who);
    setForm((f) => ({
      ...f,
      dests: where === 'any' ? f.dests : [where],
      month: whenMonth === 'any' ? f.month : (MONTHS[Number(whenMonth)] ?? f.month),
      adults: Math.max(1, Math.min(n, 8)),
    }));
    if (whenMonth !== 'any') setMonth(Number(whenMonth));
    goTo('md-trips');
  };

  // Trip cost: per person at the chosen level, more for one traveller, plus extras.
  const costT = TRIPS.find((t) => t.id === costTrip) ?? TRIPS[0];
  const lvl = LEVELS.find((l) => l.key === level) ?? LEVELS[0];
  const perPerson = Math.round(costT.from * lvl.factor * (people === 1 ? 1.35 : 1));
  const extrasTotal = EXTRAS.filter((x) => extras.includes(x.key)).reduce(
    (sum, x) => sum + (x.per === 'person' ? x.price * people : x.price),
    0,
  );
  const tripTotal = perPerson * people + extrasTotal;
  const deposit = tripTotal * 0.2;

  const priceTrip = (id) => {
    setCostTrip(id);
    goTo('md-cost');
  };

  const planWith = (key) => {
    setForm((f) => ({ ...f, planner: key }));
    setStep(4);
    setSent('');
    goTo('md-enquire');
  };

  const toggleDest = (id) =>
    setForm((f) => ({ ...f, dests: f.dests.includes(id) ? f.dests.filter((d) => d !== id) : [...f.dests, id] }));
  const budgetLabel = BUDGETS.find((b) => b.key === form.budget)?.label ?? '';
  const plannerName =
    form.planner === 'any' ? 'First free planner' : (PLANNERS.find((p) => p.key === form.planner)?.name ?? '');
  const destNames = form.dests.length
    ? listJoin(form.dests.map((d) => DESTINATIONS.find((x) => x.id === d)?.place))
    : 'Not sure yet';
  const stepNames = ['Where', 'When', 'Who', 'Budget', 'You'];

  const submit = (e) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
      return;
    }
    if (!form.name.trim()) {
      setFormError('Add your name so your planner knows who to write to.');
      return;
    }
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(form.email.trim())) {
      setFormError('Add an email address we can reply to, like name@example.com.');
      return;
    }
    setFormError('');
    const ref = \`MRD-\${String(1000 + ((form.name.length * 97 + form.email.length * 31 + form.nights * 7) % 9000)).padStart(4, '0')}\`;
    const text = \`Thank you, \${form.name.trim().split(' ')[0]}. Your enquiry \${ref} is with \${form.planner === 'any' ? 'the team' : plannerName}, who will write to you within one working day.\`;
    const chosen = {
      name: form.name.trim(),
      email: form.email.trim(),
      note: form.note,
      destinations: destNames,
      month: form.month,
      nights: String(form.nights),
      adults: String(form.adults),
      children: String(form.children),
      budget: budgetLabel,
      planner: plannerName,
      reference: ref,
    };
    // Every step is kept in state, so nothing is read from the last step's fields.
    void deliver('enquiry', e.currentTarget, chosen, () => setSent(text));
  };

  const post = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const mail = String(data.get('from') ?? '').trim();
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(mail)) {
      setPostNote('Add your email address so we can write back.');
      return;
    }
    void deliver('postcard', e.currentTarget, {}, () => {
      setPosted(true);
      setPostNote('Your postcard is on its way. A planner will reply from the desk today.');
    });
  };

  const style2 = {
    ['--md-accent']: \`var(--cg-accent, \${accent})\`,
    ['--md-on-accent']: \`var(--cg-on-accent, \${textOn(accent)})\`,
    ['--cg-decoration']: decoration === 'none' ? 'none' : undefined,
  };

  const d = DESTINATIONS[dest];
  const destTrip = TRIPS.find((t) => t.dest === d.id);
  const bestMonths = d.season.map((v, i) => (v === 2 ? MON[i] : '')).filter(Boolean);
  const entryNow = JOURNAL[entry];
  const year = today?.year ?? '2026';

  return (
    <div ref={root} className={\`travel-template \${className}\`} data-theme={theme} style={style2}>
      {/* ── Route rail (desktop navigation) ─────────────────── */}
      <aside className="travel-template__rail">
        <div className="travel-template__rail-inner">
          <nav aria-label="Sections">
            <ol className="travel-template__stops">
              {STOPS.map((s, i) => (
                <li key={s.id} data-state={i < stop ? 'passed' : i === stop ? 'here' : undefined}>
                  <a
                    href={\`#\${s.id}\`}
                    aria-current={i === stop ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      goTo(s.id);
                    }}
                  >
                    <span className="travel-template__stop-dot" aria-hidden="true" />
                    <span className="travel-template__stop-no" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="travel-template__stop-label">{s.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <p className="travel-template__rail-count" aria-hidden="true">
            Stop {stop + 1} / {STOPS.length}
          </p>
        </div>
      </aside>

      <div className="travel-template__main">
        {/* ── Top line ───────────────────────────────────────── */}
        <header className="travel-template__top">
          <a className="travel-template__brand" href="#md-top" onClick={(e) => (e.preventDefault(), goTo('md-top'))}>
            <Mark />
            <span>{brand}</span>
          </a>
          <p className="travel-template__top-note">Independent travel planners since 2009</p>
          <a className="travel-template__top-call" href={TEL}>
            {PHONE}
          </a>
          <button
            type="button"
            className="travel-template__btn travel-template__btn--solid"
            onClick={() => goTo('md-enquire')}
          >
            Plan a trip
          </button>
        </header>

        {/* ── Hero: destination panels + search ─────────────── */}
        <section id="md-top" className="travel-template__hero" aria-labelledby="md-hero-title">
          <div className="travel-template__hero-copy">
            <p className="travel-template__eyebrow">Small, private journeys, planned by hand</p>
            <h1 id="md-hero-title" className="travel-template__hero-title">
              Go somewhere <em>properly</em>, with people who have been.
            </h1>
            <p className="travel-template__lede">
              Every trip is planned by one person who knows the place well, then changed until it fits you. No coaches,
              no rush, and one number to call while you are away.
            </p>
            <form className="travel-template__search" onSubmit={search} aria-label="Find a trip">
              <label>
                <span>Where</span>
                <select value={where} onChange={(e) => setWhere(e.target.value)}>
                  <option value="any">Anywhere</option>
                  {DESTINATIONS.map((x) => (
                    <option key={x.id} value={x.id}>
                      {x.place}, {x.country}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>When</span>
                <select value={whenMonth} onChange={(e) => setWhenMonth(e.target.value)}>
                  <option value="any">Any month</option>
                  {MONTHS.map((m, i) => (
                    <option key={m} value={String(i)}>
                      {m}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>Who</span>
                <select value={who} onChange={(e) => setWho(e.target.value)}>
                  {['1', '2', '3', '4', '5', '6'].map((n) => (
                    <option key={n} value={n}>
                      {n === '1' ? 'Just me' : \`\${n} people\`}
                    </option>
                  ))}
                </select>
              </label>
              <button type="submit" className="travel-template__btn travel-template__btn--solid">
                Find trips <Arrow />
              </button>
              <p className="travel-template__search-count" aria-live="polite">
                {searchCount === 0
                  ? 'No set trip fits yet. A planner can build one.'
                  : \`\${searchCount} \${searchCount === 1 ? 'trip fits' : 'trips fit'}, all changeable.\`}
              </p>
            </form>
          </div>

          <div className="travel-template__panels" role="group" aria-label="Destinations">
            {DESTINATIONS.map((x, i) => (
              <div
                key={x.id}
                className="travel-template__panel"
                data-active={i === dest || undefined}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setDest(i)}
              >
                <img src={photo(x.photo, 900, 1200)} alt="" loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
                <button
                  ref={(el) => {
                    panelRefs.current[i] = el;
                  }}
                  type="button"
                  className="travel-template__panel-button"
                  aria-pressed={i === dest}
                  tabIndex={i === dest ? 0 : -1}
                  onClick={() => setDest(i)}
                  onFocus={() => setDest(i)}
                  onKeyDown={(e) => roving(e, i, DESTINATIONS.length, setDest, panelRefs.current)}
                >
                  <span className="travel-template__panel-no">{String(i + 1).padStart(2, '0')}</span>
                  <span className="travel-template__panel-name">
                    {x.place}
                    <span>{x.country}</span>
                  </span>
                </button>
              </div>
            ))}
            <div className="travel-template__panel-card" aria-live="polite">
              <p className="travel-template__coords">{d.coords}</p>
              <p className="travel-template__panel-title">
                {d.place}, {d.country}
              </p>
              <dl>
                <div>
                  <dt>Best months</dt>
                  <dd>{bestMonths.join(', ')}</dd>
                </div>
                {destTrip && (
                  <>
                    <div>
                      <dt>Trip length</dt>
                      <dd>{destTrip.days} days</dd>
                    </div>
                    <div>
                      <dt>From</dt>
                      <dd>{money(destTrip.from)} pp</dd>
                    </div>
                  </>
                )}
              </dl>
              {destTrip && (
                <button type="button" className="travel-template__text-btn" onClick={() => pickTrip(destTrip.id)}>
                  See the day-by-day plan <Arrow />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ── Trips: style filters + cards ───────────────────── */}
        <section
          id="md-trips"
          className="travel-template__section travel-template__trips"
          aria-labelledby="md-trips-title"
        >
          <div className="travel-template__head" data-reveal>
            <p className="travel-template__kicker">Trips</p>
            <h2 id="md-trips-title" className="travel-template__h2">
              Six starting points. <em>Every one gets changed.</em>
            </h2>
          </div>
          <div className="travel-template__filters" data-reveal>
            <div role="group" aria-label="Trip style" className="travel-template__chips">
              {TRIP_STYLES.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  className="travel-template__chip"
                  aria-pressed={style === s.key}
                  onClick={() => setStyle(s.key)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            {destFilter !== 'any' && (
              <button
                type="button"
                className="travel-template__chip travel-template__chip--clear"
                onClick={() => setDestFilter('any')}
              >
                {DESTINATIONS.find((x) => x.id === destFilter)?.place}
                <span aria-hidden="true">×</span>
                <span className="travel-template__sr">, remove this filter</span>
              </button>
            )}
            <p className="travel-template__count" aria-live="polite">
              {shownTrips.length} of {TRIPS.length} trips
            </p>
          </div>
          {shownTrips.length === 0 ? (
            <p className="travel-template__empty">
              No set trip matches that mix yet.{' '}
              <button type="button" className="travel-template__text-btn" onClick={() => goTo('md-enquire')}>
                Ask a planner to build one <Arrow />
              </button>
            </p>
          ) : (
            <ul className="travel-template__trip-list">
              {shownTrips.map((t, i) => {
                const place = DESTINATIONS.find((x) => x.id === t.dest);
                return (
                  <li key={t.id} className="travel-template__trip" data-reveal style={{ ['--md-i']: i }}>
                    <div className="travel-template__trip-photo">
                      <img src={photo(t.photo, 720, 860)} alt="" loading="lazy" decoding="async" />
                      <span className="travel-template__trip-days">{t.days} days</span>
                    </div>
                    <div className="travel-template__trip-body">
                      <p className="travel-template__trip-where">
                        {place?.place}, {place?.country}
                      </p>
                      <h3 className="travel-template__trip-title">{t.title}</h3>
                      <p className="travel-template__trip-summary">{t.summary}</p>
                      <div className="travel-template__trip-meta">
                        <PaceBars pace={t.pace} />
                        <span>
                          From <strong>{money(t.from)}</strong> pp
                        </span>
                      </div>
                      <div className="travel-template__trip-actions">
                        <button
                          type="button"
                          className="travel-template__btn travel-template__btn--line"
                          onClick={() => pickTrip(t.id)}
                        >
                          Day by day<span className="travel-template__sr">: {t.title}</span>
                        </button>
                        <button type="button" className="travel-template__text-btn" onClick={() => priceTrip(t.id)}>
                          Price it<span className="travel-template__sr">: {t.title}</span> <Arrow />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* ── Day by day: route map + day stepper ───────────── */}
        <section
          id="md-plan"
          className="travel-template__section travel-template__plan"
          aria-labelledby="md-plan-title"
        >
          <div className="travel-template__head travel-template__head--row" data-reveal>
            <div>
              <p className="travel-template__kicker">Day by day</p>
              <h2 id="md-plan-title" className="travel-template__h2">
                {trip.title}
              </h2>
            </div>
            <label className="travel-template__field travel-template__field--inline">
              <span>Trip</span>
              <select value={tripId} onChange={(e) => pickTrip(e.target.value, false)}>
                {TRIPS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {DESTINATIONS.find((x) => x.id === t.dest)?.place}: {t.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="travel-template__plan-grid">
            <div className="travel-template__map-wrap" data-reveal>
              <RouteMap trip={trip} at={day} />
              <p className="travel-template__map-note">
                Not to scale. Your planner sends a real map with the final plan.
              </p>
            </div>
            <div className="travel-template__days" data-reveal>
              <div role="tablist" aria-label="Days" className="travel-template__day-tabs">
                {trip.plan.map((p, i) => (
                  <button
                    key={p.days}
                    ref={(el) => {
                      dayRefs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={\`md-day-\${i}\`}
                    aria-selected={i === day}
                    aria-controls="md-day-panel"
                    tabIndex={i === day ? 0 : -1}
                    onClick={() => setDay(i)}
                    onKeyDown={(e) => roving(e, i, trip.plan.length, setDay, dayRefs.current)}
                  >
                    <span className="travel-template__sr">{p.days.includes('–') ? 'Days ' : 'Day '}</span>
                    {p.days}
                  </button>
                ))}
              </div>
              <div
                role="tabpanel"
                id="md-day-panel"
                aria-labelledby={\`md-day-\${day}\`}
                className="travel-template__day"
                key={\`\${trip.id}-\${day}\`}
              >
                <p className="travel-template__day-when">
                  {plan.days.includes('–') ? 'Days' : 'Day'} {plan.days} of {trip.days} · {trip.route[plan.stop]?.[0]}
                </p>
                <h3 className="travel-template__day-title">{plan.title}</h3>
                <p className="travel-template__day-text">{plan.text}</p>
                <dl className="travel-template__day-facts">
                  <div>
                    <dt>Sleep</dt>
                    <dd>{plan.stay}</dd>
                  </div>
                  <div>
                    <dt>Pace</dt>
                    <dd>{trip.pace}</dd>
                  </div>
                </dl>
              </div>
              <div className="travel-template__day-nav">
                <button
                  type="button"
                  className="travel-template__icon-btn"
                  onClick={() => setDay(Math.max(0, day - 1))}
                  aria-disabled={day === 0 || undefined}
                  aria-label="Previous day"
                >
                  <Arrow dir="left" />
                </button>
                <span className="travel-template__day-bar" aria-hidden="true">
                  <i style={{ transform: \`scaleX(\${(day + 1) / trip.plan.length})\` }} />
                </span>
                <button
                  type="button"
                  className="travel-template__icon-btn"
                  onClick={() => setDay(Math.min(trip.plan.length - 1, day + 1))}
                  aria-disabled={day === trip.plan.length - 1 || undefined}
                  aria-label="Next day"
                >
                  <Arrow />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── When to go: 12-month grid ──────────────────────── */}
        <section
          id="md-when"
          className="travel-template__section travel-template__when"
          aria-labelledby="md-when-title"
        >
          <div className="travel-template__head travel-template__head--row" data-reveal>
            <div>
              <p className="travel-template__kicker">When to go</p>
              <h2 id="md-when-title" className="travel-template__h2">
                The right month matters <em>more than the right hotel.</em>
              </h2>
            </div>
            <p className="travel-template__when-key" aria-hidden="true">
              <span>
                <i data-v="2" /> Best
              </span>
              <span>
                <i data-v="1" /> Good
              </span>
              <span>
                <i data-v="0" /> Avoid
              </span>
            </p>
          </div>
          <div className="travel-template__table-wrap" data-reveal>
            <table className="travel-template__table">
              <caption className="travel-template__sr">
                Best months to visit each destination. Pick a month to see where is at its best.
              </caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="travel-template__sr">Destination</span>
                  </th>
                  {MON.map((m, i) => (
                    <th key={m} scope="col" data-picked={i === month || undefined}>
                      <button
                        ref={(el) => {
                          monthRefs.current[i] = el;
                        }}
                        type="button"
                        aria-pressed={i === month}
                        tabIndex={i === month ? 0 : -1}
                        onClick={() => setMonth(i)}
                        onKeyDown={(e) => roving(e, i, 12, setMonth, monthRefs.current)}
                      >
                        {m}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DESTINATIONS.map((x) => (
                  <tr key={x.id}>
                    <th scope="row">
                      {x.place}
                      <span>{x.country}</span>
                    </th>
                    {x.season.map((v, i) => (
                      <td key={i} data-picked={i === month || undefined}>
                        <i data-v={v} aria-hidden="true" />
                        <span className="travel-template__sr">{v === 2 ? 'Best' : v === 1 ? 'Good' : 'Avoid'}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="travel-template__when-say" aria-live="polite">
            <strong>In {MONTHS[month]}:</strong>{' '}
            {(() => {
              const best = DESTINATIONS.filter((x) => x.season[month] === 2).map((x) => x.place);
              const good = DESTINATIONS.filter((x) => x.season[month] === 1).map((x) => x.place);
              if (!best.length && !good.length)
                return 'a quiet month everywhere on this list. Ask us about places further afield.';
              return \`\${best.length ? \`\${listJoin(best)} \${best.length === 1 ? 'is' : 'are'} at \${best.length === 1 ? 'its' : 'their'} best\` : 'nowhere is at its peak'}\${good.length ? \`, and \${listJoin(good)} \${good.length === 1 ? 'is' : 'are'} good\` : ''}.\`;
            })()}
          </p>
        </section>

        {/* ── Cost builder ───────────────────────────────────── */}
        <section
          id="md-cost"
          className="travel-template__section travel-template__cost"
          aria-labelledby="md-cost-title"
        >
          <div className="travel-template__head" data-reveal>
            <p className="travel-template__kicker">Cost</p>
            <h2 id="md-cost-title" className="travel-template__h2">
              A fair price, <em>worked out in front of you.</em>
            </h2>
          </div>
          <div className="travel-template__cost-grid">
            <form
              className="travel-template__cost-form"
              onSubmit={(e) => e.preventDefault()}
              data-reveal
              aria-label="Trip cost builder"
            >
              <label className="travel-template__field">
                <span>Trip</span>
                <select value={costTrip} onChange={(e) => setCostTrip(e.target.value)}>
                  {TRIPS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {DESTINATIONS.find((x) => x.id === t.dest)?.place}: {t.title}, {t.days} days
                    </option>
                  ))}
                </select>
              </label>
              <div className="travel-template__field">
                <span id="md-people-label">Travellers</span>
                <div className="travel-template__stepper" role="group" aria-labelledby="md-people-label">
                  <button
                    type="button"
                    onClick={() => setPeople(Math.max(1, people - 1))}
                    aria-disabled={people === 1 || undefined}
                    aria-label="One fewer traveller"
                  >
                    −
                  </button>
                  <output aria-live="polite">{people}</output>
                  <button
                    type="button"
                    onClick={() => setPeople(Math.min(8, people + 1))}
                    aria-disabled={people === 8 || undefined}
                    aria-label="One more traveller"
                  >
                    +
                  </button>
                </div>
              </div>
              <fieldset className="travel-template__levels">
                <legend>Where you sleep</legend>
                {LEVELS.map((l) => (
                  <label key={l.key} data-on={level === l.key || undefined}>
                    <input
                      type="radio"
                      name="md-level"
                      value={l.key}
                      checked={level === l.key}
                      onChange={() => setLevel(l.key)}
                    />
                    <span className="travel-template__level-name">{l.label}</span>
                    <span className="travel-template__level-note">{l.note}</span>
                  </label>
                ))}
              </fieldset>
              <fieldset className="travel-template__extras">
                <legend>Add to it</legend>
                {EXTRAS.map((x) => (
                  <label key={x.key}>
                    <input
                      type="checkbox"
                      checked={extras.includes(x.key)}
                      onChange={() =>
                        setExtras((list) => (list.includes(x.key) ? list.filter((k) => k !== x.key) : [...list, x.key]))
                      }
                    />
                    <span>{x.label}</span>
                    <span className="travel-template__extra-price">
                      {x.price === 0 ? 'No fee' : \`\${money(x.price)}\${x.per === 'person' ? ' pp' : ''}\`}
                    </span>
                  </label>
                ))}
              </fieldset>
            </form>
            <div className="travel-template__receipt" data-reveal aria-live="polite">
              <p className="travel-template__receipt-head">
                <span>Estimate</span>
                <span>{costT.days} days</span>
              </p>
              <ul>
                <li>
                  <span>
                    {lvl.label} stays, {people} × {money(perPerson)}
                    {people === 1 && <em> (single room)</em>}
                  </span>
                  <span>{money(perPerson * people)}</span>
                </li>
                {EXTRAS.filter((x) => extras.includes(x.key)).map((x) => (
                  <li key={x.key}>
                    <span>{x.label}</span>
                    <span>{x.price === 0 ? 'No fee' : money(x.per === 'person' ? x.price * people : x.price)}</span>
                  </li>
                ))}
              </ul>
              <p className="travel-template__receipt-total">
                <span>Trip total</span>
                <strong>{money(tripTotal)}</strong>
              </p>
              <p className="travel-template__receipt-line">
                <span>Deposit to hold it (20%)</span>
                <span>{money(deposit)}</span>
              </p>
              <p className="travel-template__receipt-fine">
                A guide price, not a quote. Flights are extra. Your planner confirms the final price before you pay
                anything.
              </p>
              <button
                type="button"
                className="travel-template__btn travel-template__btn--solid"
                onClick={() => (
                  setForm((f) => ({ ...f, dests: [costT.dest], adults: people })),
                  setStep(1),
                  goTo('md-enquire')
                )}
              >
                Ask for a quote <Arrow />
              </button>
            </div>
          </div>
        </section>

        {/* ── Planners ───────────────────────────────────────── */}
        <section
          id="md-planners"
          className="travel-template__section travel-template__planners"
          aria-labelledby="md-planners-title"
        >
          <div className="travel-template__head" data-reveal>
            <p className="travel-template__kicker">Planners</p>
            <h2 id="md-planners-title" className="travel-template__h2">
              One person plans your trip, <em>start to finish.</em>
            </h2>
          </div>
          <ul className="travel-template__planner-list">
            {PLANNERS.map((p, i) => (
              <li key={p.key} className="travel-template__planner" data-reveal style={{ ['--md-i']: i }}>
                <img
                  src={photo(p.photo, 480, 600, true)}
                  alt={\`Portrait of \${p.name}\`}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <p className="travel-template__planner-role">{p.role}</p>
                  <h3 className="travel-template__planner-name">{p.name}</h3>
                  <p className="travel-template__planner-line">{p.line}</p>
                  <dl className="travel-template__planner-facts">
                    <div>
                      <dt>Based in</dt>
                      <dd>{p.base}</dd>
                    </div>
                    <div>
                      <dt>Planning</dt>
                      <dd>{p.years} years</dd>
                    </div>
                    <div>
                      <dt>Countries</dt>
                      <dd>{p.countries}</dd>
                    </div>
                    <div>
                      <dt>Speaks</dt>
                      <dd>{p.langs}</dd>
                    </div>
                  </dl>
                  <button type="button" className="travel-template__text-btn" onClick={() => planWith(p.key)}>
                    Plan with {p.name.split(' ')[0]} <Arrow />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Journal: traveller reviews ─────────────────────── */}
        <section
          id="md-journal"
          className="travel-template__section travel-template__journal"
          aria-labelledby="md-journal-title"
        >
          <div className="travel-template__head travel-template__head--row" data-reveal>
            <div>
              <p className="travel-template__kicker">Journal</p>
              <h2 id="md-journal-title" className="travel-template__h2">
                Notes from people <em>just back.</em>
              </h2>
            </div>
            <p className="travel-template__journal-score">
              <strong>4.9</strong>
              <span>from 1,240 travellers, asked a week after they got home</span>
            </p>
          </div>
          <div className="travel-template__journal-grid" data-reveal>
            <div
              role="tablist"
              aria-label="Journal entries"
              aria-orientation="vertical"
              className="travel-template__entries"
            >
              {JOURNAL.map((j, i) => (
                <button
                  key={j.name}
                  ref={(el) => {
                    entryRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={\`md-entry-\${i}\`}
                  aria-selected={i === entry}
                  aria-controls="md-entry-panel"
                  tabIndex={i === entry ? 0 : -1}
                  onClick={() => setEntry(i)}
                  onKeyDown={(e) => roving(e, i, JOURNAL.length, setEntry, entryRefs.current, true)}
                >
                  <span className="travel-template__entry-when">{j.when}</span>
                  <span className="travel-template__entry-trip">{j.trip}</span>
                </button>
              ))}
            </div>
            <div
              role="tabpanel"
              id="md-entry-panel"
              aria-labelledby={\`md-entry-\${entry}\`}
              className="travel-template__page"
              key={entry}
            >
              <p className="travel-template__page-head">
                <span>
                  Entry {String(entry + 1).padStart(2, '0')} of {String(JOURNAL.length).padStart(2, '0')}
                </span>
                <Stars value={entryNow.rating} />
              </p>
              <blockquote>
                <p>{entryNow.text}</p>
              </blockquote>
              <p className="travel-template__page-by">
                {entryNow.name}, {entryNow.from}
                <span>{entryNow.trip}</span>
              </p>
            </div>
          </div>
        </section>

        {/* ── Protections ────────────────────────────────────── */}
        <section className="travel-template__section travel-template__promises" aria-labelledby="md-promises-title">
          <h2 id="md-promises-title" className="travel-template__promises-title" data-reveal>
            The small print, <em>in plain words.</em>
          </h2>
          <ul>
            {PROMISES.map((p, i) => (
              <li key={p.title} data-reveal style={{ ['--md-i']: i }}>
                <span className="travel-template__promise-no" aria-hidden="true">
                  §{i + 1}
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Questions ──────────────────────────────────────── */}
        <section
          id="md-questions"
          className="travel-template__section travel-template__faq"
          aria-labelledby="md-faq-title"
        >
          <div className="travel-template__faq-side" data-reveal>
            <p className="travel-template__kicker">Questions</p>
            <h2 id="md-faq-title" className="travel-template__h2">
              Asked before <em>almost every trip.</em>
            </h2>
            <p className="travel-template__faq-ask">
              Something else? Call <a href={TEL}>{PHONE}</a> or write to <a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a>.
            </p>
          </div>
          <ol className="travel-template__faq-list" data-reveal>
            {FAQ.map((f, i) => (
              <li key={f.q} data-open={i === faq || undefined}>
                <h3>
                  <button
                    type="button"
                    id={\`md-q-\${i}\`}
                    aria-expanded={i === faq}
                    aria-controls={\`md-a-\${i}\`}
                    onClick={() => setFaq(i === faq ? -1 : i)}
                  >
                    <span className="travel-template__q-no" aria-hidden="true">
                      Q{i + 1}
                    </span>
                    <span>{f.q}</span>
                    <span className="travel-template__q-sign" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={\`md-a-\${i}\`}
                  role="region"
                  aria-labelledby={\`md-q-\${i}\`}
                  hidden={i !== faq}
                  className="travel-template__a"
                >
                  <p>{f.a}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Enquiry: step by step with a live summary ──────── */}
        <section
          id="md-enquire"
          className="travel-template__section travel-template__enquire"
          aria-labelledby="md-enquire-title"
        >
          <div className="travel-template__head" data-reveal>
            <p className="travel-template__kicker">Enquire</p>
            <h2 id="md-enquire-title" className="travel-template__h2">
              Five questions, <em>then we start planning.</em>
            </h2>
          </div>
          <div className="travel-template__enquire-grid">
            {sent ? (
              <div className="travel-template__sent" role="status">
                <Mark size={32} />
                <p>{sent}</p>
                <button
                  type="button"
                  className="travel-template__text-btn"
                  onClick={() => {
                    setSent('');
                    setStep(0);
                  }}
                >
                  Start another enquiry <Arrow />
                </button>
              </div>
            ) : (
              <form className="travel-template__steps" onSubmit={submit} noValidate aria-label="Trip enquiry">
                <ol className="travel-template__step-list">
                  {stepNames.map((s, i) => (
                    <li key={s} data-state={i < step ? 'done' : i === step ? 'now' : undefined}>
                      <button type="button" onClick={() => setStep(i)} aria-current={i === step ? 'step' : undefined}>
                        <span aria-hidden="true">{i + 1}</span>
                        {s}
                      </button>
                    </li>
                  ))}
                </ol>
                <div className="travel-template__step" key={step}>
                  {step === 0 && (
                    <fieldset>
                      <legend>Where would you like to go?</legend>
                      <p className="travel-template__hint">
                        Pick as many as you like, or none if you are not sure yet.
                      </p>
                      <div className="travel-template__chips">
                        {DESTINATIONS.map((x) => (
                          <button
                            key={x.id}
                            type="button"
                            className="travel-template__chip"
                            aria-pressed={form.dests.includes(x.id)}
                            onClick={() => toggleDest(x.id)}
                          >
                            {x.place}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}
                  {step === 1 && (
                    <fieldset>
                      <legend>When, and for how long?</legend>
                      <label className="travel-template__field">
                        <span>Month</span>
                        <select value={form.month} onChange={(e) => setForm({ ...form, month: e.target.value })}>
                          <option>Flexible</option>
                          {MONTHS.map((m) => (
                            <option key={m}>{m}</option>
                          ))}
                        </select>
                      </label>
                      <label className="travel-template__field">
                        <span>
                          Nights: <strong>{form.nights}</strong>
                        </span>
                        <input
                          type="range"
                          min={4}
                          max={21}
                          value={form.nights}
                          onChange={(e) => setForm({ ...form, nights: Number(e.target.value) })}
                        />
                      </label>
                    </fieldset>
                  )}
                  {step === 2 && (
                    <fieldset>
                      <legend>Who is coming?</legend>
                      {['adults', 'children'].map((k) => (
                        <div key={k} className="travel-template__field travel-template__field--row">
                          <span id={\`md-\${k}-label\`}>{k === 'adults' ? 'Adults' : 'Children under 16'}</span>
                          <div className="travel-template__stepper" role="group" aria-labelledby={\`md-\${k}-label\`}>
                            <button
                              type="button"
                              onClick={() => setForm({ ...form, [k]: Math.max(k === 'adults' ? 1 : 0, form[k] - 1) })}
                              aria-label={\`One fewer \${k === 'adults' ? 'adult' : 'child'}\`}
                            >
                              −
                            </button>
                            <output aria-live="polite">{form[k]}</output>
                            <button
                              type="button"
                              onClick={() => setForm({ ...form, [k]: Math.min(10, form[k] + 1) })}
                              aria-label={\`One more \${k === 'adults' ? 'adult' : 'child'}\`}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </fieldset>
                  )}
                  {step === 3 && (
                    <fieldset className="travel-template__budgets">
                      <legend>Budget per person, before flights ({currency})</legend>
                      {BUDGETS.map((b) => (
                        <label key={b.key} data-on={form.budget === b.key || undefined}>
                          <input
                            type="radio"
                            name="md-budget"
                            checked={form.budget === b.key}
                            onChange={() => setForm({ ...form, budget: b.key })}
                          />
                          <span>{b.label}</span>
                        </label>
                      ))}
                    </fieldset>
                  )}
                  {step === 4 && (
                    <fieldset>
                      <legend>Where should we write?</legend>
                      <label className="travel-template__field">
                        <span>Your name</span>
                        <input
                          type="text"
                          name="name"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                      </label>
                      <label className="travel-template__field">
                        <span>Email</span>
                        <input
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                      </label>
                      <label className="travel-template__field">
                        <span>Planner</span>
                        <select value={form.planner} onChange={(e) => setForm({ ...form, planner: e.target.value })}>
                          <option value="any">First free planner</option>
                          {PLANNERS.map((p) => (
                            <option key={p.key} value={p.key}>
                              {p.name}, {p.role}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="travel-template__field">
                        <span>Anything we should know (optional)</span>
                        <textarea
                          rows={3}
                          name="note"
                          value={form.note}
                          onChange={(e) => setForm({ ...form, note: e.target.value })}
                        />
                      </label>
                    </fieldset>
                  )}
                </div>
                {formError && (
                  <p className="travel-template__error" role="alert">
                    {formError}
                  </p>
                )}
                <div className="travel-template__step-nav">
                  <button
                    type="button"
                    className="travel-template__btn travel-template__btn--line"
                    onClick={() => setStep(Math.max(0, step - 1))}
                    aria-disabled={step === 0 || undefined}
                  >
                    Back
                  </button>
                  <button type="submit" className="travel-template__btn travel-template__btn--solid">
                    {step < 4 ? \`Next: \${stepNames[step + 1]}\` : 'Send enquiry'} <Arrow />
                  </button>
                </div>
              </form>
            )}
            <aside className="travel-template__summary" aria-label="Your trip so far">
              <p className="travel-template__summary-head">Your trip so far</p>
              <dl>
                <div>
                  <dt>Where</dt>
                  <dd>{destNames}</dd>
                </div>
                <div>
                  <dt>When</dt>
                  <dd>
                    {form.month}, {form.nights} nights
                  </dd>
                </div>
                <div>
                  <dt>Who</dt>
                  <dd>
                    {form.adults} {form.adults === 1 ? 'adult' : 'adults'}
                    {form.children ? \`, \${form.children} \${form.children === 1 ? 'child' : 'children'}\` : ''}
                  </dd>
                </div>
                <div>
                  <dt>Budget</dt>
                  <dd>
                    {currency}
                    {budgetLabel} pp
                  </dd>
                </div>
                <div>
                  <dt>Planner</dt>
                  <dd>{plannerName}</dd>
                </div>
              </dl>
              <p className="travel-template__summary-fine">
                No payment and no obligation. Your planner replies within one working day.
              </p>
            </aside>
          </div>
        </section>

        {/* ── Footer: the postcard ───────────────────────────── */}
        <footer className="travel-template__footer">
          <div className="travel-template__postcard" data-reveal>
            <form className="travel-template__card-left" onSubmit={post} noValidate aria-label="Write to the planners">
              <label className="travel-template__card-note">
                <span>Dear planners,</span>
                <textarea name="note" rows={4} placeholder="We are thinking of somewhere warm in March..." />
              </label>
              <label className="travel-template__card-from">
                <span>From</span>
                <input name="from" type="email" autoComplete="email" placeholder="you@example.com" />
              </label>
              <button type="submit" className="travel-template__btn travel-template__btn--solid">
                Post it <Arrow />
              </button>
              <p className="travel-template__card-status" role="status">
                {postNote}
              </p>
            </form>
            <div className="travel-template__card-right">
              <div className="travel-template__card-marks">
                <div className="travel-template__postmark" data-posted={posted || undefined} aria-hidden="true">
                  <svg viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="54" />
                    <circle cx="60" cy="60" r="40" />
                    <path id="md-postmark-arc" d="M 18 60 A 42 42 0 0 1 102 60" fill="none" stroke="none" />
                    <text>
                      <textPath href="#md-postmark-arc" startOffset="50%" textAnchor="middle">
                        {brand.toUpperCase()} · VANCOUVER
                      </textPath>
                    </text>
                  </svg>
                  <span className="travel-template__postmark-date">
                    {today ? (
                      <>
                        {today.day} {today.month}
                        <br />
                        {today.year}
                      </>
                    ) : (
                      'TODAY'
                    )}
                  </span>
                  <span className="travel-template__postmark-waves" />
                </div>
                <div className="travel-template__stamp" aria-hidden="true">
                  <Mark size={34} />
                  <span>{brand}</span>
                  <span>Postage paid</span>
                </div>
              </div>
              <address className="travel-template__address">
                <span>To the planners at</span>
                <strong>{brand} Journeys</strong>
                {ADDRESS.map((l) => (
                  <span key={l}>{l}</span>
                ))}
                <a href={TEL}>{PHONE}</a>
                <a href={\`mailto:\${EMAIL}\`}>{EMAIL}</a>
              </address>
            </div>
          </div>
          <div className="travel-template__legal">
            <span>
              © {year} {brand} Journeys Ltd.
            </span>
            <a href="#md-top" onClick={(e) => (e.preventDefault(), goTo('md-top'))}>
              Back to the start
            </a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Booking terms</a>
            <span>Licensed travel agent, BC licence 00000 (demo)</span>
          </div>
        </footer>

        {/* ── Phone navigation: bottom bar + slide-up stops ──── */}
        <div className="travel-template__dock" data-open={drawer || undefined}>
          <div className="travel-template__drawer" id="md-drawer" hidden={!drawer}>
            <nav aria-label="Sections">
              <ol>
                {STOPS.map((s, i) => (
                  <li key={s.id} data-state={i < stop ? 'passed' : i === stop ? 'here' : undefined}>
                    <a
                      ref={i === 0 ? drawerFirst : undefined}
                      href={\`#\${s.id}\`}
                      aria-current={i === stop ? 'location' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        goTo(s.id);
                        drawerButton.current?.focus();
                      }}
                    >
                      <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
          <div className="travel-template__dock-bar">
            <button
              ref={drawerButton}
              type="button"
              className="travel-template__dock-toggle"
              aria-expanded={drawer}
              aria-controls="md-drawer"
              onClick={() => setDrawer(!drawer)}
            >
              <span className="travel-template__dock-progress" aria-hidden="true" />
              <span className="travel-template__dock-label">
                <span>
                  Stop {stop + 1} of {STOPS.length}
                </span>
                {STOPS[stop]?.label}
              </span>
              <Arrow dir={drawer ? 'down' : 'up'} />
              <span className="travel-template__sr">, show all sections</span>
            </button>
            <button
              type="button"
              className="travel-template__btn travel-template__btn--solid"
              onClick={() => goTo('md-enquire')}
            >
              Plan a trip
            </button>
          </div>
        </div>
      </div>
      <div
        role="status"
        style={{
          position: 'fixed',
          insetInline: 16,
          bottom: 16,
          zIndex: 90,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        {notice && (
          <p
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              margin: 0,
              padding: '10px 10px 10px 16px',
              borderRadius: 10,
              background: '#16161a',
              color: '#fff',
              font: '500 14px/1.4 system-ui, sans-serif',
              pointerEvents: 'auto',
            }}
          >
            {notice}
            <button
              type="button"
              onClick={() => setNotice('')}
              style={{
                flex: 'none',
                minHeight: 32,
                padding: '0 12px',
                border: 0,
                borderRadius: 6,
                background: '#fff',
                color: '#16161a',
                font: 'inherit',
                cursor: 'pointer',
              }}
            >
              Close
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
`;export{e as default};