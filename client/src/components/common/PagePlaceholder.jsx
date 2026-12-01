import { useTranslation } from 'react-i18next';

// Shared layout for pages whose real content has not been supplied yet.
// Nothing here is organisational content: only the page title, a short purpose
// line and the sections planned for later phases.
export default function PagePlaceholder({ title, purpose, sections = [] }) {
  const { t } = useTranslation();

  return (
    <>
      <section className="bg-brand-primary-50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <h1 className="text-3xl font-bold text-brand-primary-700 sm:text-4xl">{title}</h1>
          {purpose && <p className="mt-3 max-w-2xl text-lg text-slate-700">{purpose}</p>}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p
          role="note"
          className="rounded-md border-l-4 border-brand-accent-orange bg-orange-50 px-4 py-3 text-sm text-slate-700"
        >
          {t('placeholder.notice')}
        </p>

        {sections.length > 0 && (
          <>
            <h2 className="mt-8 text-lg font-semibold text-slate-900">{t('placeholder.planned')}</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {sections.map((section) => (
                <li key={section} className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-700">
                  {section}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </>
  );
}