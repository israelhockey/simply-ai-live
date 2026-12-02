# Simply AI Live

Simply AI Live (simplyailive.com) is a public education brand that teaches everyday beginners and small-business owners how to use AI, and sells two services around it: 24-hour website builds and immersive 3D property walkthroughs.

This repository holds the whole application: the public marketing site, the class booking flow, the free resources, and the private business-management dashboard.

## What is in here

- **Public site** — two persistently A/B-tested home-page experiences (`/` and `/learnaitoday`), class catalog and booking, free starter kit, tips and prompt resources, service pages for 24-hour website design and 3D home tours.
- **Booking flow** — pick a class, pick a time, enter details, confirm. Paid classes are reserved first and a payment link is emailed 24 hours before the session.
- **Service enquiries** — website applications and property-walkthrough requests, each with its own confirmation email.
- **Admin dashboard** (`/admin`) — registrations, enquiries, website applications, starter-kit signups, outreach leads, demo-click tracking, and a full log of every email sent with the exact template used.
- **Email** — transactional confirmations and personalized outreach, sent through a transactional email provider and logged with their rendered HTML.

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | [TanStack Start](https://tanstack.com/start) (React 19, Vite 7, SSR + server functions) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 with semantic design tokens |
| Backend | Supabase (Postgres, auth, row-level security) managed through Lovable Cloud |
| Email | Resend |
| Testing | Bun test |

## Project layout

```text
src/
  routes/            one file per page, plus /api/public/* for unauthenticated endpoints
  components/        UI, including the shared site header/footer and admin tables
  lib/               content modules, validation, server functions, email templates
  integrations/      generated backend client (do not hand-edit)
  assets/            images used by the pages
drizzle/migrations/  SQL migrations applied to the database
supabase/            backend configuration
public/            static files served as-is (tours, favicons, social image)
```

## Running it locally

Requires Node.js and Bun.

```sh
git clone https://github.com/israelhockey/simply-ai-live.git
cd simply-ai-live
bun install
cp .env.example .env   # fill in your own backend values
bun run dev
```

`.env.example` lists the required variable names only. The values that point at a live backend are deliberately not in this repository: copy your own backend URL, publishable key and project id in, and set `VITE_SITE_URL` to wherever you are running it. Email sending and the admin area need their own credentials, which are not part of this snapshot.

## Tests

```sh
bun test
```

The suite covers the website plan rules: pricing, the application form's validation, and the cancellation balance calculation.

## Notes

- This is a snapshot of a project built in [Lovable](https://lovable.dev), so some backend configuration is generated rather than hand-written.
- The database schema and its row-level security policies live in `drizzle/migrations/`.
- Nothing in this repository contains secret keys. If you are deploying it, provision your own backend and email credentials.
