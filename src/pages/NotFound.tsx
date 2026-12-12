import { Link } from 'react-router-dom';
import { useSeo } from '@/lib/useSeo';

export default function NotFound() {
  useSeo('Page not found | CoderGallery', 'This page does not exist.', '/404', true);
  return (
    <div className="container flex min-h-[70vh] flex-col items-center justify-center pt-28 text-center">
      <div className="font-mono text-sm text-brand">404</div>
      <h1 className="display mt-3 text-5xl">This page moved or never existed.</h1>
      <p className="lede mt-4">Try the components or the lessons instead.</p>
      <div className="mt-8 flex gap-3">
        <Link to="/components" className="btn-primary">Components</Link>
        <Link to="/learn" className="btn-secondary">Learn</Link>
      </div>
    </div>
  );
}
