var e=`import type { ElementType, HTMLAttributes, ReactNode } from 'react';

// Keys, drums, latches and the other moving parts.
const mech = \`/* Mechanical parts (docs/DESIGN_SYSTEM.md). */
[data-mech='card'] {
  --m-a: var(--card-accent);
  --m-on: var(--cg-on-accent, oklch(from var(--m-a) clamp(0, (0.64 - l) * 1000, 1) 0 0));
  --m-ground: var(--cg-bg, #0b0b0c);
  --m-face: var(--cg-card, #232328);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #f4f4f5));
  --m-rim: var(--cg-border, #3a3a41);
  --m-edge: color-mix(in oklab, var(--m-face), #000 74%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 40%);
  --m-snap: cubic-bezier(0.3, 1.5, 0.5, 1);
}
[data-mech='card'][data-theme='light'] {
  --m-ground: var(--cg-bg, #f0f0ef);
  --m-face: var(--cg-card, #ffffff);
  --m-ink: var(--cg-card-fg, var(--cg-fg, #101011));
  --m-rim: var(--cg-border, #cfcfce);
  --m-edge: color-mix(in oklab, var(--m-face), #000 30%);
  --m-well: color-mix(in oklab, var(--m-ground), #000 7%);
}
[data-mech='card'] {
  box-shadow: 0 7px 0 var(--m-edge);
}
@media (prefers-reduced-motion: reduce) {
  [data-mech] [data-m],
  [data-mech] [data-m]::before,
  [data-drum-wheel] {
    animation: none !important;
    transition: none !important;
  }
}\`;

export type CardVariant = 'default' | 'plain' | 'bare';

/** Every class is written out in full so Tailwind finds it. */
const C = {
  root: "group/card relative isolate flex flex-col gap-[var(--card-gap)] [--card-gap:18px] [--card-pad:22px] [padding:var(--card-pad)] text-left [font-family:var(--cg-font-body,Geist_Variable,Geist,ui-sans-serif,system-ui,sans-serif)] [--card-accent:var(--cg-accent,#ff5a1f)] data-[theme=dark]:[--card-bg:var(--cg-card,#232328)] data-[theme=dark]:[--card-fg:var(--cg-card-fg,var(--cg-fg,#f4f4f5))] data-[theme=dark]:[--card-muted:var(--cg-muted,#a3a3ab)] data-[theme=dark]:[--card-border:var(--cg-border,#2f2f35)] data-[theme=dark]:[--card-shadow:0_6px_0_rgb(0_0_0_/_0.32)] data-[theme=light]:[--card-bg:var(--cg-card,#ffffff)] data-[theme=light]:[--card-fg:var(--cg-card-fg,var(--cg-fg,#101011))] data-[theme=light]:[--card-muted:var(--cg-muted,#57575c)] data-[theme=light]:[--card-border:var(--cg-border,#d2d2d1)] data-[theme=light]:[--card-shadow:0_6px_0_rgb(0_0_0_/_0.32)] text-[color:var(--card-fg)] bg-[color:var(--card-bg)] border border-[color:var(--card-border)] rounded-[16px] [box-shadow:var(--card-shadow)] [transition:border-color_.2s_ease,box-shadow_.2s_ease] motion-reduce:[transition:none] has-[[data-slot=card-link]:hover]:border-[color:color-mix(in_oklab,var(--card-accent)_45%,var(--card-border))] has-[[data-slot=card-link]:focus-visible]:outline-2 has-[[data-slot=card-link]:focus-visible]:outline-offset-2 has-[[data-slot=card-link]:focus-visible]:outline-[color:var(--card-accent)] data-[variant=plain]:bg-transparent data-[variant=plain]:border-transparent data-[variant=plain]:[box-shadow:none] data-[variant=plain]:rounded-none data-[variant=bare]:bg-transparent data-[variant=bare]:border-transparent data-[variant=bare]:[box-shadow:none] data-[variant=bare]:rounded-none data-[variant=bare]:p-0 data-[variant=bare]:gap-2 forced-colors:data-[variant=default]:border-[CanvasText]",
  header: "grid grid-cols-[minmax(0,1fr)_auto] grid-rows-[auto_auto] items-start gap-x-3 gap-y-1",
  headerText: "min-w-0 [grid-area:1/1]",
  title: "m-0 text-[length:17px] font-semibold leading-[1.3] tracking-[-0.01em] [overflow-wrap:anywhere]",
  description: "m-0 [grid-area:2/1] text-[color:var(--card-muted)] text-[14px] leading-[1.5] [overflow-wrap:anywhere]",
  action: "relative z-[1] self-start [grid-area:1/2/3/3]",
  content: "min-w-0 text-[14px] leading-[1.55]",
  section: "[margin-inline:calc(var(--card-pad)*-1)] first:mt-[calc(var(--card-pad)*-1)] first:rounded-t-[inherit] last:mb-[calc(var(--card-pad)*-1)] [&:not(:has(~:not(style)))]:rounded-b-[inherit] overflow-hidden [&>img]:block [&>img]:w-full [&>img]:h-full [&>img]:object-cover [&>video]:block [&>video]:w-full [&>video]:h-full [&>video]:object-cover",
  footer: "[margin-inline:calc(var(--card-pad)*-1)] mb-[calc(var(--card-pad)*-1)] [&:not(:has(~:not(style)))]:rounded-b-[inherit] flex items-center gap-3 py-3.5 px-[var(--card-pad)] border-t border-[color:var(--card-border)] bg-[color:color-mix(in_oklab,var(--card-fg)_4%,var(--card-bg))]",
  link: "relative z-[1] [color:inherit] no-underline after:content-[''] after:absolute after:inset-0 after:z-[1] after:rounded-[inherit]",
};

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** \`plain\` drops the surface (fill, border, corner, shadow) and keeps the padding and gap, for a card inside a frame of its own. \`bare\` drops the padding too. */
  variant?: CardVariant;
  /** Render as a different element, e.g. 'article' or 'li'. */
  as?: ElementType;
  children?: ReactNode;
  theme?: 'dark' | 'light';
  accent?: string;
  className?: string;
}

/**
 * Card — a surface that groups related content, with a header, body
 * sections and a tinted footer. A CardLink in the title stretches its hit
 * area over the whole card. Plain Tailwind CSS. Zero dependencies.
 */
export default function Card({ variant = 'default', as: As = 'div', children, theme = 'dark', accent = undefined, className = '', style = undefined, ...rest }: CardProps) {
  return (
    <As data-m="pane" data-mech="card"
      data-theme={theme}
      data-variant={variant}
      data-slot="card"
      className={C.root + ' ' + className}
      style={{ ...(accent ? { '--card-accent': accent } : null), ...style }}
      {...rest}
    >
      {children}
    <style>{mech}</style></As>
  );
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  className?: string;
}

/** The title, description and an action. Give it \`border-b\` to rule it off from what follows. */
export function CardHeader({ children, className = '', ...rest }: CardHeaderProps) {
  return (
    <div data-slot="card-header" className={C.header + ' ' + className} {...rest}>
      {children}
    </div>
  );
}

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Heading level. Give it the page's level, e.g. 'h2'. Defaults to 'h3'. */
  as?: ElementType;
  children?: ReactNode;
  className?: string;
}

/** An \`<h3>\` by default, as a card usually sits under a section's \`<h2>\`. */
export function CardTitle({ as: As = 'h3', children, className = '', ...rest }: CardTitleProps) {
  return (
    <div className={C.headerText}>
      <As data-slot="card-title" className={C.title + ' ' + className} {...rest}>
        {children}
      </As>
    </div>
  );
}

/** Muted text under the title. */
export function CardDescription({ children, className = '', ...rest }: HTMLAttributes<HTMLParagraphElement> & { className?: string }) {
  return (
    <p data-slot="card-description" className={C.description + ' ' + className} {...rest}>
      {children}
    </p>
  );
}

/** A badge, a button or a menu at the end of the header's first row. */
export function CardAction({ children, className = '', ...rest }: HTMLAttributes<HTMLDivElement> & { className?: string }) {
  return (
    <div data-slot="card-action" className={C.action + ' ' + className} {...rest}>
      {children}
    </div>
  );
}

/** What the card holds, inside the card's side padding. */
export function CardContent({ children, className = '', ...rest }: HTMLAttributes<HTMLDivElement> & { className?: string }) {
  return (
    <div data-slot="card-content" className={C.content + ' ' + className} {...rest}>
      {children}
    </div>
  );
}

/** What runs to the card's edges: a picture, a list of rows, a table. First or last, it takes the card's corner. */
export function CardSection({ children, className = '', ...rest }: HTMLAttributes<HTMLDivElement> & { className?: string }) {
  return (
    <div data-slot="card-section" className={C.section + ' ' + className} {...rest}>
      {children}
    </div>
  );
}

/** A tinted row under a border. Last in the card, it reaches the bottom edge. */
export function CardFooter({ children, className = '', ...rest }: HTMLAttributes<HTMLDivElement> & { className?: string }) {
  return (
    <div data-slot="card-footer" className={C.footer + ' ' + className} {...rest}>
      {children}
    </div>
  );
}

export interface CardLinkProps extends HTMLAttributes<HTMLAnchorElement> {
  href?: string;
  as?: ElementType;
  children?: ReactNode;
  className?: string;
}

/** An \`<a>\` around the title's text. Its hit area covers the whole card, and it draws the card's hover border and focus ring. */
export function CardLink({ as: As = 'a', children, className = '', ...rest }: CardLinkProps) {
  return (
    <As data-slot="card-link" className={C.link + ' ' + className} {...rest}>
      {children}
    </As>
  );
}
`;export{e as default};