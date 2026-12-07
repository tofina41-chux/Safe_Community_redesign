
import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar.jsx';
import AdminHeader from '../components/AdminHeader.jsx';
import '../admin.css';

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="admin-shell">
      <div
  className={`admin-sidebar-wrapper ${
    collapsed ? 'collapsed' : ''
  } ${mobileOpen ? 'mobile-open' : ''}`}
>
        <AdminSidebar
  activePath={location.pathname}
  collapsed={collapsed}
  onToggle={() => setCollapsed(!collapsed)}
  onNavigate={() => setMobileOpen(false)}
/>
      </div>

      {mobileOpen && (
        <button
          className="admin-mobile-overlay"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div className={`admin-main ${collapsed ? 'admin-main-expanded' : ''}`}>
        <AdminHeader onMobileMenu={() => setMobileOpen(true)} />

        <main className="admin-content">
          <Outlet />
        </main>

        <footer className="admin-footer">
          <span>© {new Date().getFullYear()} Safe Community Kenya</span>
          <span>Content Management System</span>
        </footer>
      </div>
    </div>
  );
}
