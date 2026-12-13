import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSeo } from '@/lib/useSeo';

export default function NotFound() {
  useSeo('Page not found | CoderGallery', 'This page does not exist.', '/404', true);
  return (
    <div className="container flex min-h-[72vh] flex-col justify-center pb-10 pt-32">
      <div className="rule flex items-center justify-between pt-4">
        <span className="meta">Error 404</span>
        <span className="meta hidden sm:inline">Room not found</span>
      </div>
      <h1 className="h-page mt-12 max-w-3xl">
        This piece moved, or <em>never existed.</em>
      </h1>
      <p className="muted mt-6 max-w-md text-[1.0625rem]">Try the collection or the lessons instead.</p>
      <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
        <Link to="/components" className="h-btn">
          Browse the collection <ArrowRight size={16} className="h-arrow" />
        </Link>
        <Link to="/learn" className="h-link">
          Go to Learn <ArrowRight size={15} className="h-arrow" />
        </Link>
      </div>
    </div>
  );
}
