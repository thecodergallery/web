import type { CSSProperties, RefObject } from 'react';
import MorphingNavbar from './MorphingNavbar';
import ProductRevealHero from './ProductRevealHero';
import LogoMarquee from './LogoMarquee';
import BentoFeatures from './BentoFeatures';
import FeatureTabs from './FeatureTabs';
import OdometerPricing from './OdometerPricing';
import TestimonialColumns from './TestimonialColumns';
import FAQStack from './FAQStack';
import KeycapCTA from './KeycapCTA';
import WordmarkFooter from './WordmarkFooter';

/**
 * SaasTemplate — a whole landing page for a software product, put together
 * from ten CoderGallery sections: navbar, scroll-reveal hero, logo wall,
 * features, pricing, reviews, FAQ, call to action and footer. Change the
 * words right here, or swap a section for another one. Dark or light theme,
 * one accent colour for the whole page.
 */
export interface SaasTemplateProps {
  /** Product name, used in the navbar and the footer. */
  brand?: string;
  /** Colour theme for every section. */
  theme?: 'dark' | 'light';
  /** Accent colour for every section. */
  accent?: string;
  /** Optional scrolling element; the window by default. */
  scrollContainer?: RefObject<HTMLElement | null>;
  className?: string;
}

const anchor: CSSProperties = { scrollMarginTop: 80 };

export default function SaasTemplate({
  brand = 'Northwind',
  theme = 'dark', // 'dark' | 'light'
  accent = '#B3C7A6',
  scrollContainer,
  className = '',
}: SaasTemplateProps) {
  const look = { theme, accent };
  return (
    <div className={className} style={{ background: theme === 'light' ? '#f4f1ea' : '#121210' }}>
      <MorphingNavbar
        brand={brand}
        links={[
          { label: 'Features', href: '#features' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'Reviews', href: '#reviews' },
          { label: 'FAQ', href: '#faq' },
        ]}
        ctaLabel="Start free"
        ctaHref="#start"
        signInLabel="Sign in"
        scrollContainer={scrollContainer}
        {...look}
      />
      <main>
        <ProductRevealHero
          eyebrow="New: Reports 2.0"
          title="Every number, finally in one place."
          text="Connect your tools once and watch your business update itself, live."
          primaryLabel="Try it free"
          primaryHref="#start"
          secondaryLabel="See pricing"
          secondaryHref="#pricing"
          scrollContainer={scrollContainer}
          {...look}
        />
        <LogoMarquee
          eyebrow="Trusted by"
          title="Over 4,000 teams run their numbers here."
          logos={['Lumen', 'Halcyon', 'Kestrel', 'Orbital', 'Fieldnote', 'Quarry', 'Mosaic', 'Tidewater', 'Brightpath', 'Loomwork']}
          rows={1}
          {...look}
        />
        <div id="features" style={anchor}>
          <BentoFeatures {...look} />
        </div>
        <FeatureTabs {...look} />
        <div id="pricing" style={anchor}>
          <OdometerPricing {...look} />
        </div>
        <div id="reviews" style={anchor}>
          <TestimonialColumns {...look} />
        </div>
        <div id="faq" style={anchor}>
          <FAQStack contactHref="#start" {...look} />
        </div>
        <div id="start" style={anchor}>
          <KeycapCTA
            eyebrow="Ready when you are"
            word="START FREE"
            text="Set up in an afternoon. Free while you build, fair when you grow."
            primaryLabel="Create your account"
            {...look}
          />
        </div>
      </main>
      <WordmarkFooter
        word={brand}
        tagline="Reporting for small teams who would rather be building."
        note={`© ${new Date().getFullYear()} ${brand}. All rights reserved.`}
        {...look}
      />
    </div>
  );
}
