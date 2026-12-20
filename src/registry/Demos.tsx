import { useRef, type ReactNode } from 'react';
import { INK, BONE, SAGE, deck } from './demoData';
import ScrollTimeline from './components/ScrollTimeline.jsx';
import MorphingNavbar from './components/MorphingNavbar.jsx';
import HowItWorksSteps from './components/HowItWorksSteps.jsx';
import CookieBanner from './components/CookieBanner.jsx';
import ProductRevealHero from './components/ProductRevealHero.jsx';
import ScrollHighlight from './components/ScrollHighlight.jsx';
import StackScroll from './components/StackScroll.jsx';
import ZoomReveal from './components/ZoomReveal.jsx';
import AnnouncementBar from './components/AnnouncementBar.jsx';

type Values = Record<string, any>;

export const Big = ({ children }: { children: ReactNode }) => (
  <div className="flex h-full w-full items-center justify-center px-6 text-center">
    <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">{children}</h2>
  </div>
);

export function ScrollDemo(props: Values) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="h-full w-full overflow-y-auto px-8">
      <div className="flex h-[60%] items-end justify-center pb-6 font-mono text-xs uppercase tracking-widest text-white/40">Scroll inside this box ↓</div>
      <ScrollHighlight {...props} scrollContainer={ref} className="mx-auto max-w-2xl text-2xl font-medium leading-snug sm:text-4xl" />
      <div className="h-[80%]" />
    </div>
  );
}

export function StackScrollDemo(props: Values) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="h-full w-full overflow-y-auto px-6">
      <div className="flex h-[38%] items-end justify-center pb-6 font-mono text-xs uppercase tracking-widest text-white/40">Scroll inside this box ↓</div>
      <StackScroll {...props} scrollContainer={ref} className="mx-auto max-w-xl">
        {deck.map((c) => (
          <div key={c.tag} className="flex h-[260px] flex-col justify-between p-8" style={{ background: c.bg, color: c.fg }}>
            <span className="font-mono text-xs uppercase tracking-widest opacity-70">{c.tag}</span>
            <div>
              <h3 className="text-4xl font-semibold leading-none tracking-tight">{c.title}</h3>
              <p className="mt-3 text-sm opacity-75">{c.text}</p>
            </div>
          </div>
        ))}
      </StackScroll>
      <div className="h-[70%]" />
    </div>
  );
}

export function ZoomRevealDemo(props: Values) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="h-full w-full overflow-y-auto">
      <ZoomReveal {...props} scrollContainer={ref}>
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center" style={{ background: SAGE, color: INK }}>
          <span className="font-mono text-xs uppercase tracking-widest opacity-70">Scroll inside this box</span>
          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">Your story, full screen.</h2>
        </div>
      </ZoomReveal>
      <div className="flex h-[60%] items-center justify-center font-mono text-xs uppercase tracking-widest text-white/40">The page carries on</div>
    </div>
  );
}

/* Sections preview as a small scrolling page, in the section's own page colour. */
const pageBg = (v: Values) => (v.theme === 'light' ? '#F4F1EA' : INK);
export function SectionDemo({ v, center = false, transparent = false, children }: { transparent?: boolean; v: Values; center?: boolean; children: ReactNode }) {
  return (
    <div className="h-full w-full overflow-y-auto preview-scroll" style={transparent ? undefined : { background: pageBg(v) }}>
      <div className={center ? 'section-center flex min-h-full flex-col justify-center' : 'h-full'}>{children}</div>
    </div>
  );
}

export function ProductRevealDemo(props: Values) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="h-full w-full overflow-y-auto preview-scroll" style={{ background: pageBg(props) }}>
      <ProductRevealHero {...props} scrollContainer={ref} />
      <div className="flex h-[60%] items-center justify-center font-mono text-xs uppercase tracking-widest" style={{ color: props.theme === 'light' ? 'rgba(18,18,16,.45)' : 'rgba(236,232,223,.4)' }}>
        The page carries on
      </div>
    </div>
  );
}

export function TimelineDemo(props: Values) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="h-full w-full overflow-y-auto preview-scroll" style={{ background: pageBg(props) }}>
      <ScrollTimeline {...props} scrollContainer={ref} />
      <div className="flex h-[50%] items-center justify-center font-mono text-xs uppercase tracking-widest" style={{ color: props.theme === 'light' ? 'rgba(18,18,16,.45)' : 'rgba(236,232,223,.4)' }}>
        The page carries on
      </div>
    </div>
  );
}

export function NavbarDemo(props: Values) {
  const ref = useRef<HTMLDivElement>(null);
  const light = props.theme === 'light';
  const muted = light ? 'rgba(18,18,16,.08)' : 'rgba(236,232,223,.07)';
  return (
    <div ref={ref} className="h-full w-full overflow-y-auto preview-scroll" style={{ background: pageBg(props), color: light ? INK : '#ECE8DF' }}>
      <MorphingNavbar {...props} scrollContainer={ref} />
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-6 pb-24 pt-20">
        <span className="font-mono text-xs uppercase tracking-widest opacity-60">Scroll inside this box</span>
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Watch the bar turn into a pill.</h2>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-40 rounded-2xl" style={{ background: muted }} />
        ))}
      </div>
    </div>
  );
}

export function HowItWorksDemo(props: Values) {
  const ref = useRef<HTMLDivElement>(null);
  const light = props.theme === 'light';
  return (
    <div ref={ref} className="h-full w-full overflow-y-auto preview-scroll" style={{ background: pageBg(props) }}>
      <div className="flex h-[55%] items-end justify-center pb-6 font-mono text-xs uppercase tracking-widest" style={{ color: light ? 'rgba(18,18,16,.45)' : 'rgba(236,232,223,.4)' }}>
        Scroll inside this box ↓
      </div>
      <HowItWorksSteps {...props} scrollContainer={ref} />
      <div className="h-[50%]" />
    </div>
  );
}

/* A page template scrolls inside the preview box, so the box is its scroll container. */
export function TemplateDemo({ Page, ...props }: Values) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="h-full w-full overflow-y-auto preview-scroll" style={{ background: pageBg(props) }}>
      <Page {...props} scrollContainer={ref} />
    </div>
  );
}

export function CookieDemo(props: Values) {
  const light = props.theme === 'light';
  const muted = light ? 'rgba(18,18,16,.08)' : 'rgba(236,232,223,.07)';
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: pageBg(props), color: light ? INK : BONE }}>
      <div className="mx-auto flex max-w-3xl flex-col gap-5 px-6 pt-14">
        <span className="font-mono text-xs uppercase tracking-widest opacity-60">Your page</span>
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">The banner slides up from the bottom.</h2>
        <div className="grid grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-32 rounded-2xl" style={{ background: muted }} />
          ))}
        </div>
      </div>
      <CookieBanner onConsent={undefined} {...props} fixed={false} storageKey="" key={props.layout} />
    </div>
  );
}

const DEMO_END = new Date(Date.now() + (3 * 24 + 5) * 3600 * 1000).toISOString();
export function AnnouncementDemo({ countdown, ...props }: Values) {
  const light = props.theme === 'light';
  const muted = light ? 'rgba(18,18,16,.08)' : 'rgba(236,232,223,.07)';
  return (
    <div className="h-full w-full overflow-y-auto preview-scroll" style={{ background: pageBg(props), color: light ? INK : BONE }}>
      <AnnouncementBar {...props} endsAt={countdown ? DEMO_END : ''} storageKey="" />
      <div className="mx-auto flex max-w-3xl flex-col gap-5 px-6 pt-14">
        <span className="font-mono text-xs uppercase tracking-widest opacity-60">Your page</span>
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Point at the bar to pause it.</h2>
        <div className="grid grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-32 rounded-2xl" style={{ background: muted }} />
          ))}
        </div>
      </div>
    </div>
  );
}
