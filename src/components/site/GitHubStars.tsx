import { useEffect, useState } from 'react';

/** Public repo whose stars the nav shows. */
export const GITHUB_REPO = 'thecodergallery/web';
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;

const CACHE_KEY = 'cg-gh-stars';
const TTL = 60 * 60 * 1000; // 1h — keeps us well under GitHub's 60 req/h anonymous limit

export function formatStars(n: number) {
  if (n < 1000) return String(n);
  const k = n / 1000;
  return `${k >= 10 ? Math.round(k) : k.toFixed(1).replace(/\.0$/, '')}K`;
}

function readCache(): number | null {
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (c && c.repo === GITHUB_REPO && Date.now() - c.t < TTL) return c.n;
  } catch {}
  return null;
}

export function useGitHubStars() {
  const [stars, setStars] = useState<number | null>(null);
  useEffect(() => {
    const cached = readCache();
    if (cached !== null) return setStars(cached);
    let alive = true;
    fetch(`https://api.github.com/repos/${GITHUB_REPO}`, { headers: { Accept: 'application/vnd.github+json' } })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        const n = Number(d.stargazers_count);
        if (!Number.isFinite(n)) return;
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ repo: GITHUB_REPO, n, t: Date.now() }));
        } catch {}
        if (alive) setStars(n);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return stars;
}

export function GitHubMark({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5z" />
    </svg>
  );
}

/** Pill in the nav: GitHub mark + live star count (just "Star" until the repo has some). */
export function GitHubStars({ className = '' }: { className?: string }) {
  const stars = useGitHubStars();
  // A count only helps once it's social proof; below that the pill just says "Star".
  const label = stars && stars >= 50 ? formatStars(stars) : 'Star';
  return (
    <a
      href={GITHUB_URL}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex h-9 items-center gap-2 rounded-full border border-line-subtle px-3 text-[13.5px] font-medium text-fg-2 transition hover:border-line-strong hover:bg-raised hover:text-foreground ${className}`}
      aria-label={stars ? `Star CoderGallery on GitHub (${stars} stars)` : 'Star CoderGallery on GitHub'}
    >
      <GitHubMark />
      <span className="h-3.5 w-px bg-[hsl(var(--line-subtle))]" aria-hidden="true" />
      <span className="inline-flex items-center gap-1 tabular-nums">
        <span className="text-fg-3 transition group-hover:text-[#e3b341]">
          <StarIcon />
        </span>
        {label}
      </span>
    </a>
  );
}
