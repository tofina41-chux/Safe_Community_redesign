import { useMemo, useState } from 'react';
import {
  Plus,
  Search,
  FileText,
  Eye,
  Edit3,
  Trash2,
  MoreHorizontal,
  CalendarDays,
  Filter,
} from 'lucide-react';

const initialArticles = [
  {
    id: 1,
    title: 'Empowering Communities Through Skills Development',
    category: 'Programmes',
    author: 'Admin',
    date: '2026-11-28',
    status: 'Published',
    views: 248,
  },
  {
    id: 2,
    title: 'Building Opportunities for Young People',
    category: 'Community Stories',
    author: 'Editor',
    date: '2026-11-25',
    status: 'Draft',
    views: 0,
  },
  {
    id: 3,
    title: 'Our Community Outreach Activities',
    category: 'News',
    author: 'Admin',
    date: '2026-11-20',
    status: 'Published',
    views: 132,
  },
];

const statusStyles = {
  Published: 'bg-green-100 text-green-700',
  Draft: 'bg-amber-100 text-amber-700',
  Scheduled: 'bg-blue-100 text-blue-700',
};

export default function News() {
  const [articles, setArticles] = useState(initialArticles);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(search.toLowerCase()) ||
        article.category.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === 'All' || article.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [articles, search, statusFilter]);

  const publishedCount = articles.filter(
    (article) => article.status === 'Published'
  ).length;

  const draftCount = articles.filter(
    (article) => article.status === 'Draft'
  ).length;

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to remove this article from the demo list?'
    );

    if (confirmed) {
      setArticles((current) =>
        current.filter((article) => article.id !== id)
      );
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <p className="admin-eyebrow">CONTENT MANAGEMENT</p>
          <h1>News & Stories</h1>
          <p>
            Create, organise and manage updates from Safe Community Kenya.
          </p>
        </div>

        <button className="admin-primary-button" type="button">
          <Plus size={18} />
          Create Article
        </button>
      </div>

      <div className="admin-stat-grid  admin-stat-grid-three">
        <div className="admin-stat-card">
          <div className="admin-stat-icon blue">
            <FileText size={21} />
          </div>
          <div>
            <span>Total Articles</span>
            <strong>{articles.length}</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon green">
            <Eye size={21} />
          </div>
          <div>
            <span>Published</span>
            <strong>{publishedCount}</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon orange">
            <Edit3 size={21} />
          </div>
          <div>
            <span>Drafts</span>
            <strong>{draftCount}</strong>
          </div>
        </div>
      </div>

      <section className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>All Articles</h2>
            <p>Manage your organisation's news and stories.</p>
          </div>
        </div>

        <div className="admin-toolbar">
          <div className="admin-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search articles..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="admin-filter">
            <Filter size={17} />
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All statuses</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
              <option value="Scheduled">Scheduled</option>
            </select>
          </div>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Article</th>
                <th>Category</th>
                <th>Author</th>
                <th>Date</th>
                <th>Status</th>
                <th>Views</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredArticles.map((article) => (
                <tr key={article.id}>
                  <td>
                    <div className="article-title-cell">
                      <div className="article-file-icon">
                        <FileText size={18} />
                      </div>
                      <strong>{article.title}</strong>
                    </div>
                  </td>

                  <td>{article.category}</td>
                  <td>{article.author}</td>

                  <td>
                    <span className="admin-date">
                      <CalendarDays size={14} />
                      {article.date}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`admin-status ${
                        statusStyles[article.status] ||
                        'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {article.status}
                    </span>
                  </td>

                  <td>{article.views}</td>

                  <td>
                    <div className="admin-row-actions">
                      <button
                        type="button"
                        title="Edit article"
                        onClick={() =>
                          alert('The article editor is our next step.')
                        }
                      >
                        <Edit3 size={16} />
                      </button>

                      <button
                        type="button"
                        title="Delete article"
                        onClick={() => handleDelete(article.id)}
                      >
                        <Trash2 size={16} />
                      </button>

                      <button type="button" title="More actions">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredArticles.length === 0 && (
                <tr>
                  <td colSpan="7" className="admin-empty-state">
                    No articles match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="admin-table-footer">
          Showing {filteredArticles.length} of {articles.length} articles
        </div>
      </section>
    </div>
  );
}