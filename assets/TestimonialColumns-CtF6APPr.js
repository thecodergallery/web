var e=`import { useRef, useState, useEffect, type CSSProperties } from 'react';
import './TestimonialColumns.css';

export type Testimonial = { quote: string, name: string, role?: string };

/**
 * TestimonialColumns — a wall of love. Quote cards fill three columns that
 * drift past at different speeds, the middle one the other way. Point at a
 * column and it stops so people can read. Shows one column on phones, two
 * on tablets. Pure CSS motion. Dark or light theme, flat colours. Zero dependencies.
 */
export interface TestimonialColumnsProps {
  /** Small label above the heading. */
  eyebrow?: string;
  title?: string;
  text?: string;
  /** The quotes: { quote, name, role }. They are dealt out over the columns. */
  testimonials?: Testimonial[];
  /** Seconds for the first column to scroll once. The others go a little faster or slower. */
  columns?: number;
  duration?: number;
  /** Height of the moving wall in px. */
  wallHeight?: number;
  /** Colour theme. Both use flat colours. */
  theme?: 'dark' | 'light';
  /** Accent colour for dots, highlights and buttons. */
  accent?: string;
  className?: string;
}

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
  columns = 3,
  duration = 40, // seconds for one loop of the first column
  wallHeight = 620, // px
  theme = 'light', // 'dark' | 'light'
  accent = '#F3A35E',
  className = '',
}: TestimonialColumnsProps) {
  // deal the quotes out, one per column in turn
  const root = useRef<HTMLElement>(null);
  const [capacity, setCapacity] = useState(1);
  useEffect(() => {
    if (!root.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width } = entry!.contentRect;
      setCapacity(width < 640 ? 1 : width < 760 ? 2 : Infinity);
    });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  const count = Math.max(1, Math.min(Math.floor(columns) || 1, capacity, testimonials.length));
  const cols: Testimonial[][] = Array.from({ length: count }, () => []);
  testimonials.forEach((t, i) => cols[i % count]!.push(t));

  return (
    <section ref={root}
      className={\`testimonial-columns \${className}\`}
      data-theme={theme}
      style={{ fontFamily: 'var(--cg-font-body, revert-layer)', '--tc-columns': count, '--tc-accent': \`var(--cg-accent, \${accent})\`, '--tc-turn': \`\${Math.max(6, duration)}s\`, '--tc-wall': \`\${wallHeight}px\` } as CSSProperties}
    >
      <div className="testimonial-columns__inner">
        <header className="testimonial-columns__head">
          {eyebrow && <span style={{ fontFamily: 'var(--cg-font-body, revert-layer)' }} className="testimonial-columns__eyebrow">{eyebrow}</span>}
          <h2 style={{ fontFamily: 'var(--cg-font-display, var(--cg-font-body, revert-layer))' }} className="testimonial-columns__title">{title}</h2>
          {text && <p className="testimonial-columns__text">{text}</p>}
        </header>
        <div className="testimonial-columns__wall">
          {cols.map((col, ci) =>
            col.length ? (
              <div key={ci} className="testimonial-columns__col" data-col={ci}>
                <div className="testimonial-columns__track">
                  {/* the list twice, so the loop has no seam; the copy is hidden from screen readers */}
                  {[0, 1].map((copy) =>
                    col.map((t, i) => (
                      <figure key={\`\${copy}-\${i}\`} className="testimonial-columns__card" aria-hidden={copy === 1 || undefined}>
                        <blockquote>{t.quote}</blockquote>
                        <figcaption>
                          <span className="testimonial-columns__avatar" data-tone={(ci + i) % 3}>
                            {initials(t.name)}
                          </span>
                          <span>
                            <b>{t.name}</b>
                            {t.role && <small>{t.role}</small>}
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