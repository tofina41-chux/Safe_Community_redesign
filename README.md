# Safe Community Kenya – Website Redesign

Custom-built website for Safe Community Kenya (`safecommunitykenya.org`). This repository currently contains only the **initial project foundation**: a React frontend, an Express backend, a health-check endpoint and project documentation. Full pages, the admin dashboard, payments and a database come in later, separately approved phases. WordPress is not used.

## Technology stack

| Area | Technology |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, React Router |
| Backend | Node.js, Express, CORS, dotenv (nodemon in development) |
| API | REST (JSON) |
| Version control | Git and GitHub |
| Database | Not selected yet (see `docs/architecture.md`) |

Planned languages: English, Kiswahili, French, German (folders prepared; not implemented).

## Folder structure

```text
Safe_Community_redesign/
├── client/            React + Vite frontend
│   ├── public/        Static files (images, icons)
│   └── src/
│       ├── assets/    images, icons, fonts
│       ├── components/ common, layout, navigation, forms, ui
│       ├── pages/     Home, About, Programmes, Impact, Gallery, News, GetInvolved, Donate, Contact
│       ├── admin/     components, pages, layouts (admin dashboard, later phase)
│       ├── services/  API client code
│       ├── hooks/ context/ routes/ utils/
│       └── i18n/locales/  en, sw, fr, de
├── server/            Express backend
│   └── src/           config, controllers, models, routes, middleware, services, validators, uploads, utils, app.js, server.js
├── docs/              requirements, architecture, api-documentation
├── package.json       Root scripts (run both apps together)
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 8) and npm
- Git

## Installation

```bash
git clone <repository-url> Safe_Community_redesign
cd Safe_Community_redesign
npm run install:all          # installs root, client and server dependencies

cp server/.env.example server/.env
cp client/.env.example client/.env
```

The defaults in the `.env.example` files work for local development. Never commit `.env` files or put secrets in `client/.env` (everything `VITE_`-prefixed is public in the browser).

## Running the project

| Goal | Command (from the repository root) |
| --- | --- |
| Frontend and backend together | `npm run dev` |
| Frontend only | `npm run dev:client` |
| Backend only | `npm run dev:server` |
| Production build of the frontend | `npm run build` |
| Backend without auto-reload | `npm start` |

You can also run `npm run dev` / `npm start` directly inside `client/` or `server/`.

## Local development URLs

| Service | URL |
| --- | --- |
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |
| Health check | http://localhost:5000/api/health |
| Health check via the frontend proxy | http://localhost:5173/api/health |

The frontend home screen shows "Backend connected" when it can reach the health endpoint.

## Environment variables

See `server/.env.example` and `client/.env.example`. No real credentials are included or required at this stage.

## Design tokens

Colours in `client/src/index.css` are **provisional** (sky blue primary, green secondary, red/orange accents) and are not official brand codes. Replace them when the organisation supplies brand guidelines and its new logo.

## Documentation

- `docs/requirements.md` – agreed pages/features and open questions
- `docs/architecture.md` – responsibilities, communication, structure, pending decisions
- `docs/api-documentation.md` – API reference and documentation conventions
