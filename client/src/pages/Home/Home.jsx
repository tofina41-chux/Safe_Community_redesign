import { useEffect, useState } from 'react';
import { getHealth } from '../../services/api.js';

export default function Home() {
  // 'checking' | 'online' | 'offline'
  const [apiStatus, setApiStatus] = useState('checking');

  useEffect(() => {
    getHealth()
      .then(() => setApiStatus('online'))
      .catch(() => setApiStatus('offline'));
  }, []);

  const statusLabel = {
    checking: 'Checking backend connection…',
    online: 'Backend connected',
    offline: 'Backend not reachable',
  }[apiStatus];

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-primary-50 px-6">
      <div className="max-w-xl text-center">
        <h1 className="text-3xl font-bold text-brand-primary-700 sm:text-4xl">
          Safe Community Kenya
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          Our new website is under development. Please check back soon.
        </p>
        <p
          role="status"
          className="mt-8 inline-block rounded-full bg-white px-4 py-1 text-sm text-slate-600 ring-1 ring-brand-primary-100"
        >
          {statusLabel}
        </p>
      </div>
    </main>
  );
}
