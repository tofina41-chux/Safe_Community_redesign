# Architecture

## Responsibilities

**Frontend (`client/`)** – React single-page application: rendering, routing (React Router), forms, accessibility, responsiveness, and (later) translations. It holds no secrets and no business rules that need trusting.

**Backend (`server/`)** – Express REST API: validation, business logic, content management endpoints for the admin dashboard, and (later) authentication, uploads and payment integrations. It is the only layer that will talk to the database and third-party services.

## Communication

- The browser calls the backend over REST with JSON under the `/api` prefix.
- **Development:** the Vite dev server proxies `/api/*` to the backend (`VITE_API_PROXY_TARGET`, default `http://localhost:5000`), so the frontend uses same-origin relative URLs. The backend also has CORS configured for `CLIENT_ORIGIN` (default `http://localhost:5173`) and returns `403` for other browser origins.
- **Production:** not decided (see pending decisions). The frontend supports either same-origin `/api` or an absolute `VITE_API_BASE_URL`.

## Application structure

- Client: `pages/` (one folder per public page), `admin/` (separate area for the dashboard), `components/` (shared UI by purpose), `services/` (API calls), `routes/`, `hooks/`, `context/`, `utils/`, `i18n/locales/{en,sw,fr,de}`.
- Server: `routes/` → `controllers/` → `services/` (business logic) → `models/` (when a database is chosen), with `middleware/`, `validators/`, `config/`, `utils/` alongside. `app.js` builds the Express app; `server.js` only starts listening, so the app can be tested without opening a port.
- Errors flow to one central handler (`middleware/errorHandler.js`) returning `{ "status": "error", "message": ... }`.

## Technical decisions made in this foundation

- **Tailwind CSS v4** via the `@tailwindcss/vite` plugin; provisional design tokens in the `@theme` block of `client/src/index.css`.
- **ES modules** (`"type": "module"`) in both client and server.
- **Express 5**, which forwards errors from async handlers to the error middleware automatically.
- **npm scripts + `concurrently`** at the root to run both apps; no workspaces yet, each package has its own `node_modules`.

## Decisions still pending

1. Database engine and hosting (depends on the available hosting environment).
2. Production deployment layout: same domain with `/api` reverse proxy vs separate API subdomain; hosting provider.
3. Admin authentication and roles for the communication lead and development team.
4. Content/media storage (local disk vs object storage) and upload limits.
5. Payment providers for donations (including M-Pesa) and compliance needs.
6. i18n library and how translated content is managed in the admin dashboard.
7. TypeScript adoption, linting/formatting rules, automated testing and CI/CD.
8. Email provider for contact and application forms.
9. Official brand colours, fonts and new logo.
