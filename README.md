# Safe Community Kenya — Website Redesign

A custom-built website and content management system for **Safe Community Kenya**.

**Production domain:** [safecommunitykenya.org](https://safecommunitykenya.org)

This project is being developed as a modern, responsive website with a public-facing platform and an administrative dashboard. It enables the organisation to present its work, share updates, manage media and publications, and communicate with its audiences.

The project uses a custom React and Node.js architecture. **WordPress is not used.**

---

## 1. Project Overview

The website is designed to serve:

- Community members and the general public.
- Donors, partners and supporters.
- Volunteers, interns and prospective collaborators.
- Organisational staff and authorised content administrators.

The platform consists of two main parts:

1. **Public website** — provides information about the organisation, its programmes, news, impact, gallery, opportunities and ways to support its work.
2. **Admin dashboard** — provides authorised staff with tools to manage website content without directly editing application code.

The project is being developed in phases. Some features are already implemented, while others are still undergoing integration and testing.

## 2. Technology Stack

| Area | Technology |
|---|---|
| Frontend | React, Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router |
| Icons | Lucide React |
| Internationalisation | i18next |
| Backend | Node.js, Express |
| API | REST API, JSON |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| File and media storage | Supabase Storage |
| Environment configuration | dotenv |
| Version control | Git and GitHub |
| Frontend development server | Vite |
| Backend development server | Express |

### Languages

The project is structured to support:

- English (`en`)
- Kiswahili (`sw`)
- French (`fr`)
- German (`de`)

The translation architecture uses a per-content approach. Translation coverage and publishing of translated content should be verified as implementation progresses.

## 3. Project Structure

The repository is organised into frontend, backend, database and documentation responsibilities.

```text
Safe_Community_redesign/
│
├── client/
│   ├── public/
│   │   ├── images/
│   │   └── assets/
│   │       └── branding/
│   │
│   └── src/
│       ├── admin/
│       │   ├── components/
│       │   ├── layouts/
│       │   └── pages/
│       │
│       ├── assets/
│       ├── components/
│       │   ├── common/
│       │   ├── layout/
│       │   ├── navigation/
│       │   ├── forms/
│       │   └── ui/
│       │
│       ├── context/
│       ├── hooks/
│       ├── i18n/
│       │   └── locales/
│       ├── pages/
│       ├── routes/
│       ├── services/
│       ├── utils/
│       ├── App.jsx
│       └── index.css
│
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── uploads/
│       ├── utils/
│       ├── validators/
│       ├── app.js
│       └── server.js
│
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   └── api-documentation.md
│
├── package.json
├── .gitignore
└── README.md
```

This is a guide to the main project areas. Refer to the actual repository when locating individual files, as implementation may introduce additional folders and modules.

### Frontend responsibilities

The `client/` directory contains the public website, reusable interface components, routing, styling, admin dashboard and frontend services.

### Backend responsibilities

The `server/` directory contains the Express application, API routes, middleware, configuration and backend services.

### Documentation

The `docs/` directory contains project requirements, architecture decisions and API documentation.

## 4. Public Website

The public website includes the following main sections:

| Page | Purpose |
|---|---|
| Home | Introduces Safe Community Kenya and its work |
| About | Organisation information and identity |
| Programmes | Programme areas and activities |
| Impact & M&E | Impact information, monitoring, evaluation and reports |
| Gallery | Photos, videos and visual stories |
| News | News, updates and organisational stories |
| Get Involved | Opportunities to participate and collaborate |
| Donate | Financial and material support information |
| Contact | Contact and enquiry information |

### Design direction

The agreed design direction is:

**Modern African Identity + Professional Editorial Design**

The design should communicate local identity, human stories and professional presentation.

### Brand colours

The current working colour palette is:

| Colour | Hex code | Usage |
|---|---|---|
| Blue | `#168bcb` | Primary brand colour |
| Green | `#26965a` | Secondary brand colour |
| Orange | `#f39a32` | Supporting accent |
| Red | `#d94b45` | Supporting accent |

Blue and green are the dominant colours. Orange and red are used more sparingly.

These are the agreed working colours and should be updated if the organisation supplies different official brand guidelines.

### Typography

- **Manrope** — headings.
- **Inter** — body text, navigation and buttons.

### Image and media guidelines

- Prefer authentic organisational photographs and approved media.
- Do not present stock or AI-generated images as actual organisational activities.
- Confirm image usage rights before production.
- Keep public image assets in `client/public/images/`.
- Reference public assets using paths such as `/images/home.jpg`, not `/public/images/home.jpg`.

## 5. Admin Dashboard

The admin dashboard is intended to allow authorised organisational staff to manage website content without editing source code.

The current dashboard sections include:

| Module | Purpose |
|---|---|
| Dashboard | Overview and activity |
| Blogs & News | Manage articles, news and stories |
| Media Library | Manage uploaded media |
| Gallery | Manage gallery albums and media |
| Programmes | Manage programme information |
| Impact & M&E | Manage impact indicators, measurements and milestones |
| Events | Manage events and announcements |
| People | Manage leadership and organisational profiles |
| Reports | Manage reports and publications |
| Donations | Manage donation campaigns and support information |
| Translations | Manage translated content |
| Settings | Manage applicable website settings |

The dashboard includes shared navigation, layout and reusable administrative components.

### Admin roles

The agreed role structure consists of five roles:

| Role | Intended responsibility |
|---|---|
| `super_admin` | Highest-level administrative access |
| `admin` | General administration |
| `editor` | Content review and publishing |
| `contributor` | Content creation and draft submission |
| `viewer` | Read-only access |

Actual permissions must be enforced through the authentication and database security configuration, not only by hiding interface elements.

### Publishing workflow

The agreed publishing workflow is **review-based**:

1. A contributor creates or updates content.
2. Content is submitted for review.
3. An authorised editor or administrator reviews it.
4. Approved content can be published.
5. Changes should be recorded where activity logging is implemented.

## 6. Database and Supabase

Supabase is used for the project's database and authentication infrastructure.

The organisation should retain ownership and billing control of its Supabase project. Developers should receive the access needed to implement and maintain the website.

### Current database areas

The database includes the following tables:

| Table | Purpose |
|---|---|
| `profiles` | User profile and role information |
| `activity_logs` | Administrative activity records |
| `news_posts` | News and article content |
| `media_assets` | Uploaded media information |
| `gallery_albums` | Gallery albums |
| `gallery_album_media` | Media associated with gallery albums |
| `programmes` | Programme information |
| `impact_indicators` | Impact indicators |
| `impact_measurements` | Recorded measurements |
| `milestones` | Organisational milestones |
| `reports` | Reports and publications |
| `events` | Events and announcements |
| `people` | Leadership and organisational profiles |
| `content_translations` | Translated content |
| `donation_campaigns` | Donation campaign information |
| `support_methods` | Available support methods |
| `site_settings` | Website settings |

### Authentication

Supabase Auth is used for administrator authentication.

The authentication workflow includes:

- Administrator login.
- Password reset.
- Password recovery.
- Protected dashboard access.

### Security

- Never commit Supabase credentials or private keys.
- Never expose the Supabase service-role key in frontend code.
- Use Row Level Security (RLS) policies to protect database records.
- Apply role-based access controls.
- Restrict storage access according to the intended permissions.
- Keep sensitive configuration in environment variables.

## 7. Installation and Local Setup

### Prerequisites

- Node.js 20.19+ or 22.12+.
- npm.
- Git.
- Access to the required project environment variables.
- Supabase project access for database-backed development.

### Clone the repository

```bash
git clone <repository-url> Safe_Community_redesign
cd Safe_Community_redesign
```

### Install dependencies

From the repository root:

```bash
npm run install:all
```

This installs dependencies for the root project, frontend and backend.

### Configure environment variables

Create local environment files from the supplied examples:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

On Windows PowerShell, use:

```powershell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

Update the local environment files with the appropriate configuration.

**Important:**

- Never commit `.env` files.
- Never put private keys or secrets in frontend environment variables.
- Variables prefixed with `VITE_` are exposed to the browser.
- Use the environment variable names already defined in the relevant `.env.example` files.

## 8. Running the Application

Run commands from the repository root.

| Task | Command |
|---|---|
| Start frontend and backend | `npm run dev` |
| Start frontend only | `npm run dev:client` |
| Start backend only | `npm run dev:server` |
| Build frontend | `npm run build` |
| Start backend without development auto-reload | `npm start` |

The frontend and backend can also be started independently from their respective directories using the scripts defined in their `package.json` files.

### Local development URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |
| Backend health check | http://localhost:5000/api/health |
| Health check through frontend proxy | http://localhost:5173/api/health |

The Vite development server proxies API requests to the Express backend.

## 9. Database Development

The project uses Supabase migrations to manage database changes.

The Supabase CLI is used for database development and deployment.

Typical workflow:

1. Obtain access to the organisation's Supabase project.
2. Authenticate with the Supabase CLI.
3. Link the local project to the correct Supabase project.
4. Create or update migration files.
5. Review database changes before applying them.
6. Apply migrations to the intended environment.
7. Test database access, RLS policies and application functionality.

Example CLI commands:

```bash
npx supabase login
npx supabase link --project-ref <project-reference>
npx supabase db push
```

Only apply migrations after confirming the linked project and reviewing the changes. Do not run database changes against production without the appropriate approval.

Avoid making untracked manual database changes that are not represented in the migration history.

## 10. Current Implementation Status

The project is being completed in stages. The following is a working development summary, not a guarantee that every feature is production-ready.

| Area | Current status |
|---|---|
| React and Express foundation | Implemented |
| Public website redesign | In progress |
| Shared layout and components | Implemented and being refined |
| Admin dashboard interface | Implemented |
| Supabase authentication | Working |
| Dashboard live data | Initial integration completed |
| News module | Connected to Supabase |
| Gallery module | Connected to Supabase |
| Gallery slideshow | Implemented |
| Impact & M&E page | Redesigned |
| Get Involved page | Redesigned |
| Contact page frontend | Redesigned |
| Donate page frontend | Redesigned |
| Other CMS modules | Further live-data integration and testing required |
| Contact enquiry backend integration | Pending |
| Full integration and regression testing | Pending |
| Final production review and handover | Pending |

### Outstanding work

Before final production handover, the team should:

- Complete integration of the remaining CMS modules.
- Verify content creation, editing, review and publishing workflows.
- Test all public website navigation and links.
- Test administrator roles and permissions.
- Verify database security policies and storage access.
- Complete and test the contact enquiry workflow.
- Confirm official donation details before publishing payment instructions.
- Test responsive layouts on mobile, tablet and desktop.
- Review accessibility, performance and SEO.
- Confirm production environment variables and deployment configuration.
- Update documentation as implementation changes.

## 11. Team Contribution Guidelines

All contributors should work from the same repository and coordinate changes to avoid overwriting one another's work.

### Before making changes

```bash
git pull origin main
```

Check the current branch and working tree before editing files.

### Recommended workflow

1. Pull the latest project changes.
2. Create a branch for the task.
3. Make focused changes.
4. Test the affected page or feature.
5. Review the changes before committing.
6. Push the branch and submit it for review.
7. Merge approved changes into the main branch.

Example:

```bash
git checkout -b feature/page-or-module-name
```

After making changes:

```bash
git status
git add .
git commit -m "Describe the changes"
git push -u origin feature/page-or-module-name
```

Use meaningful commit messages that describe the work completed.

### Collaboration principles

- Do not commit directly to the main branch unless the team has agreed to do so.
- Do not overwrite another contributor's work without coordination.
- Avoid committing generated build folders, dependencies or environment files.
- Keep components reusable where practical.
- Follow the existing design system and brand colours.
- Test affected functionality before submitting changes.
- Document new environment variables, dependencies and setup requirements.
- Do not publish unverified organisational information.

## 12. Testing and Build Checks

Before submitting changes, run the available build command:

```bash
npm run build
```

Also verify:

- The frontend loads without console errors.
- The backend health endpoint responds.
- Routes load correctly.
- Forms behave as expected.
- Images and media load correctly.
- Admin-only routes remain protected.
- Supabase operations behave as expected.
- Mobile layouts remain usable.

A successful build does not automatically mean that every feature or integration has been tested.

## 13. Deployment

The production website is associated with:

[https://safecommunitykenya.org](https://safecommunitykenya.org)

The deployment process must use the organisation-approved hosting and domain configuration.

Before deployment:

- Confirm the production build succeeds.
- Configure production environment variables.
- Confirm the correct Supabase project is linked.
- Apply approved database migrations.
- Verify authentication redirects and allowed origins.
- Confirm storage and database security policies.
- Test the deployed website and administrative dashboard.
- Confirm the domain and HTTPS configuration.

Do not deploy development credentials or test payment details to production.

## 14. Important Development Notes

- This is a custom React and Node.js application, not a WordPress website.
- The frontend and backend are separate application layers.
- Supabase is the database and authentication platform.
- The organisation should retain ownership of its infrastructure.
- Public-facing impact figures must be verified before publication.
- Donation payment details must be officially confirmed before publication.
- Real organisational activities must not be represented using unrelated stock or AI-generated photographs.
- Keep the README and technical documentation updated when the project structure or setup process changes.

## 15. Project Documentation

Additional documentation is maintained in the `docs/` directory:

| File | Description |
|---|---|
| `docs/requirements.md` | Agreed website requirements and features |
| `docs/architecture.md` | Application architecture and technical decisions |
| `docs/api-documentation.md` | API reference and documentation conventions |

---

**Safe Community Kenya Website Redesign**

*Local identity. Human stories. Professional presentation.*