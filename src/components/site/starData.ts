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
    if (cached !== null) {
      const frame = requestAnimationFrame(() => setStars(cached));
      return () => cancelAnimationFrame(frame);
    }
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
