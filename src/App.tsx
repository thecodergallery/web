import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { SiteNav } from '@/components/site/SiteNav';
import { SiteFooter } from '@/components/site/SiteFooter';
import Home from '@/pages/Home';
import ComponentsIndex from '@/pages/ComponentsIndex';
import ComponentPage from '@/pages/ComponentPage';
import LearnIndex from '@/pages/learn/LearnIndex';
import LearnCourse from '@/pages/learn/LearnCourse';
const LearnLesson = lazy(() => import('@/pages/learn/LearnLesson'));
const Playground = lazy(() => import('@/pages/Playground'));
import NotFound from '@/pages/NotFound';
import Links from '@/pages/Links';
import UseWithAI from '@/pages/UseWithAI';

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
  useEffect(() => {
    window.scrollTo(0, 0);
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
          <Route path="/components" element={<ComponentsIndex />} />
          <Route path="/components/:slug" element={<ComponentPage />} />
          <Route path="/learn" element={<LearnIndex />} />
          <Route path="/learn/:course" element={<LearnCourse />} />
          <Route path="/learn/:course/:lesson" element={<Suspense fallback={<div className="min-h-screen" />}><LearnLesson /></Suspense>} />
          <Route path="/playground" element={<Suspense fallback={<div className="min-h-screen" />}><Playground /></Suspense>} />
          <Route path="/ai" element={<UseWithAI />} />
          <Route path="/links" element={<Links />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  );
}
