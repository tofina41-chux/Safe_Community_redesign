
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const ADMIN_ROLES = [
  'super_admin',
  'admin',
  'editor',
  'contributor',
  'viewer',
];

export default function ProtectedRoute() {
  const { user, profile, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-600">Checking access...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location }}
      />
    );
  }

  if (
    !profile ||
    !profile.is_active ||
    !ADMIN_ROLES.includes(profile.role)
  ) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-800">
          Access denied
        </h1>
        <p className="text-slate-600">
          Your account does not have permission to access this dashboard.
        </p>
      </div>
    );
  }

  return <Outlet />;
}
