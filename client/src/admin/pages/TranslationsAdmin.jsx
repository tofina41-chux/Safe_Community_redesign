
import { useMemo, useState } from 'react';

const languages = [
  { code: 'en', name: 'English', native: 'English', flag: 'EN', status: 'Default' },
  { code: 'sw', name: 'Swahili', native: 'Kiswahili', flag: 'SW', status: 'Active' },
  { code: 'fr', name: 'French', native: 'Français', flag: 'FR', status: 'Active' },
  { code: 'de', name: 'German', native: 'Deutsch', flag: 'DE', status: 'Active' },
];

const initialTranslations = [
  {
    id: 1,
    section: 'Homepage',
    key: 'hero_title',
    english: 'Building stronger communities together',
    sw: 'Kujenga jamii imara pamoja',
    fr: 'Construire des communautés plus fortes ensemble',
    de: 'Gemeinsam stärkere Gemeinschaften aufbauen',
    status: 'Complete',
  },
  {
    id: 2,
    section: 'Homepage',
    key: 'hero_description',
    english: 'Working with communities to create lasting positive change.',
    sw: 'Kushirikiana na jamii kuleta mabadiliko chanya ya kudumu.',
    fr: 'Collaborer avec les communautés pour créer un changement positif durable.',
    de: 'Zusammenarbeit mit Gemeinschaften für nachhaltige positive Veränderungen.',
    status: 'Complete',
  },
  {
    id: 3,
    section: 'About Us',
    key: 'about_title',
    english: 'Who We Are',
    sw: 'Sisi Ni Nani',
    fr: 'Qui sommes-nous',
    de: '',
    status: 'Needs Review',
  },
  {
    id: 4,
    section: 'Programmes',
    key: 'programmes_title',
    english: 'Our Programmes',
    sw: 'Programu Zetu',
    fr: '',
    de: '',
    status: 'In Progress',
  },
  {
    id: 5,
    section: 'Contact',
    key: 'contact_title',
    english: 'Get in Touch',
    sw: 'Wasiliana Nasi',
    fr: 'Contactez-nous',
    de: 'Kontaktieren Sie uns',
    status: 'Complete',
  },
  {
    id: 6,
    section: 'Donations',
    key: 'donate_title',
    english: 'Support Our Work',
    sw: 'Saidia Kazi Yetu',
    fr: '',
    de: '',
    status: 'In Progress',
  },
];

function TranslationsAdmin() {
  const [translations, setTranslations] = useState(initialTranslations);
  const [search, setSearch] = useState('');
  const [activeLanguage, setActiveLanguage] = useState('all');
  const [activeStatus, setActiveStatus] = useState('All');

  const statusFilters = ['All', 'Complete', 'In Progress', 'Needs Review'];

  const getCompletion = (languageCode) => {
    const completed = translations.filter(
      (item) => item[languageCode]?.trim()
    ).length;

    return translations.length
      ? Math.round((completed / translations.length) * 100)
      : 0;
  };

  const completeCount = translations.filter(
    (item) => item.status === 'Complete'
  ).length;

  const filteredTranslations = useMemo(() => {
    return translations.filter((item) => {
      const matchesSearch =
        `${item.section} ${item.key} ${item.english}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        activeStatus === 'All' || item.status === activeStatus;

      const matchesLanguage =
        activeLanguage === 'all' ||
        !item[activeLanguage]?.trim();

      return matchesSearch && matchesStatus && matchesLanguage;
    });
  }, [translations, search, activeStatus, activeLanguage]);

  const handleTranslationChange = (id, languageCode, value) => {
    setTranslations((current) =>
      current.map((item) => {
        if (item.id !== id) return item;

        const updated = { ...item, [languageCode]: value };

        const requiredLanguages = ['sw', 'fr', 'de'];
        const allFilled = requiredLanguages.every(
          (code) => updated[code]?.trim()
        );

        const anyMissing = requiredLanguages.some(
          (code) => !updated[code]?.trim()
        );

        updated.status = allFilled
          ? 'Complete'
          : anyMissing
            ? 'In Progress'
            : 'Needs Review';

        return updated;
      })
    );
  };

  return (
    <div className="admin-page translations-admin">
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">MULTILINGUAL WEBSITE MANAGEMENT</span>
          <h1>Translations</h1>
          <p>Manage website content across English, Kiswahili, French and German.</p>
        </div>

        <button
          type="button"
          className="admin-primary-button"
          onClick={() =>
            window.alert('New translation entries will be connected to the database later.')
          }
        >
          + Add Translation
        </button>
      </div>

      <div className="translations-language-grid">
        {languages.map((language) => {
          const completion =
            language.code === 'en' ? 100 : getCompletion(language.code);

          return (
            <article className="translations-language-card" key={language.code}>
              <div className="translations-language-top">
                <span className="translations-language-flag">
                  {language.flag}
                </span>
                <span className={`translations-language-status ${language.status.toLowerCase()}`}>
                  {language.status}
                </span>
              </div>

              <h3>{language.name}</h3>
              <p>{language.native}</p>

              <div className="translations-progress-label">
                <span>Content coverage</span>
                <strong>{completion}%</strong>
              </div>

              <div className="translations-progress-track">
                <div
                  className="translations-progress-fill"
                  style={{ width: `${completion}%` }}
                />
              </div>
            </article>
          );
        })}
      </div>

      <div className="translations-summary-grid">
        <div className="translations-summary-card">
          <strong>{translations.length.toString().padStart(2, '0')}</strong>
          <span>Content Entries</span>
        </div>

        <div className="translations-summary-card">
          <strong>{completeCount.toString().padStart(2, '0')}</strong>
          <span>Complete Entries</span>
        </div>

        <div className="translations-summary-card">
          <strong>
            {translations.filter((item) => item.status === 'In Progress').length
              .toString()
              .padStart(2, '0')}
          </strong>
          <span>In Progress</span>
        </div>

        <div className="translations-summary-card">
          <strong>
            {translations.filter((item) => item.status === 'Needs Review').length
              .toString()
              .padStart(2, '0')}
          </strong>
          <span>Needs Review</span>
        </div>
      </div>

      <section className="admin-panel translations-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Website Translation Entries</h2>
            <p>Review and update translated website content.</p>
          </div>

          <span className="translations-count">
            {filteredTranslations.length} entries
          </span>
        </div>

        <div className="translations-toolbar">
          <div className="translations-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search content, section or key..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={activeLanguage}
            onChange={(event) => setActiveLanguage(event.target.value)}
            aria-label="Filter by missing language"
          >
            <option value="all">All language gaps</option>
            <option value="sw">Missing Kiswahili</option>
            <option value="fr">Missing French</option>
            <option value="de">Missing German</option>
          </select>

          <div className="translations-filters">
            {statusFilters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={activeStatus === filter ? 'active' : ''}
                onClick={() => setActiveStatus(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="translations-entry-list">
          {filteredTranslations.length > 0 ? (
            filteredTranslations.map((item) => (
              <article className="translations-entry-card" key={item.id}>
                <div className="translations-entry-heading">
                  <div>
                    <span className="translations-section-label">
                      {item.section}
                    </span>
                    <h3>{item.key}</h3>
                  </div>

                  <span
                    className={`translations-entry-status ${
                      item.status.toLowerCase().replaceAll(' ', '-')
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="translations-fields">
                  <div className="translations-field">
                    <label>English (Source)</label>
                    <textarea
                      value={item.english}
                      readOnly
                      rows={2}
                    />
                  </div>

                  <div className="translations-field">
                    <label>Kiswahili</label>
                    <textarea
                      value={item.sw}
                      onChange={(event) =>
                        handleTranslationChange(item.id, 'sw', event.target.value)
                      }
                      placeholder="Enter Kiswahili translation..."
                      rows={2}
                    />
                  </div>

                  <div className="translations-field">
                    <label>French</label>
                    <textarea
                      value={item.fr}
                      onChange={(event) =>
                        handleTranslationChange(item.id, 'fr', event.target.value)
                      }
                      placeholder="Enter French translation..."
                      rows={2}
                    />
                  </div>

                  <div className="translations-field">
                    <label>German</label>
                    <textarea
                      value={item.de}
                      onChange={(event) =>
                        handleTranslationChange(item.id, 'de', event.target.value)
                      }
                      placeholder="Enter German translation..."
                      rows={2}
                    />
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="translations-empty-state">
              <span>文</span>
              <h3>No translation entries found</h3>
              <p>Try changing your search or language filters.</p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setActiveLanguage('all');
                  setActiveStatus('All');
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="translations-notice">
        <span>ⓘ</span>
        <p>
          <strong>Translation preview:</strong> These entries are sample content.
          Changes currently exist only in this browser session. Persistent
          translation storage, language switching on the public website and
          translation approval workflows will be implemented later.
        </p>
      </div>
    </div>
  );
}

export default TranslationsAdmin;
