import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSeo } from '@/lib/useSeo';

export default function NotFound() {
  useSeo('Page not found | CoderGallery', 'This page does not exist.', '/404', true);
  return (
    <div className="container pg nf">
      <div className="foot-word nf-word" aria-hidden="true"><span>4</span><span>0</span><span>4</span></div>
      <h1 className="hm-title">This page moved, <span className="hm-quiet">or never existed.</span></h1>
      <div className="hm-actions">
        <Link to="/components" className="main-action">Browse components <ArrowRight size={16} className="hm-arrow" /></Link>
        <Link to="/learn" className="alt-action">Go to Learn</Link>
      </div>
    </div>
  );
}
