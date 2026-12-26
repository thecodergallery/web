import { lazy, Suspense, useEffect, useRef } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { reducedMotion } from '@/lib/motion';
import { SiteNav } from '@/components/site/SiteNav';
import { SiteFooter } from '@/components/site/SiteFooter';
import Home from '@/pages/Home';
import ComponentsIndex from '@/pages/ComponentsIndex';
import ComponentGuide from '@/pages/ComponentGuides';
import ComponentPage from '@/pages/ComponentPage';
import { publishedCategoryPages } from '@/lib/categoryPages';
import { LibraryLayout } from '@/components/gallery/LibraryLayout';
import LearnIndex from '@/pages/learn/LearnIndex';
import LearnCourse from '@/pages/learn/LearnCourse';
const LearnLesson = lazy(() => import('@/pages/learn/LearnLesson'));
const Playground = lazy(() => import('@/pages/Playground'));
import NotFound from '@/pages/NotFound';
import Links from '@/pages/Links';
import UseWithAI from '@/pages/UseWithAI';
import Founder from '@/pages/Founder';
import About from '@/pages/About';
import Press from '@/pages/Press';
import Contact from '@/pages/Contact';

/** ui.codergallery.com used hash routes (#/components/<slug>). Its 301 keeps the hash, so finish the job here. */
function LegacyHash() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const m = hash.match(/^#\/components(?:\/([a-z0-9-]+))?/);
    if (m) navigate(m[1] ? `/components/${m[1]}` : '/components', { replace: true });
    else if (hash === '#/' || hash === '#/pro') navigate('/components', { replace: true });
  }, [hash, navigate]);
  return null;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    // Jump, don't glide: html has scroll-behavior: smooth for in-page anchors, and a
    // smooth scroll from the bottom of a long page to the top reads as a glitch.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    // Pages ease in when you move between them; the first load is left alone.
    if (first.current) {
      first.current = false;
      return;
    }
    if (!reducedMotion())
      document.getElementById('main')?.animate(
        [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
        { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' },
      );
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="cg-home min-h-screen">
      <ScrollToTop />
      <LegacyHash />
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/components" element={<LibraryLayout />}>
            <Route index element={<ComponentsIndex />} />
            <Route path="introduction" element={<ComponentGuide page="introduction" />} />
            <Route path="installation" element={<ComponentGuide page="installation" />} />
            <Route path="theming" element={<ComponentGuide page="theming" />} />
            {publishedCategoryPages.map((p) => (
              <Route key={p.slug} path={p.slug} element={<ComponentsIndex key={p.slug} page={p} />} />
            ))}
            <Route path=":slug" element={<ComponentPage />} />
          </Route>
          <Route path="/learn" element={<LearnIndex />} />
          <Route path="/learn/:course" element={<LearnCourse />} />
          <Route path="/learn/:course/:lesson" element={<Suspense fallback={<div className="min-h-screen" />}><LearnLesson /></Suspense>} />
          <Route path="/playground" element={<Suspense fallback={<div className="min-h-screen" />}><Playground /></Suspense>} />
          <Route path="/ai" element={<UseWithAI />} />
          <Route path="/links" element={<Links />} />
          <Route path="/founder" element={<Founder />} />
          <Route path="/about" element={<About />} />
          <Route path="/press" element={<Press />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  );
}
