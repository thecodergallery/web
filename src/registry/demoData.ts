/* Reusable swatches for the example decks and panels. */
export const INK = '#0B0B0C';
export const BONE = '#F4F4F5';
export const SAGE = '#A9A9B0';
/** The page's accent, so example cards follow the colour chosen in the header. */
export const CLAY = 'var(--h-fill)';
export const ON_CLAY = 'var(--h-on-fill)';
export const CHAR = '#232328';
export const AMBER = '#FFC400';
export const MINT = '#1FC46B';

export const deck = [
  { bg: BONE, fg: INK, tag: 'No. 01', title: 'Make it move.', text: 'Motion that explains, never decorates.' },
  { bg: SAGE, fg: INK, tag: 'No. 02', title: 'Sweat the edges.', text: 'Radius, rhythm and a hairline border.' },
  { bg: CLAY, fg: ON_CLAY, tag: 'No. 03', title: 'Keep it light.', text: 'Zero dependencies. Copy, paste, ship.' },
  { bg: CHAR, fg: BONE, tag: 'No. 04', title: 'Ship on Friday.', text: 'Then go and show it on Instagram.' },
];
export const panels = [
  { title: 'Backgrounds', subtitle: 'Canvas and pure CSS backdrops for hero sections.', color: BONE, textColor: INK },
  { title: 'Text', subtitle: 'Headlines that type, roll, split and scramble.', color: SAGE, textColor: INK },
  { title: 'Cards', subtitle: 'Decks, tilts, spotlights and panels like these.', color: CLAY, textColor: ON_CLAY },
  { title: 'Cursor', subtitle: 'Small pointer details people remember.', color: '#4A4A52', textColor: BONE },
  { title: 'Scroll', subtitle: 'Pinning, stacking and highlighting as you scroll.', color: CHAR, textColor: BONE },
];
