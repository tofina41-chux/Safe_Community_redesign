// Same-origin "/api" by default (proxied to the backend in development).
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export async function apiGet(path) {
  const response = await fetch(`${API_BASE_URL}/api${path}`, {
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

export const getHealth = () => apiGet('/health');
