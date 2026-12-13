
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  FileText,
  Eye,
  Edit3,
  Trash2,
  CalendarDays,
  Filter,
} from 'lucide-react';

import {
  getNewsArticles,
  deleteNewsArticle,
} from '../../services/newsService.js';

const statusStyles = {
  published: 'bg-green-100 text-green-700',
  draft: 'bg-amber-100 text-amber-700',
  in_review: 'bg-blue-100 text-blue-700',
  changes_requested: 'bg-orange-100 text-orange-700',
  archived: 'bg-slate-100 text-slate-600',
};

const statusLabels = {
  published: 'Published',
  draft: 'Draft',
  in_review: 'In Review',
  changes_requested: 'Changes Requested',
  archived: 'Archived',
};

function formatDate(date) {
  if (!date) return '—';

  return new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function News() {
  const navigate = useNavigate();

  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  async function loadArticles() {
    try {
      setLoading(true);
      setError('');

      const data = await getNewsArticles();
      setArticles(data);
    } catch (err) {
      setError(err.message || 'Unable to load articles.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadArticles();
  }, []);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesSearch = article.title
        ?.toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === 'All' || article.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [articles, search, statusFilter]);

  const publishedCount = articles.filter(
    (article) => article.status === 'published'
  ).length;

  const draftCount = articles.filter(
    (article) => article.status === 'draft'
  ).length;

  function handleCreate() {
    navigate('/admin/news/new');
  }

  function handleEdit(articleId) {
    navigate(`/admin/news/${articleId}/edit`);
  }

  async function handleDelete(article) {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${article.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(article.id);
      setError('');

      await deleteNewsArticle(article.id);

      setArticles((current) =>
        current.filter((item) => item.id !== article.id)
      );
    } catch (err) {
      setError(err.message || 'Unable to delete this article.');
    } finally {
      setDeletingId(null);
    }
  }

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

        <button
          className="admin-primary-button"
          type="button"
          onClick={handleCreate}
        >
          <Plus size={18} />
          Create Article
        </button>
      </div>

      <div className="admin-stat-grid admin-stat-grid-three">
        <div className="admin-stat-card">
          <div className="admin-stat-icon blue">
            <FileText size={21} />
          </div>
          <div>
            <span>Total Articles</span>
            <strong>{loading ? '—' : articles.length}</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon green">
            <Eye size={21} />
          </div>
          <div>
            <span>Published</span>
            <strong>{loading ? '—' : publishedCount}</strong>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon orange">
            <Edit3 size={21} />
          </div>
          <div>
            <span>Drafts</span>
            <strong>{loading ? '—' : draftCount}</strong>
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
              <option value="published">Published</option>
              <option value="draft">Draft</option>
              <option value="in_review">In Review</option>
              <option value="changes_requested">Changes Requested</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>

        {error && (
          <div className="admin-empty-state" role="alert">
            {error}
          </div>
        )}

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Article</th>
                <th>Author ID</th>
                <th>Date Created</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="admin-empty-state">
                    Loading articles...
                  </td>
                </tr>
              ) : error && articles.length === 0 ? (
                <tr>
                  <td colSpan="5" className="admin-empty-state">
                    Articles could not be loaded.
                  </td>
                </tr>
              ) : filteredArticles.length > 0 ? (
                filteredArticles.map((article) => (
                  <tr key={article.id}>
                    <td>
                      <div className="article-title-cell">
                        <div className="article-file-icon">
                          <FileText size={18} />
                        </div>
                        <strong>{article.title}</strong>
                      </div>
                    </td>

                    <td>{article.author_id || 'System'}</td>

                    <td>
                      <span className="admin-date">
                        <CalendarDays size={14} />
                        {formatDate(article.created_at)}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`admin-status ${
                          statusStyles[article.status] ||
                          'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {statusLabels[article.status] || article.status}
                      </span>
                    </td>

                    <td>
                      <div className="admin-row-actions">
                        <button
                          type="button"
                          title="Edit article"
                          aria-label={`Edit ${article.title}`}
                          onClick={() => handleEdit(article.id)}
                        >
                          <Edit3 size={16} />
                        </button>

                        <button
                          type="button"
                          title="Delete article"
                          aria-label={`Delete ${article.title}`}
                          disabled={deletingId === article.id}
                          onClick={() => handleDelete(article)}
                        >
                          {deletingId === article.id ? (
                            <span>...</span>
                          ) : (
                            <Trash2 size={16} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="admin-empty-state">
                    No articles found. Create your first article to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!loading && !error && (
          <div className="admin-table-footer">
            Showing {filteredArticles.length} of {articles.length} articles
          </div>
        )}
      </section>
    </div>
  );
}
