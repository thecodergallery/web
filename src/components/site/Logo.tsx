import { Link } from 'react-router-dom';

/** Flat mark: ink hexagon with a terminal prompt in the page colour (inverts in dark mode). */
export function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M16 2.5 28 9.25v13.5L16 29.5 4 22.75V9.25Z" fill="hsl(var(--foreground))" />
      <path d="m11 12 4 4-4 4M17 20.5h5" fill="none" stroke="hsl(var(--background))" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight" aria-label="CoderGallery home">
      <LogoMark />
      <span className="text-[17px]">CoderGallery</span>
    </Link>
  );
}
