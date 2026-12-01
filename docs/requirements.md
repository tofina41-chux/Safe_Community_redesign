# Requirements

Status key: **Agreed** = stated in the project brief; **To confirm** = needs confirmation from the organisation or development team.

## Audiences (agreed)

Donors and funding organisations, development partners, students seeking internships and attachments, volunteers, general visitors, and people giving financial or material donations.

## Pages (agreed)

1. Home
2. About Us
3. Programmes and Activities
4. Impact and Monitoring & Evaluation
5. Gallery
6. News and Stories
7. Get Involved
8. Donations
9. Contact Us
10. Admin Dashboard

## Major features (agreed)

- Custom-built site (no WordPress) with a React frontend and Express backend.
- Content managed by the organisation's communication lead through the admin dashboard; technical system maintained by the development team.
- Eventual support for English, Kiswahili, French and German.
- Responsive and accessible design.
- Brand direction: sky blue primary, green secondary, red and orange used sparingly; existing logo retained until a new one is supplied.

## Out of scope for the initial foundation

M-Pesa integration, payment processing, admin authentication, database models, media uploads, application submission processing, and full website pages.

## Requirements vs. preferred technical approaches

Requirements in this file are things the organisation needs. The items in the next section are the development team's **preferred technical approaches** (see `docs/architecture.md`). They are not confirmed organisational requirements and are not implemented.

## Data the website will manage (from project planning)

Programmes, news, board members, applications, events, reports and donations. Many of these records are related to each other, which is one reason a relational database is preferred.

## User roles (preferred, to be confirmed)

- **Administrator** – full administrative permissions.
- **Content Editor** – manages approved website content.
- Not everyone should have the same permissions. The communication lead should be able to manage content.
- Applications and personal information must have restricted access.
- Exact permissions per role are still to be defined.

## Preferred technical approaches (not yet confirmed or implemented)

| Area | Preferred approach | Depends on |
| --- | --- | --- |
| Database, auth, storage | Supabase (PostgreSQL, Auth with Row Level Security, Storage); Express kept for custom logic | Hosting compatibility; Supabase plan assessment |
| API location | `safecommunitykenya.org/api` via reverse proxy | Hosting support for Node.js and routing |
| Media | Supabase Storage for images and documents; compare dedicated video hosting | Capacity, limits, backups, costs |
| Donations | Verified M-Pesa Paybill instructions plus link to the confirmed fundraising page; integration later | Details and flow confirmed by the organisation |
| Languages | react-i18next; English (default), Kiswahili, French, German; human review before publication | Reviewers for each language |
| Code quality | JavaScript, ESLint, automated tests, GitHub Actions CI; no TypeScript for now | None |
| Email | Pending | Organisation's existing email arrangements |
| Branding | Sky blue and green, limited red and orange; colours and fonts provisional | Official brand assets |

## Functional notes

- **Media:** only authorised administrators upload and manage website media. Permanent gallery content must not rely on temporary server storage.
- **Donations:** nothing is displayed as payment instructions until the organisation verifies it.
- **Notifications:** the future system should support secure contact-form and application notifications.
- **Translations:** machine-assisted drafts must be human-reviewed before publication.

## Information needed from Safe Community Kenya

1. Official brand assets: new logo (or confirmation to keep the current one), colour codes, fonts.
2. Verified M-Pesa Paybill details and the confirmed fundraising page link, plus the intended donation flow, receipts and reporting needs.
3. Existing email arrangements (domain email, provider, who administers it) and who receives contact-form and application notifications.
4. Final content: programmes, impact and M&E data, board members, events, reports, news, gallery media, contact details and legal text.
5. Who will use the admin dashboard, what each person may do, and who approves content before publishing.
6. How internship, attachment and volunteer applications are collected, reviewed and retained, and the data-protection obligations that apply (for example the Kenya Data Protection Act).
7. Which content must be available in all four languages and who can review translations.
8. Expected volume of photographs and videos, and any existing media archive.
9. Accessibility target and supported browsers/devices.

## Information needed from the hosting provider

1. Whether Node.js applications can be deployed and kept running, and which Node.js versions are supported.
2. Whether a reverse proxy or path-based routing is available so `/api` can reach the Node.js process on `safecommunitykenya.org`.
3. Whether outbound connections to an external managed service (Supabase) are permitted, and any restrictions on environment variables and secrets.
4. SSL/TLS, deployment method (Git, SSH, CI), backups and logs.
5. Disk storage limits, bandwidth limits and any file-size limits.
6. Cost, server region and support arrangements.