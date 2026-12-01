import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { mainNav, donateNav } from '../../utils/navigation.js';

const linkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-brand-primary-50 text-brand-primary-700'
      : 'text-slate-700 hover:bg-slate-100 hover:text-brand-primary-700'
  }`;

export default function Header() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu after navigating.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Text wordmark until the organisation's current logo file is added. */}
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-brand-primary-700">
          <span aria-hidden="true" className="h-3 w-3 rounded-full bg-brand-secondary-500" />
          {t('orgName')}
        </Link>

        <nav aria-label={t('menu.label')} className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <NavLink key={item.key} to={item.path} className={linkClass}>
              {t(`nav.${item.key}`)}
            </NavLink>
          ))}
          <Link
            to={donateNav.path}
            className="ml-2 rounded-md bg-brand-secondary-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
          >
            {t('nav.donate')}
          </Link>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t('menu.close') : t('menu.open')}
          onClick={() => setOpen((value) => !value)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={t('menu.label')} className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 lg:hidden">
          <ul className="flex flex-col gap-1">
            {mainNav.map((item) => (
              <li key={item.key}>
                <NavLink to={item.path} className={(state) => `block ${linkClass(state)}`}>
                  {t(`nav.${item.key}`)}
                </NavLink>
              </li>
            ))}
            <li>
              <Link to={donateNav.path} className="mt-2 block rounded-md bg-brand-secondary-700 px-4 py-2 text-center text-sm font-semibold text-white">
                {t('nav.donate')}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}