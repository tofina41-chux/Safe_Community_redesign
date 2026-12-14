
import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../navigation/Header.jsx';
import Footer from './Footer.jsx';

export default function Layout() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  // Return to the top when navigating between public pages.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prefersReducedMotion ? 'instant' : 'smooth',
    });
  }, [pathname]);

  return (
    <div className="public-site flex min-h-screen flex-col bg-white text-slate-900">
      {/* Accessibility: skip directly to page content */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-brand-primary-700 focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-primary-500"
      >
        {t('skipToContent')}
      </a>

      <Header />

      <main
        id="main"
        className="w-full flex-1"
        tabIndex="-1"
      >
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
