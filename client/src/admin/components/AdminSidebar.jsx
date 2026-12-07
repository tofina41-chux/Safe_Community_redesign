
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Images,
  Image,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  CalendarDays,
  Users,
  FileBarChart,
  HeartHandshake,
  Languages,
  Settings,
  ChevronLeft,
  ShieldCheck,
  Globe,
  LogOut,
} from 'lucide-react';

const menuGroups = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    ],
  },
  {
    title: 'CONTENT MANAGEMENT',
    items: [
      { label: 'Blogs & News', icon: FileText, path: '/admin/news' },
      { label: 'Media Library', icon: Images, path: '/admin/media' },
      { label: 'Gallery', icon: Image, path: '/admin/gallery' },
      { label: 'Programmes', icon: BriefcaseBusiness, path: '/admin/programmes' },
      { label: 'Impact & M&E', icon: ChartNoAxesCombined, path: '/admin/impact' },
      { label: 'Events', icon: CalendarDays, path: '/admin/events' },
      { label: 'People & Board', icon: Users, path: '/admin/people' },
      { label: 'Reports', icon: FileBarChart, path: '/admin/reports' },
      { label: 'Donations', icon: HeartHandshake, path: '/admin/donations' },
    ],
  },
  {
    title: 'CONFIGURATION',
    items: [
      { label: 'Translations', icon: Languages, path: '/admin/translations' },
      { label: 'Website Settings', icon: Settings, path: '/admin/settings' },
    ],
  },
];

export default function AdminSidebar({
  activePath,
  collapsed,
  onToggle,
  onNavigate,
}) {
  return (
    <aside className={`admin-sidebar ${collapsed ? 'admin-sidebar-collapsed' : ''}`}>
      <div className="admin-sidebar-brand">
        <div className="admin-brand-mark">
          <ShieldCheck size={25} />
        </div>

        {!collapsed && (
          <div className="admin-brand-text">
            <strong>Safe Community</strong>
            <span>KENYA · CMS</span>
          </div>
        )}

        <button
          className="admin-sidebar-toggle"
          onClick={onToggle}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          type="button"
        >
          <ChevronLeft
            size={17}
            className={collapsed ? 'rotate-icon' : ''}
          />
        </button>
      </div>

      <nav className="admin-sidebar-content">
        {menuGroups.map((group) => (
          <div className="admin-menu-group" key={group.title}>
            {!collapsed && (
              <p className="admin-menu-heading">{group.title}</p>
            )}

            {group.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/admin'}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    `admin-menu-link ${isActive ? 'active' : ''}`
                  }
                  title={collapsed ? item.label : undefined}
                >
                  <Icon size={19} strokeWidth={1.8} />

                  {!collapsed && <span>{item.label}</span>}

                  {activePath === item.path && (
                    <span className="admin-active-indicator" />
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="admin-sidebar-footer">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="admin-menu-link"
          title={collapsed ? 'View Website' : undefined}
        >
          <Globe size={19} />
          {!collapsed && <span>View Website</span>}
        </a>

        <button
          type="button"
          className="admin-menu-link admin-logout"
          title="Sign out"
        >
          <LogOut size={19} />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
}
