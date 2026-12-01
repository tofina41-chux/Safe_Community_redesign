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

## Decision status

The decisions below were reviewed by the development team. They are **proposed / preferred approaches**, not confirmed organisational requirements, and **none of them is implemented** in the codebase. The current code contains only the foundation (React client, Express server, health check).

| Label | Meaning |
| --- | --- |
| Preferred | Team's preferred direction; still subject to the stated verification |
| Pending | No direction chosen; waiting for information |
| Provisional | Placeholder in use until official assets are supplied |

| # | Topic | Status | Condition / blocker |
| --- | --- | --- | --- |
| 1 | Database and hosting | Preferred: Supabase (PostgreSQL) | Hosting compatibility and Supabase plan assessment |
| 2 | Production API location | Preferred: `safecommunitykenya.org/api` | Hosting must support Node.js and reverse proxy/routing |
| 3 | Admin authentication and roles | Preferred: Supabase Auth + Row Level Security | Depends on decision 1 |
| 4 | Media storage | Preferred: Supabase Storage (images, documents) | Capacity, limits, backups, costs; video hosting to be compared |
| 5 | Payments | Preferred: Paybill instructions + fundraising link first | Organisation must supply verified details |
| 6 | Multilingual support | Preferred: react-i18next | Human review of translations |
| 7 | Development quality | Preferred: JavaScript, ESLint, tests, GitHub Actions CI | None; to be introduced in a later phase |
| 8 | Email provider | Pending | Organisation's existing email arrangements |
| 9 | Branding | Provisional | Official logo, colours and fonts |

## Proposed decisions in detail

### 1. Database and hosting
- **Preferred:** Supabase with PostgreSQL for the database, authentication and storage services. Node.js and Express stay in place for application-specific backend logic.
- **Why PostgreSQL is a strong candidate:** the site will manage programmes, news, board members, applications, events, reports and donations, and these records have relationships.
- **Not done:** no real credentials are connected and no production tables exist. No Supabase client library is installed.
- **To assess before implementation:** whether the hosting environment supports the chosen approach, and which Supabase plan is needed (database size, backups, connection limits, region, pricing).

### 2. Production API architecture
- **Preferred:** serve the API under `safecommunitykenya.org/api`, using a reverse proxy if the hosting environment supports it. This keeps one domain and avoids cross-origin configuration; the client already supports same-origin `/api`.
- **Conditional** on verifying that the host can run a Node.js deployment and route `/api` to it. If not, the fallback is a separate API subdomain (for example `api.safecommunitykenya.org`) with CORS configured, which the client supports through `VITE_API_BASE_URL`. The fallback is an option, not a decision.

### 3. Admin authentication and roles
- **Preferred:** Supabase Auth with appropriate Row Level Security (RLS) policies.
- **Initial roles:**
  - *Administrator* – full administrative permissions.
  - *Content Editor* – manages approved website content (for example the communication lead's day-to-day work).
- Sensitive applications and personal information must have restricted access. The exact permission matrix is still to be defined.
- **Not implemented:** no authentication of any kind exists yet.

### 4. Media storage
- **Preferred:** Supabase Storage for images and documents.
- Permanent gallery content must not depend on temporary server storage (`server/src/uploads/` is a placeholder only and is git-ignored).
- **To assess:** storage capacity, upload limits, access permissions, backups and costs.
- **To compare:** dedicated video hosting options for large video files, rather than assuming all media belongs in one place.
- Only authorised administrators should upload and manage website media.
- **Not implemented:** no upload functionality exists.

### 5. Payments
- **Initial approach:** display verified M-Pesa Paybill instructions and link to the organisation's confirmed fundraising page.
- Automated payment integration (including M-Pesa API integration) will be considered only after the organisation supplies the necessary details and confirms the payment flow.
- No payment details are stored in this repository and none may be displayed until verified by the organisation.

### 6. Multilingual support
- **Preferred library:** react-i18next.
- **Languages:** English (default), Kiswahili, French, German. Locale folders exist under `client/src/i18n/locales/` but are empty.
- Translations must be reviewed by humans before publication.
- How translated content for database-managed pages (news, programmes) is stored and edited is still to be designed.

### 7. Development quality
- Continue with JavaScript for now; **no TypeScript migration** at this stage.
- Use ESLint for code quality.
- Introduce automated testing and GitHub Actions CI. Tooling choices (test frameworks, CI workflow) are to be proposed when this work is scheduled.
- None of this is set up yet.

### 8. Email provider
- **Pending** until the organisation's existing email arrangements are confirmed.
- The future system should support secure notifications for contact-form messages and applications.

### 9. Branding
- Retain the current organisation logo until the new logo is provided.
- Main colours: sky blue and green, with limited red and orange accents.
- All colour codes and fonts remain **provisional** until official brand assets are supplied. The tokens in `client/src/index.css` are placeholders.

## Items that remain open

- Hosting environment: Node.js support, reverse proxy/routing, deployment method, and whether managed external services (Supabase) are acceptable.
- Supabase plan, region and cost assessment.
- Detailed role and permission matrix, and handling of personal data (retention, access, legal obligations).
- Video hosting option.
- Email provider.
- Final testing and CI approach.