
import { useState } from 'react';
import {
  Search,
  Plus,
  FolderKanban,
  Users,
  CheckCircle2,
  MoreHorizontal,
  CalendarDays,
  ArrowUpRight,
} from 'lucide-react';

const programmes = [
  {
    id: 1,
    title: 'Community Empowerment',
    category: 'Community Development',
    description:
      'Supporting communities through initiatives that strengthen participation, inclusion and local development.',
    status: 'Active',
    beneficiaries: '450+',
    updated: '28 Nov 2026',
    color: 'blue',
  },
  {
    id: 2,
    title: 'Youth Skills Development',
    category: 'Youth Development',
    description:
      'Equipping young people with practical skills, knowledge and opportunities for personal growth.',
    status: 'Active',
    beneficiaries: '320+',
    updated: '24 Nov 2026',
    color: 'green',
  },
  {
    id: 3,
    title: 'Women Empowerment',
    category: 'Gender & Inclusion',
    description:
      'Promoting opportunities for women to participate in social and economic development.',
    status: 'Active',
    beneficiaries: '210+',
    updated: '20 Nov 2026',
    color: 'coral',
  },
  {
    id: 4,
    title: 'Community Health Awareness',
    category: 'Health & Wellbeing',
    description:
      'Promoting awareness and access to information that supports healthier communities.',
    status: 'Draft',
    beneficiaries: '—',
    updated: '18 Nov 2026',
    color: 'purple',
  },
  {
    id: 5,
    title: 'Environmental Awareness',
    category: 'Environment',
    description:
      'Encouraging environmental responsibility and community participation in conservation.',
    status: 'Completed',
    beneficiaries: '180+',
    updated: '10 Nov 2026',
    color: 'green',
  },
];

export default function ProgrammesAdmin() {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');

  const filteredProgrammes = programmes.filter((programme) => {
    const matchesSearch =
      programme.title.toLowerCase().includes(search.toLowerCase()) ||
      programme.category.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      status === 'All' || programme.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CONTENT MANAGEMENT</p>
          <h1>Programmes</h1>
          <p>
            Manage the programmes, projects and initiatives
            showcased on your organisation's website.
          </p>
        </div>

        <button className="admin-primary-button" type="button">
          <Plus size={18} />
          Add Programme
        </button>
      </div>

      <div className="admin-stats-grid programme-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon blue">
              <FolderKanban size={19} />
            </span>
          </div>
          <h2 className="admin-stat-value">08</h2>
          <p className="admin-stat-label">Total Programmes</p>
          <span className="admin-stat-note">Illustrative data</span>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon green">
              <CheckCircle2 size={19} />
            </span>
          </div>
          <h2 className="admin-stat-value">06</h2>
          <p className="admin-stat-label">Active Programmes</p>
          <span className="admin-stat-note">Currently ongoing</span>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-top">
            <span className="admin-stat-icon coral">
              <Users size={19} />
            </span>
          </div>
          <h2 className="admin-stat-value">1,160+</h2>
          <p className="admin-stat-label">Beneficiaries</p>
          <span className="admin-stat-note">Illustrative total</span>
        </div>
      </div>

      <section className="admin-panel programme-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>All Programmes</h2>
            <p>View and organise your programme information.</p>
          </div>
          <span className="programme-count">
            {filteredProgrammes.length} programmes
          </span>
        </div>

        <div className="programme-toolbar">
          <div className="programme-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search programmes..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Draft">Draft</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        {filteredProgrammes.length > 0 ? (
          <div className="programme-grid">
            {filteredProgrammes.map((programme) => (
              <article className="programme-card" key={programme.id}>
                <div className={`programme-card-banner ${programme.color}`}>
                  <FolderKanban size={30} strokeWidth={1.5} />
                  <button
                    type="button"
                    className="programme-menu"
                    aria-label={`More options for ${programme.title}`}
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </div>

                <div className="programme-card-content">
                  <div className="programme-card-topline">
                    <span className="programme-category">
                      {programme.category}
                    </span>
                    <span
                      className={`programme-status ${programme.status.toLowerCase()}`}
                    >
                      {programme.status}
                    </span>
                  </div>

                  <h3>{programme.title}</h3>
                  <p className="programme-description">
                    {programme.description}
                  </p>

                  <div className="programme-card-footer">
                    <span>
                      <Users size={14} />
                      {programme.beneficiaries} beneficiaries
                    </span>
                    <span>
                      <CalendarDays size={14} />
                      {programme.updated}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="programme-view-button"
                  >
                    View details <ArrowUpRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="media-empty-state">
            <FolderKanban size={34} />
            <strong>No programmes found</strong>
            <span>Try a different search term or status.</span>
          </div>
        )}
      </section>
    </div>
  );
}
