var e=`import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import './Card.css';

export type CardVariant = 'default' | 'plain' | 'bare';

const C = {
  root: 'cg-card',
  header: 'cg-card__header',
  headerText: 'cg-card__header-text',
  title: 'cg-card__title',
  description: 'cg-card__description',
  action: 'cg-card__action',
  content: 'cg-card__content',
  section: 'cg-card__section',
  footer: 'cg-card__footer',
  link: 'cg-card__link',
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
 * area over the whole card. Zero dependencies.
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
    </As>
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