import { Link } from 'react-router-dom';
import { useSeo } from '@/lib/useSeo';

/** Temporary page while Learn and Playground are being ported from the old platform. */
export default function ComingSoon({ title, path }: { title: string; path: string }) {
  useSeo(`${title} | CoderGallery`, `${title} on CoderGallery.`, path);
  return (
    <div className="container flex min-h-[70vh] flex-col items-center justify-center pt-28 text-center">
      <div className="mono-label text-brand">In progress</div>
      <h1 className="display mt-3 text-5xl">{title} is moving in.</h1>
      <p className="lede mt-4 max-w-lg">This section is being brought over from the old platform.</p>
      <Link to="/components" className="btn-primary mt-8">Browse components</Link>
    </div>
  );
}
