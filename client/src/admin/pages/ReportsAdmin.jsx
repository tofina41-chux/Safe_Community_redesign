
import { useMemo, useState } from 'react';

const initialReports = [
  {
    id: 1,
    title: 'Annual Impact Report 2025',
    category: 'Annual Reports',
    date: '15 Nov 2025',
    format: 'PDF',
    size: '2.4 MB',
    status: 'Published',
    description: 'A summary of the organisation’s activities, achievements and impact during 2025.',
  },
  {
    id: 2,
    title: 'Community Needs Assessment',
    category: 'Research',
    date: '20 Sep 2025',
    format: 'PDF',
    size: '1.8 MB',
    status: 'Published',
    description: 'Findings from community consultations and needs assessment activities.',
  },
  {
    id: 3,
    title: 'Programme Evaluation Report',
    category: 'Evaluation Reports',
    date: '08 Aug 2025',
    format: 'PDF',
    size: '3.1 MB',
    status: 'Published',
    description: 'An evaluation of programme implementation, outcomes and lessons learned.',
  },
  {
    id: 4,
    title: 'Strategic Plan 2026–2028',
    category: 'Strategic Documents',
    date: '10 Dec 2025',
    format: 'PDF',
    size: '1.2 MB',
    status: 'Draft',
    description: 'A draft framework outlining organisational priorities and strategic direction.',
  },
  {
    id: 5,
    title: 'Financial Accountability Summary',
    category: 'Financial Reports',
    date: '03 Jul 2025',
    format: 'PDF',
    size: '980 KB',
    status: 'Draft',
    description: 'A summary of financial accountability and resource utilisation.',
  },
];

function ReportsAdmin() {
  const [reports, setReports] = useState(initialReports);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Published', 'Draft'];

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const matchesStatus =
        activeFilter === 'All' || report.status === activeFilter;

      const searchText =
        `${report.title} ${report.category} ${report.format}`.toLowerCase();

      return matchesStatus && searchText.includes(search.toLowerCase());
    });
  }, [reports, search, activeFilter]);

  const publishedCount = reports.filter(
    (report) => report.status === 'Published'
  ).length;

  const draftCount = reports.filter(
    (report) => report.status === 'Draft'
  ).length;

  const handleToggleStatus = (id) => {
    setReports((currentReports) =>
      currentReports.map((report) =>
        report.id === id
          ? {
              ...report,
              status:
                report.status === 'Published' ? 'Draft' : 'Published',
            }
          : report
      )
    );
  };

  return (
    <div className="admin-page reports-admin">
      <div className="admin-page-heading">
        <div>
          <span className="admin-eyebrow">KNOWLEDGE &amp; RESOURCES</span>
          <h1>Reports &amp; Publications</h1>
          <p>Manage organisational reports, research and downloadable publications.</p>
        </div>

        <button
          type="button"
          className="admin-primary-button"
          onClick={() =>
            window.alert('Report uploads will be connected to Supabase Storage later.')
          }
        >
          + Upload Document
        </button>
      </div>

      <div className="reports-stats-grid">
        <div className="reports-stat-card">
          <span className="reports-stat-icon reports-icon-blue">▤</span>
          <div>
            <strong>{reports.length.toString().padStart(2, '0')}</strong>
            <span>Total Documents</span>
          </div>
        </div>

        <div className="reports-stat-card">
          <span className="reports-stat-icon reports-icon-green">✓</span>
          <div>
            <strong>{publishedCount.toString().padStart(2, '0')}</strong>
            <span>Published</span>
          </div>
        </div>

        <div className="reports-stat-card">
          <span className="reports-stat-icon reports-icon-gold">◷</span>
          <div>
            <strong>{draftCount.toString().padStart(2, '0')}</strong>
            <span>Drafts</span>
          </div>
        </div>

        <div className="reports-stat-card">
          <span className="reports-stat-icon reports-icon-purple">PDF</span>
          <div>
            <strong>
              {reports.filter((report) => report.format === 'PDF').length
                .toString()
                .padStart(2, '0')}
            </strong>
            <span>PDF Documents</span>
          </div>
        </div>
      </div>

      <section className="admin-panel reports-library-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Document Library</h2>
            <p>Organise and manage the resources available on the public website.</p>
          </div>
          <span className="reports-count">
            {filteredReports.length} documents
          </span>
        </div>

        <div className="reports-toolbar">
          <div className="reports-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search documents or categories..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="reports-filters">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={activeFilter === filter ? 'active' : ''}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {filteredReports.length > 0 ? (
          <div className="reports-list">
            {filteredReports.map((report) => (
              <article className="reports-card" key={report.id}>
                <div className="reports-file-icon">
                  <span>{report.format}</span>
                </div>

                <div className="reports-main-details">
                  <div className="reports-title-row">
                    <h3>{report.title}</h3>
                    <span
                      className={`reports-status ${
                        report.status === 'Published' ? 'published' : 'draft'
                      }`}
                    >
                      {report.status}
                    </span>
                  </div>

                  <p className="reports-description">{report.description}</p>

                  <div className="reports-meta">
                    <span>{report.category}</span>
                    <span>Published date: {report.date}</span>
                    <span>{report.format}</span>
                    <span>{report.size}</span>
                  </div>
                </div>

                <div className="reports-actions">
                  <button
                    type="button"
                    className="reports-edit-button"
                    onClick={() =>
                      window.alert('Document editing will be connected later.')
                    }
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="reports-status-button"
                    onClick={() => handleToggleStatus(report.id)}
                  >
                    {report.status === 'Published' ? 'Unpublish' : 'Publish'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="reports-empty-state">
            <span>▤</span>
            <h3>No documents found</h3>
            <p>Try another search term or change the status filter.</p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setActiveFilter('All');
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      <div className="reports-notice">
        <span>ⓘ</span>
        <p>
          <strong>Document library preview:</strong> The listed documents and
          dates are sample content. Actual files, secure uploads, categories
          and public downloads will be connected through Supabase Storage
          and the database.
        </p>
      </div>
    </div>
  );
}

export default ReportsAdmin;
