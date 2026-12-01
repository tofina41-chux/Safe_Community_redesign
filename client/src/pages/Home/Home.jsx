import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Audience entry points use only navigation labels; no organisational claims.
const entryPoints = [
  { key: 'programmes', path: '/programmes' },
  { key: 'impact', path: '/impact' },
  { key: 'news', path: '/news' },
  { key: 'getInvolved', path: '/get-involved' },
];

export default function Home() {
  const { t } = useTranslation();

  return (
    <>
      <section className="bg-gradient-to-b from-brand-primary-100 to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-brand-primary-700 sm:text-5xl">
            {t('orgName')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-700">
            Our new website is under development. Final homepage content and design will follow once the
            organisation supplies its copy, images and brand assets.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/donate" className="rounded-md bg-brand-secondary-700 px-5 py-3 font-semibold text-white hover:bg-green-800">
              {t('nav.donate')}
            </Link>
            <Link to="/get-involved" className="rounded-md border border-brand-primary-600 px-5 py-3 font-semibold text-brand-primary-700 hover:bg-brand-primary-50">
              {t('nav.getInvolved')}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {entryPoints.map((item) => (
            <li key={item.key}>
              <Link
                to={item.path}
                className="block h-full rounded-lg border border-slate-200 bg-white p-5 font-semibold text-slate-900 hover:border-brand-primary-500 hover:text-brand-primary-700"
              >
                {t(`nav.${item.key}`)}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}