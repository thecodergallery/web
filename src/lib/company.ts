// Facts about CoderGallery and its founder. The founder, about, press and contact pages, their structured data
// and the Markdown copies for AI tools all read from here, so change a fact once and it changes everywhere.
// Everything below was supplied by Saifullah Khan. Do not add numbers, awards or clients he has not confirmed.
import { registry } from '@/registry';
import { courseIndex, lessonCount } from '@/lib/learn';

export const UPDATED = { iso: '2026-12-26', text: '26 December 2026' };
export const EMAIL = 'hello@codergallery.com';
export const PHOTO = '/press/saifullah-khan.jpg';
export const LOGO = '/press/codergallery-logo.png';

const templates = registry.filter((r) => r.category === 'Templates').length;
const lessons = courseIndex.reduce((n, c) => n + lessonCount(c), 0);
export const counts = { all: registry.length, templates, components: registry.length - templates, lessons, courses: courseIndex.length };

export const profiles = {
  instagram: { name: 'Instagram', handle: '@codergallery', url: 'https://instagram.com/codergallery' },
  x: { name: 'X', handle: '@codergallery', url: 'https://x.com/codergallery' },
  github: { name: 'GitHub', handle: 'thecodergallery', url: 'https://github.com/thecodergallery' },
  linkedin: { name: 'LinkedIn', handle: 'saifullahkhandev', url: 'https://www.linkedin.com/in/saifullahkhandev' },
  fiverr: { name: 'Fiverr', handle: 'codergallery', url: 'https://www.fiverr.com/codergallery' },
};
export const companyProfiles = [profiles.instagram, profiles.x, profiles.github];
export const founderProfiles = [profiles.linkedin, profiles.fiverr];

export const agency = { name: 'Revine Agency', handle: 'revineagency.com', url: 'https://revineagency.com' };
export const app = { name: 'SleekKanvas', handle: 'Android wallpaper app', url: 'https://play.google.com/store/apps/details?id=com.sleekkanvas' };

type Fact = [label: string, value: string];
export type Moment = { when: string; what: string; more?: string };

export const founder = {
  name: 'Saifullah Khan',
  title: 'Frontend Developer',
  short:
    'Saifullah Khan is a self-taught frontend developer in Hyderabad, India. He founded CoderGallery in 2016 and Revine Agency, a web design agency, in 2025.',
  story: [
    'Saifullah has loved building things since he was a child. He started teaching himself to code in 2016, and in September that year he opened an Instagram account called CoderGallery.',
    'That account brought his first paid work: shoutouts for tech apps and websites. He went on to freelance on Fiverr, then worked remotely as a WordPress developer for a web design agency in India and as a web designer for two agencies in Calgary, Canada. In August 2025 he launched his own, Revine Agency.',
    'He has worked with more than 300 clients in the US, the UK, Canada and India. He also holds an M.Com from Osmania University, and taught himself everything he knows about programming.',
    `CoderGallery is still his project alone. He pays for it and runs it by himself, and everything on it is free: ${counts.all} React components, sections and templates, ${counts.lessons} lessons, and a server that lets AI coding tools use them.`,
    'When he is not working he plays Counter-Strike 2, Clash of Clans and chess, and watches Friends, Suits, Gotham and Arrow.',
  ],
  facts: [
    ['Based in', 'Hyderabad, India'],
    ['Speaks', 'Urdu, English, Telugu and Hindi'],
    ['Studied', 'M.Com, Osmania University, 2022'],
    ['Learned to code', 'Self-taught, since 2016'],
    ['Clients', 'More than 300, in the US, UK, Canada and India'],
    ['Works with', 'JavaScript, React, HTML, CSS, WordPress and Shopify'],
  ] as Fact[],
  timeline: [
    { when: '2016', what: 'Starts teaching himself to code' },
    { when: 'Sep 2016', what: 'Opens CoderGallery on Instagram' },
    { when: 'Aug 2019', what: 'Buys codergallery.com' },
    { when: '2022', what: 'M.Com, Osmania University' },
    { when: 'Nov 2022 to Aug 2025', what: 'WordPress Developer, Webders Design Studio', more: 'India, remote' },
    { when: 'Mar to Aug 2025', what: 'Web Designer, Atomic', more: 'Calgary, Canada, remote' },
    { when: 'Aug 2025', what: 'Joins Oction Agency as a Web Designer', more: 'Calgary, Canada, remote. A past role' },
    { when: 'Aug 2025', what: 'Launches Revine Agency' },
    { when: 'Dec 2026', what: 'Relaunches codergallery.com as a free React component library with an MCP server' },
  ] as Moment[],
  skills: ['JavaScript', 'React', 'HTML', 'CSS', 'WordPress', 'Shopify'],
  languages: ['Urdu', 'English', 'Telugu', 'Hindi'],
};

export const company = {
  short: `CoderGallery is a free, MIT-licensed library of ${counts.all} animated React components, page sections and templates, with an MCP server for AI coding tools and ${counts.lessons} free lessons. Saifullah Khan started it on Instagram in 2016 to help coders with useful carousels and resources.`,
  story: [
    'CoderGallery began in September 2016 as an Instagram account that shared useful carousels and resources for coders. The account now has 138K followers.',
    `The website carries the same idea further. It holds ${counts.components} animated React components and page sections, ${counts.templates} full templates and ${counts.lessons} lessons in JavaScript, React and TypeScript. You can copy the code, install it with one command, or let your AI editor fetch it through the CoderGallery MCP server.`,
    'It is all free. The components are open source under the MIT license, so you can use them in personal and commercial projects.',
  ],
  facts: [
    ['Founded', 'September 2016'],
    ['Founder', 'Saifullah Khan, sole founder'],
    ['Team', 'One person'],
    ['Based in', 'Hyderabad, India'],
    ['Funding', 'Self-funded'],
    ['Email', EMAIL],
    ['Instagram', '138K followers (December 2026)'],
    ['License', 'MIT'],
  ] as Fact[],
  timeline: [
    { when: 'Sep 2016', what: 'Starts as an Instagram account' },
    { when: 'Aug 2019', what: 'Gets its own domain, codergallery.com' },
    { when: 'Dec 2026', what: 'Relaunches as a React component library', more: 'Built with React and Vite, with a WordPress blog, hosted on Hostinger' },
    { when: '14 Dec 2026', what: 'Adds an MCP server', more: 'Works in Claude Code, Cursor, Codex, VS Code and Lovable' },
    { when: 'Next', what: 'More free components, and skills for AI tools', more: 'Course certificates are planned too' },
  ] as Moment[],
};

export const founderFaq: [string, string][] = [
  ['Who founded CoderGallery?', 'Saifullah Khan, a self-taught frontend developer in Hyderabad, India. He is the only founder.'],
  ['Did Saifullah Khan study programming?', 'No. He holds an M.Com from Osmania University (2022) and taught himself to code, starting in 2016.'],
  ['What else has he founded?', 'Revine Agency, a web design agency he launched in August 2025. He also owns SleekKanvas, an Android wallpaper app on Google Play.'],
];
export const companyFaq: [string, string][] = [
  ['Is CoderGallery free?', 'Yes. The components, templates, lessons and MCP server are all free, and you do not need an account.'],
  ['Is CoderGallery open source?', 'Yes. The code is on GitHub under the MIT license, which covers personal and commercial projects.'],
  ['Who is behind CoderGallery?', 'Saifullah Khan founded it and runs it alone. It is self-funded.'],
  ['Where does the name come from?', 'There is no big story. Saifullah thought of it, and it was available.'],
  ['Do the courses come with certificates?', 'Not yet. Certificates are planned.'],
];
