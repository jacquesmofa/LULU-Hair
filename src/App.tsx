import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import { useReveal } from './lib/reveal';
import { usePageSeo } from './lib/seo';
import { ROUTES, langOf, type RouteKey } from './lib/i18n';
import fr from './content/i18n/fr.json';
import en from './content/i18n/en.json';

const Services = lazy(() => import('./pages/Services'));
const Book = lazy(() => import('./pages/Book'));
const Gallery = lazy(() => import('./pages/Gallery'));
const About = lazy(() => import('./pages/About'));
const Care = lazy(() => import('./pages/Care'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PAGES: Record<RouteKey, React.ComponentType> = { home: Home, services: Services, book: Book, gallery: Gallery, about: About, care: Care, contact: Contact, privacy: Privacy };

function Shell() {
  const { pathname, hash } = useLocation();
  const lang = langOf(pathname);
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  useEffect(() => {
    document.documentElement.lang = lang === 'fr' ? 'fr-CA' : 'en-CA';
  }, [lang]);
  usePageSeo();
  useReveal();
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-royal focus:px-4 focus:py-2 focus:font-semibold focus:text-porcelain">
        {(lang === 'fr' ? fr : en).meta.skip}
      </a>
      <Header />
      <main id="main" key={pathname} className="page-in">
        <Suspense fallback={<div className="min-h-[80vh] bg-porcelain" />}>
          <Routes>
            {(Object.keys(ROUTES) as RouteKey[]).flatMap((k) => {
              const El = PAGES[k];
              return [<Route key={`${k}-fr`} path={ROUTES[k].fr} element={<El />} />, <Route key={`${k}-en`} path={ROUTES[k].en} element={<El />} />];
            })}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={__BASE_PATH__}>
      <Shell />
    </BrowserRouter>
  );
}
