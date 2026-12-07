
import {
  FileText,
  Images,
  Eye,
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
} from 'lucide-react';

const stats = [
  {
    label: 'Published Articles',
    value: '24',
    change: 'Content published',
    icon: FileText,
    color: 'blue',
  },
  {
    label: 'Media Files',
    value: '186',
    change: 'Images and videos',
    icon: Images,
    color: 'green',
  },
  {
    label: 'Website Visits',
    value: '2,840',
    change: 'Illustrative data',
    icon: Eye,
    color: 'orange',
  },
  {
    label: 'Programmes',
    value: '08',
    change: 'Programme records',
    icon: Users,
    color: 'purple',
  },
];

const activities = [
  {
    icon: Newspaper,
    title: 'New article published',
    description: 'Community development update',
    time: 'Recently',
    color: 'blue',
  },
  {
    icon: ImagePlus,
    title: 'Media library updated',
    description: 'New activity photographs added',
    time: 'Recently',
    color: 'green',
  },
  {
    icon: CalendarDays,
    title: 'Programme information updated',
    description: 'Programme details revised',
    time: 'Recently',
    color: 'orange',
  },
];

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

export default function Dashboard() {
  return (
    <div className="admin-dashboard">

      <section className="admin-welcome">
        <div>
          <span className="admin-eyebrow">ADMINISTRATION OVERVIEW</span>
          <h1>Good morning, Administrator 👋</h1>
          <p>
            Welcome to your workspace. Here's what's happening
            across your organisation's website.
          </p>
        </div>

        <a href="/admin/news" className="admin-primary-button">
          <Plus size={18} />
          Create new post
        </a>
      </section>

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

              <div className="admin-stat-value">{stat.value}</div>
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
            <button type="button" className="admin-text-button">
              View all <ArrowRight size={15} />
            </button>
          </div>

          <div className="admin-activity-list">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div className="admin-activity-item" key={index}>
                  <div className={`admin-activity-icon ${activity.color}`}>
                    <Icon size={19} />
                  </div>

                  <div className="admin-activity-details">
                    <strong>{activity.title}</strong>
                    <span>{activity.description}</span>
                  </div>

                  <span className="admin-activity-time">
                    <Clock3 size={13} />
                    {activity.time}
                  </span>
                </div>
              );
            })}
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
                <a
                  href={action.path}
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
                </a>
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
            <strong>Your content workspace is taking shape</strong>
            <p>
              Soon you'll manage articles, images, videos, programmes,
              reports and organisational updates directly from here.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
