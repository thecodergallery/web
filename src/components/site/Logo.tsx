import { Link } from 'react-router-dom';

export function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cg-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF7A45" />
          <stop offset="1" stopColor="#F0458A" />
        </linearGradient>
      </defs>
      <path d="M16 2.5 28 9.25v13.5L16 29.5 4 22.75V9.25Z" fill="url(#cg-logo)" />
      <path d="m11 12 4 4-4 4M17 20.5h5" fill="none" stroke="#0C1014" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight" aria-label="CoderGallery home">
      <LogoMark />
      <span className="text-[17px]">
        Coder<span className="text-brand-gradient">Gallery</span>
      </span>
    </Link>
  );
}
