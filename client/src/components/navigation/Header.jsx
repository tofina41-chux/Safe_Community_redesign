
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { mainNav, donateNav } from '../../utils/navigation.js';

const linkClass = ({ isActive }) =>
  `relative whitespace-nowrap rounded-lg px-3 py-3 text-sm font-semibold transition-colors duration-200 ${
    isActive
      ? 'text-brand-primary-700'
      : 'text-slate-700 hover:text-brand-primary-700'
  }`;

export default function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[78px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12">

        {/* Official organisation logo */}
        <Link
          to="/"
          aria-label={`${t('orgName')} - Home`}
          className="flex shrink-0 items-center transition-opacity hover:opacity-85"
        >
          <img
            src="/assets/branding/logo.png"
            alt="Safe Community Kenya"
            className="h-12 w-auto max-w-[210px] object-contain sm:h-14"
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label={t('menu.label')}
          className="hidden items-center gap-1 xl:flex"
        >
          {mainNav.map((item) => (
            <NavLink
              key={item.key}
              to={item.path}
              className={linkClass}
            >
              {({ isActive }) => (
                <>
                  {t(`nav.${item.key}`)}
                  <span
                    className={`absolute bottom-1 left-3 right-3 h-[2px] origin-left rounded-full bg-brand-primary-500 transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Donate button */}
        <Link
          to={donateNav.path}
          className="hidden shrink-0 items-center gap-2 rounded-full bg-brand-secondary-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-secondary-800 hover:shadow-md xl:inline-flex"
        >
          {t('nav.donate')}
          <span aria-hidden="true" className="text-brand-orange-300">
            ↗
          </span>
        </Link>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition-colors hover:border-brand-primary-200 hover:bg-brand-primary-50 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t('menu.close') : t('menu.open')}
          onClick={() => setOpen((value) => !value)}
        >
          <svg
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile navigation */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label={t('menu.label')}
          className="border-t border-slate-200 bg-white px-5 pb-6 pt-4 shadow-lg xl:hidden sm:px-8"
        >
          <ul className="mx-auto flex max-w-[1440px] flex-col gap-1">
            {mainNav.map((item) => (
              <li key={item.key}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-brand-primary-50 text-brand-primary-700'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-brand-primary-700'
                    }`
                  }
                >
                  {t(`nav.${item.key}`)}
                </NavLink>
              </li>
            ))}

            <li className="pt-3">
              <Link
                to={donateNav.path}
                className="flex items-center justify-center gap-2 rounded-full bg-brand-secondary-700 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-secondary-800"
              >
                {t('nav.donate')}
                <span aria-hidden="true" className="text-brand-orange-300">
                  ↗
                </span>
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
