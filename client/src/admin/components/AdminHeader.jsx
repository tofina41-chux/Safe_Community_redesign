
import { Search, Bell, ChevronDown, Menu } from 'lucide-react';

export default function AdminHeader({ onMobileMenu }) {
  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <button
          className="admin-mobile-menu"
          onClick={onMobileMenu}
          aria-label="Open navigation"
          type="button"
        >
          <Menu size={21} />
        </button>

        <div className="admin-breadcrumb">
          <span>Safe Community Kenya</span>
          <span className="admin-breadcrumb-divider">/</span>
          <strong>Administration</strong>
        </div>
      </div>

      <div className="admin-header-actions">
        <button
          className="admin-icon-button"
          aria-label="Search"
          type="button"
        >
          <Search size={19} />
        </button>

        <button
          className="admin-icon-button admin-notification"
          aria-label="Notifications"
          type="button"
        >
          <Bell size={19} />
          <span />
        </button>

        <button className="admin-user-profile" type="button">
          <div className="admin-avatar">A</div>

          <div className="admin-user-details">
            <strong>Administrator</strong>
            <span>Website Manager</span>
          </div>

          <ChevronDown size={16} />
        </button>
      </div>
    </header>
  );
}
