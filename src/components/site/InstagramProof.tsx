import { ArrowUpRight, AtSign } from 'lucide-react';
import proof from '@/content/proof.json';
import { INSTAGRAM } from '@/components/site/SiteNav';
import { Reveal } from '@/components/site/Reveal';

interface Comment {
  /** The comment, word for word. */
  text: string;
  /** Instagram handle without the @. */
  handle: string;
  /** Link to the post or comment, if you have it. */
  url?: string;
}

const comments = (proof.comments as Comment[]).filter((c) => c.text && c.handle);

/** The Instagram audience as proof: the follower count, the weekly rhythm and, once added, real comments. */
export function InstagramProof() {
  return (
    <section className="container pb-8 pt-8">
      <div className="rule-2 grid grid-cols-1 gap-12 pt-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <Reveal>
          <span className="meta inline-flex items-center gap-2">
            <AtSign size={13} /> codergallery on Instagram
          </span>
          <div className="serif mt-5 text-[clamp(5rem,13vw,10rem)] leading-[0.85] tracking-tight">138K</div>
          <h2 className="h-title mt-5">
            developers, <em>one feed.</em>
          </h2>
          <p className="muted mt-5 max-w-md leading-relaxed">
            CoderGallery started on Instagram in 2016. Every new piece goes out there first, with the code waiting here.
          </p>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="h-btn mt-8">
            Follow @codergallery <ArrowUpRight size={16} className="h-arrow" />
          </a>
        </Reveal>

        {comments.length ? (
          <div className="columns-1 gap-4 sm:columns-2 [&>*]:mb-4">
            {comments.slice(0, 6).map((c, i) => (
              <Reveal key={i} i={i % 2}>
                <figure className="panel-h break-inside-avoid p-6">
                  <blockquote className="text-[15.5px] leading-relaxed">“{c.text}”</blockquote>
                  <figcaption className="meta mt-4 flex items-center justify-between gap-3">
                    <span>@{c.handle}</span>
                    {c.url && (
                      <a href={c.url} target="_blank" rel="noreferrer" className="h-link !text-[11px]" aria-label={`See @${c.handle}'s comment on Instagram`}>
                        On Instagram <ArrowUpRight size={12} />
                      </a>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal i={1} className="self-end">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[color:var(--h-line)] bg-[color:var(--h-line)]">
              {[
                ['Since', '2016', 'Ten years of posts for developers'],
                ['Rhythm', 'Weekly', 'A new piece every week'],
                ['Format', 'Carousels', 'Code you can read on your phone'],
                ['Then', 'Here', 'The full code, free, on this site'],
              ].map(([k, v, d]) => (
                <div key={k} className="bg-[color:var(--h-bg)] p-6">
                  <dt className="meta">{k}</dt>
                  <dd className="serif mt-3 text-4xl leading-none">{v}</dd>
                  <dd className="muted mt-3 text-sm">{d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  );
}
