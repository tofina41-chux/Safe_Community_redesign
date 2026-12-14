
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { mainNav, donateNav } from '../../utils/navigation.js';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="mt-12 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-9 sm:px-8 md:grid-cols-[1.2fr_1fr] md:items-center">

        {/* Official organisation logo */}
        <div>
          <Link
            to="/"
            aria-label={`${t('orgName')} - Home`}
            className="inline-flex items-center transition-opacity hover:opacity-85"
          >
            <img
              src="/assets/branding/logo.png"
              alt="Safe Community Kenya"
              className="h-14 w-auto max-w-[220px] object-contain"
            />
          </Link>

          <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
            {t('footer.contactDetails')}
          </p>

          <Link
            to={donateNav.path}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-secondary-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-secondary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            {t('nav.donate')}
            <span aria-hidden="true" className="text-brand-orange-300">
              ↗
            </span>
          </Link>
        </div>

        {/* Footer navigation */}
        <nav aria-label={t('footer.explore')}>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-sky-300">
            {t('footer.explore')}
          </p>

          <ul className="grid grid-cols-2 gap-x-5 gap-y-2.5 text-sm sm:grid-cols-3">
            {[...mainNav, donateNav].map((item) => (
              <li key={item.key}>
                <Link
                  to={item.path}
                  className="inline-block text-slate-400 transition-colors duration-200 hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange-400"
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-800 px-5 py-4 text-center text-xs text-slate-500 sm:flex sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {t('orgName')}.
        </p>

        <p className="mt-1 text-slate-500 sm:mt-0">
          {t('footer.underDevelopment')}
        </p>
      </div>
    </footer>
  );
}
