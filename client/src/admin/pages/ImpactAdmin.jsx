
import { useState } from 'react';
import {
  Search,
  Target,
  TrendingUp,
  Users,
  ClipboardCheck,
  MoreHorizontal,
  ArrowUpRight,
  CalendarDays,
  FileText,
  CheckCircle2,
  Clock3,
  CircleAlert,
} from 'lucide-react';

const indicators = [
  {
    id: 1,
    name: 'People reached through community initiatives',
    category: 'Community Development',
    target: 1000,
    actual: 760,
    unit: 'people',
    status: 'On Track',
  },
  {
    id: 2,
    name: 'Youth participating in skills activities',
    category: 'Youth Development',
    target: 500,
    actual: 320,
    unit: 'people',
    status: 'On Track',
  },
  {
    id: 3,
    name: 'Women participating in empowerment activities',
    category: 'Gender & Inclusion',
    target: 400,
    actual: 180,
    unit: 'people',
    status: 'Needs Attention',
  },
  {
    id: 4,
    name: 'Community awareness sessions conducted',
    category: 'Community Engagement',
    target: 40,
    actual: 35,
    unit: 'sessions',
    status: 'On Track',
  },
];

const milestones = [
  {
    id: 1,
    title: 'Community outreach activities',
    description: 'Community engagement milestone',
    date: '15 November 2026',
    status: 'Completed',
  },
  {
    id: 2,
    title: 'Youth skills development review',
    description: 'Programme progress review',
    date: '12 December 2026',
    status: 'Upcoming',
  },
  {
    id: 3,
    title: 'Annual impact assessment',
    description: 'Evaluation and documentation',
    date: '20 December 2026',
    status: 'Upcoming',
  },
];

const reports = [
  {
    id: 1,
    title: 'Annual Impact Report',
    type: 'Impact Report',
    date: 'November 2026',
    status: 'Published',
  },
  {
    id: 2,
    title: 'Programme Progress Review',
    type: 'Evaluation',
    date: 'December 2026',
    status: 'Draft',
  },
  {
    id: 3,
    title: 'Community Engagement Summary',
    type: 'Monitoring Report',
    date: 'October 2026',
    status: 'Published',
  },
];

export default function ImpactAdmin() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredIndicators = indicators.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="admin-page impact-page">

      {/* PAGE HEADING */}
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">MEASUREMENT & ACCOUNTABILITY</p>
          <h1>Impact & M&E</h1>
          <p>
            Monitor programme performance, track results,
            document milestones and manage evaluation reports.
          </p>
        </div>

        <button className="admin-primary-button" type="button">
          <Target size={18} />
          Add Indicator
        </button>
      </div>

      {/* OVERVIEW STATISTICS */}
      <div className="admin-stats-grid impact-stats-grid">

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon blue">
              <Target size={19} />
            </span>
          </div>
          <h2 className="admin-stat-value">12</h2>
          <p className="admin-stat-label">Impact Indicators</p>
          <span className="admin-stat-note">Illustrative data</span>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon green">
              <Users size={19} />
            </span>
          </div>
          <h2 className="admin-stat-value">1,260+</h2>
          <p className="admin-stat-label">People Reached</p>
          <span className="admin-stat-note">Illustrative total</span>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon coral">
              <TrendingUp size={19} />
            </span>
          </div>
          <h2 className="admin-stat-value">76%</h2>
          <p className="admin-stat-label">Overall Progress</p>
          <span className="admin-stat-note">Sample performance</span>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon purple">
              <ClipboardCheck size={19} />
            </span>
          </div>
          <h2 className="admin-stat-value">08</h2>
          <p className="admin-stat-label">Completed Milestones</p>
          <span className="admin-stat-note">Illustrative data</span>
        </div>

      </div>

      {/* INDICATORS */}
      <section className="admin-panel impact-indicators-panel">

        <div className="admin-panel-heading">
          <div>
            <h2>Monitoring Indicators</h2>
            <p>Track actual results against planned targets.</p>
          </div>

          <span className="impact-record-count">
            {filteredIndicators.length} indicators
          </span>
        </div>

        <div className="impact-toolbar">
          <div className="impact-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search indicators..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="On Track">On Track</option>
            <option value="Needs Attention">Needs Attention</option>
          </select>
        </div>

        <div className="impact-indicator-list">
          {filteredIndicators.length > 0 ? (
            filteredIndicators.map((item) => {
              const percentage = Math.min(
                Math.round((item.actual / item.target) * 100),
                100
              );

              return (
                <article className="impact-indicator" key={item.id}>
                  <div className="impact-indicator-heading">
                    <div>
                      <span className="impact-category">
                        {item.category}
                      </span>
                      <h3>{item.name}</h3>
                    </div>

                    <span
                      className={`impact-status ${
                        item.status === 'On Track'
                          ? 'on-track'
                          : 'attention'
                      }`}
                    >
                      {item.status === 'On Track'
                        ? <CheckCircle2 size={13} />
                        : <CircleAlert size={13} />}
                      {item.status}
                    </span>
                  </div>

                  <div className="impact-progress-info">
                    <span>
                      Actual: <strong>{item.actual} {item.unit}</strong>
                    </span>
                    <span>
                      Target: <strong>{item.target} {item.unit}</strong>
                    </span>
                  </div>

                  <div className="impact-progress-track">
                    <div
                      className={`impact-progress-fill ${
                        item.status === 'Needs Attention'
                          ? 'attention-fill'
                          : ''
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <div className="impact-progress-bottom">
                    <span>{percentage}% achieved</span>
                    <button type="button" aria-label={`More options for ${item.name}`}>
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="media-empty-state">
              <Target size={34} />
              <strong>No indicators found</strong>
              <span>Try another search term or status.</span>
            </div>
          )}
        </div>
      </section>

      {/* MILESTONES */}
      <div className="impact-lower-grid">

        <section className="admin-panel impact-milestones-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Milestones & Achievements</h2>
              <p>Track important programme milestones.</p>
            </div>

            <button type="button" className="impact-text-button">
              View all <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="impact-milestone-list">
            {milestones.map((item) => (
              <article className="impact-milestone" key={item.id}>
                <span
                  className={`impact-milestone-icon ${
                    item.status === 'Completed'
                      ? 'completed'
                      : 'upcoming'
                  }`}
                >
                  {item.status === 'Completed'
                    ? <CheckCircle2 size={17} />
                    : <Clock3 size={17} />}
                </span>

                <div className="impact-milestone-details">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span>
                    <CalendarDays size={12} />
                    {item.date}
                  </span>
                </div>

                <span
                  className={`impact-milestone-status ${
                    item.status.toLowerCase()
                  }`}
                >
                  {item.status}
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* REPORTS */}
        <section className="admin-panel impact-reports-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Evaluation & Reports</h2>
              <p>Recent monitoring documents.</p>
            </div>

            <FileText size={19} className="impact-heading-icon" />
          </div>

          <div className="impact-report-list">
            {reports.map((report) => (
              <article className="impact-report" key={report.id}>
                <span className="impact-report-icon">
                  <FileText size={18} />
                </span>

                <div className="impact-report-details">
                  <h3>{report.title}</h3>
                  <p>{report.type} · {report.date}</p>
                </div>

                <span
                  className={`impact-report-status ${
                    report.status.toLowerCase()
                  }`}
                >
                  {report.status}
                </span>
              </article>
            ))}
          </div>

          <button type="button" className="impact-report-button">
            Manage Reports <ArrowUpRight size={15} />
          </button>
        </section>

      </div>

      <div className="impact-disclaimer">
        <CircleAlert size={16} />
        <p>
          The figures, milestones and reports displayed here are
          illustrative placeholders. Replace them with verified
          organisational monitoring and evaluation data before
          publication or donor reporting.
        </p>
      </div>

    </div>
  );
}
