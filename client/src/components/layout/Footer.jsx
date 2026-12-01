import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { mainNav, donateNav } from '../../utils/navigation.js';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-2">
        <div>
          <p className="text-lg font-bold text-brand-primary-700">{t('orgName')}</p>
          <p className="mt-2 text-sm text-slate-600">{t('footer.contactDetails')}</p>
        </div>
        <nav aria-label={t('footer.explore')}>
          <p className="text-sm font-semibold text-slate-900">{t('footer.explore')}</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
            {[...mainNav, donateNav].map((item) => (
              <li key={item.key}>
                <Link to={item.path} className="text-slate-600 hover:text-brand-primary-700 hover:underline">
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {t('orgName')} · {t('footer.underDevelopment')}
      </p>
    </footer>
  );
}