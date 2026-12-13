
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Images,
  Users,
  Plus,
  ArrowUpRight,
  ArrowRight,
  Clock3,
  ImagePlus,
  Newspaper,
  CalendarDays,
  ChartNoAxesCombined,
  MoreHorizontal,
  RefreshCw,
} from 'lucide-react';

import { getDashboardData } from '../../services/dashboardService.js';

const quickActions = [
  {
    title: 'Write a blog post',
    description: 'Share news and community stories',
    icon: FileText,
    path: '/admin/news',
    color: 'blue',
  },
  {
    title: 'Upload media',
    description: 'Add photos and videos',
    icon: Images,
    path: '/admin/media',
    color: 'green',
  },
  {
    title: 'Add a programme',
    description: 'Update organisational programmes',
    icon: ChartNoAxesCombined,
    path: '/admin/programmes',
    color: 'orange',
  },
];

const formatTime = (date) => {
  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return 'Recently';

  return value.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
};

const activityIcon = (action) => {
  const value = action.toLowerCase();

  if (value.includes('media') || value.includes('upload')) return ImagePlus;
  if (value.includes('programme')) return ChartNoAxesCombined;
  if (value.includes('event')) return CalendarDays;

  return Newspaper;
};

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await getDashboardData();
      setData(result);
    } catch (err) {
      console.error('Dashboard loading failed:', err);
      setError('Unable to load dashboard information. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const stats = [
    {
      label: 'Published Articles',
      value: data?.stats.articles,
      change: 'Published news and stories',
      icon: FileText,
      color: 'blue',
    },
    {
      label: 'Media Files',
      value: data?.stats.media,
      change: 'Uploaded media records',
      icon: Images,
      color: 'green',
    },
    {
      label: 'Programmes',
      value: data?.stats.programmes,
      change: 'Programme records',
      icon: Users,
      color: 'orange',
    },
  ];

  return (
    <div className="admin-dashboard">

      <section className="admin-welcome">
        <div>
          <span className="admin-eyebrow">ADMINISTRATION OVERVIEW</span>
          <h1>Welcome back, Administrator</h1>
          <p>
            Here's what's happening across your organisation's website.
          </p>
        </div>

        <Link to="/admin/news" className="admin-primary-button">
          <Plus size={18} />
          Create new post
        </Link>
      </section>

      {error && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p>{error}</p>
          <button
            type="button"
            onClick={loadDashboard}
            className="mt-2 inline-flex items-center gap-2 font-semibold"
          >
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      )}

      <section className="admin-stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article className="admin-stat-card" key={stat.label}>
              <div className="admin-stat-top">
                <div className={`admin-stat-icon ${stat.color}`}>
                  <Icon size={21} />
                </div>
                <MoreHorizontal size={20} className="admin-muted-icon" />
              </div>

              <div className="admin-stat-value">
                {loading ? '...' : stat.value ?? 0}
              </div>

              <div className="admin-stat-label">{stat.label}</div>
              <span className="admin-stat-note">{stat.change}</span>
            </article>
          );
        })}
      </section>

      <section className="admin-dashboard-grid">

        <div className="admin-panel admin-activity-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Recent activity</h2>
              <p>Latest updates in your workspace</p>
            </div>
            <Link to="/admin" className="admin-text-button">
              View all <ArrowRight size={15} />
            </Link>
          </div>

          <div className="admin-activity-list">
            {loading ? (
              <p className="p-4 text-sm text-slate-500">
                Loading recent activity...
              </p>
            ) : data?.activities.length ? (
              data.activities.map((activity) => {
                const Icon = activityIcon(activity.action);

                return (
                  <div className="admin-activity-item" key={activity.id}>
                    <div className="admin-activity-icon blue">
                      <Icon size={19} />
                    </div>

                    <div className="admin-activity-details">
                      <strong>{activity.action}</strong>
                      <span>
                        {activity.entity_type || 'Website update'} · {activity.userName}
                      </span>
                    </div>

                    <span className="admin-activity-time">
                      <Clock3 size={13} />
                      {formatTime(activity.created_at)}
                    </span>
                  </div>
                );
              })
            ) : (
              <p className="p-4 text-sm text-slate-500">
                No activity has been recorded yet.
              </p>
            )}
          </div>
        </div>

        <div className="admin-panel admin-quick-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Quick actions</h2>
              <p>Get things done faster</p>
            </div>
          </div>

          <div className="admin-quick-actions">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  to={action.path}
                  className="admin-quick-action"
                  key={action.title}
                >
                  <div className={`admin-quick-icon ${action.color}`}>
                    <Icon size={20} />
                  </div>

                  <div>
                    <strong>{action.title}</strong>
                    <span>{action.description}</span>
                  </div>

                  <ArrowUpRight size={17} className="admin-muted-icon" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="admin-panel admin-bottom-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Website content</h2>
            <p>Manage the information visitors see</p>
          </div>
        </div>

        <div className="admin-content-notice">
          <div className="admin-content-notice-icon">
            <Images size={24} />
          </div>

          <div>
            <strong>Your content workspace</strong>
            <p>
              Manage articles, images, videos, programmes, reports
              and organisational updates from your administration dashboard.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
