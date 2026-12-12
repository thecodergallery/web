import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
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

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <div className="site-grain" aria-hidden="true" />
      <SiteNav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/components" element={<ComponentsIndex />} />
          <Route path="/components/:slug" element={<ComponentPage />} />
          <Route path="/learn" element={<LearnIndex />} />
          <Route path="/learn/:course" element={<LearnCourse />} />
          <Route path="/learn/:course/:lesson" element={<Suspense fallback={<div className="min-h-screen" />}><LearnLesson /></Suspense>} />
          <Route path="/playground" element={<Suspense fallback={<div className="min-h-screen" />}><Playground /></Suspense>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}
