import { Link } from 'react-router-dom';

export function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true" fill="var(--h-accent)">
      <path d="M1 10 18 1l17 9-17 9zM1 18l5.5-3L18 21l11.5-6 5.5 3-17 9zM1 26l5.5-3L18 29l11.5-6 5.5 3-17 9z" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2 text-[21px] font-bold tracking-[-.055em]"
      aria-label="CoderGallery home"
    >
      <LogoMark />
      CoderGallery
    </Link>
  );
}
