var e=`import { type CSSProperties } from 'react';

const STYLES = \`[data-testimonial-columns]{--tc-bg:#121210;--tc-fg:#ece8df;--tc-muted:rgba(236,232,223,.62);--tc-line:rgba(236,232,223,.12);--tc-card:#1a1a17;--tc-tone:#2c2c27}
[data-testimonial-columns][data-theme=light]{--tc-bg:#fff1d9;--tc-fg:#402516;--tc-muted:rgba(18,18,16,.62);--tc-line:rgba(18,18,16,.1);--tc-card:#fbfaf6;--tc-tone:#e4dfd4}
[data-tc-wall]{-webkit-mask-image:linear-gradient(transparent,#000 56px,#000 calc(100% - 56px),transparent);mask-image:linear-gradient(transparent,#000 56px,#000 calc(100% - 56px),transparent)}
[data-tc-col="1"],[data-tc-col="2"]{display:none}
@container (min-width:640px){[data-tc-wall]{grid-template-columns:repeat(2,minmax(0,1fr))}[data-tc-col="1"]{display:block}}
@container (min-width:760px){[data-tc-wall]{grid-template-columns:repeat(3,minmax(0,1fr))}[data-tc-col="2"]{display:block}}
[data-tc-track]{animation:testimonial-columns-up var(--tc-turn) linear infinite}
[data-tc-col="1"] [data-tc-track]{animation-duration:calc(var(--tc-turn) * 1.25);animation-direction:reverse}
[data-tc-col="2"] [data-tc-track]{animation-duration:calc(var(--tc-turn) * .85)}
[data-tc-col]:hover [data-tc-track]{animation-play-state:paused}
@keyframes testimonial-columns-up{to{transform:translateY(-50%)}}
@media (prefers-reduced-motion:reduce){[data-tc-track]{animation:none}[data-tc-wall]{height:auto;-webkit-mask-image:none;mask-image:none}[data-tc-card][aria-hidden]{display:none}}\`;

export type Testimonial = { quote: string; name: string; role?: string };

/**
 * TestimonialColumns — a wall of love. Quote cards fill three columns that
 * drift past at different speeds, the middle one the other way. Point at a
 * column and it stops so people can read. Shows one column on phones, two
 * on tablets. Pure CSS motion. Dark or light theme, flat colours. Tailwind CSS (v3 or v4). Zero dependencies.
 */
export interface TestimonialColumnsProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The quotes: { quote, name, role }. They are dealt out over the columns. */
  testimonials?: Testimonial[];
  /** Seconds for the first column to scroll once. The others go a little faster or slower. */
  duration?: number;
  /** Height of the moving wall in px. */
  wallHeight?: number;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  accent?: string;
  className?: string;
}

const TONES = ['bg-[var(--tc-accent)] text-[#121210]', 'bg-[var(--tc-tone)] text-[color:var(--tc-fg)]', 'bg-[var(--tc-fg)] text-[color:var(--tc-bg)]'];

const initials = (name: string) =>
  name
    .split(/\\s+/)
    .map((w) => w.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase();

export default function TestimonialColumns({
  eyebrow = 'Loved by builders',
  title = 'People ship more with it. Here is what they say.',
  text = '',
  testimonials = [
    { quote: 'We moved our whole site over in an afternoon. Pages load before I finish clicking.', name: 'Priya Raman', role: 'Founder, Loomwork' },
    { quote: 'The first tool our designers and developers both actually like.', name: 'Tom Becker', role: 'Head of Design, Fieldnote' },
    { quote: 'Support answered in four minutes on a Sunday. I did not know that was possible.', name: 'Ana Lima', role: 'Indie developer' },
    { quote: 'We cut our deploy time from twenty minutes to under one.', name: 'Marcus Chen', role: 'CTO, Brightpath' },
    { quote: 'It feels like it was built by people who build things.', name: 'Leah Okafor', role: 'Engineer, Northwind' },
    { quote: 'I replaced three subscriptions with this and saved money.', name: 'Diego Ruiz', role: 'Freelance designer' },
    { quote: 'Our clients notice how fast the sites are. That is new.', name: 'Sara Holm', role: 'Studio lead, Holm & Co' },
    { quote: 'Onboarding took ten minutes. The team was shipping by lunch.', name: 'Kenji Watanabe', role: 'Product manager, Tidal' },
    { quote: 'The keyboard shortcuts alone saved me an hour a week.', name: 'Maya Patel', role: 'Developer, Orbitly' },
  ],
  duration = 40, // seconds for one loop of the first column
  wallHeight = 620, // px
  theme = 'light', // 'dark' | 'light'
  accent = '#F3A35E',
  className = '',
}: TestimonialColumnsProps) {
  // deal the quotes out, one per column in turn
  const cols: Testimonial[][] = [[], [], []];
  testimonials.forEach((t, i) => cols[i % 3].push(t));

  return (
    <section
      data-testimonial-columns=""
      className={\`bg-[var(--tc-bg)] text-[color:var(--tc-fg)] [container-type:inline-size] \${className}\`}
      data-theme={theme}
      style={{ '--tc-accent': accent, '--tc-turn': \`\${Math.max(6, duration)}s\`, '--tc-wall': \`\${wallHeight}px\` } as CSSProperties}
    >
      <style>{STYLES}</style>
      <div className="mx-auto max-w-[1240px] px-[clamp(20px,5cqi,56px)] py-[clamp(64px,9cqi,120px)]">
        <header className="mx-auto flex max-w-[720px] flex-col items-center text-center">
          {eyebrow && <span className="font-mono text-xs uppercase tracking-[0.14em] text-[color:var(--tc-muted)]">{eyebrow}</span>}
          <h2 className="mt-[18px] text-[clamp(2rem,5cqi,3.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] [text-wrap:balance]">{title}</h2>
          {text && <p className="mt-4 text-[clamp(1rem,1.5cqi,1.125rem)] leading-[1.55] text-[color:var(--tc-muted)]">{text}</p>}
        </header>
        <div data-tc-wall className="mt-[clamp(40px,5cqi,60px)] grid h-[var(--tc-wall)] gap-3.5 overflow-hidden">
          {cols.map((col, ci) =>
            col.length ? (
              <div key={ci} data-tc-col={ci}>
                <div data-tc-track>
                  {/* the list twice, so the loop has no seam; the copy is hidden from screen readers */}
                  {[0, 1].map((copy) =>
                    col.map((t, i) => (
                      <figure
                        key={\`\${copy}-\${i}\`}
                        data-tc-card
                        className="m-0 mb-3.5 rounded-[20px] border border-[color:var(--tc-line)] bg-[var(--tc-card)] p-6 transition-[border-color] duration-[250ms] hover:border-[color:var(--tc-accent)]"
                        aria-hidden={copy === 1 || undefined}
                      >
                        <blockquote className="m-0 text-base leading-[1.55]">{t.quote}</blockquote>
                        <figcaption className="mt-5 flex items-center gap-3">
                          <span className={\`grid h-[38px] w-[38px] flex-none place-items-center rounded-full text-[13px] font-semibold \${TONES[(ci + i) % 3]}\`}>
                            {initials(t.name)}
                          </span>
                          <span className="grid gap-0.5 text-sm">
                            <b>{t.name}</b>
                            {t.role && <small className="text-[13px] text-[color:var(--tc-muted)]">{t.role}</small>}
                          </span>
                        </figcaption>
                      </figure>
                    )),
                  )}
                </div>
              </div>
            ) : null,
          )}
        </div>
      </div>
    </section>
  );
}
`;export{e as default};