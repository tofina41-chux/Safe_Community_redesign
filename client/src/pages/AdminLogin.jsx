
import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function AdminLogin() {
  const { user, profile, loading, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }

  if (user && profile?.is_active) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    const { error: loginError } = await signIn(email.trim(), password);

    setSubmitting(false);

    if (loginError) {
      setError('Login failed. Check your email and password.');
      return;
    }

    navigate(location.state?.from?.pathname || '/admin', {
      replace: true,
    });
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-slate-800">
            Safe Community Kenya
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Administration Portal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-100"
              placeholder="Enter your email"
            />
          </div>

          
<div>
  <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
    Password
  </label>

  <div className="relative">
    <input
      id="password"
      type={showPassword ? 'text' : 'password'}
      autoComplete="current-password"
      required
      value={password}
      onChange={(event) => setPassword(event.target.value)}
      className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-16 outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-100"
      placeholder="Enter your password"
    />

    <button
      type="button"
      onClick={() => setShowPassword((current) => !current)}
      className="absolute inset-y-0 right-3 text-sm font-medium text-sky-700"
      aria-label={showPassword ? 'Hide password' : 'Show password'}
    >
      {showPassword ? 'Hide' : 'Show'}
    </button>
  </div>

  <div className="mt-2 text-right">
    <Link
      to="/admin/forgot-password"
      className="text-sm font-medium text-sky-700 hover:underline"
    >
      Forgot password?
    </Link>
  </div>
</div>


          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-sky-700 px-4 py-3 font-semibold text-white transition hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          <Link to="/" className="font-medium text-sky-700 hover:underline">
            Return to website
          </Link>
        </p>
      </div>
    </main>
  );
}
