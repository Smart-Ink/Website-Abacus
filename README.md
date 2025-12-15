# Smart Ink – Next.js + Builder-ready stack

Smart Ink is a Next.js app router project that mirrors the full customer journey: landing, authentication, dashboard, purchasing, app selection, account management, and support. It is prewired to Supabase auth (email, magic link, SSO), Airtable ticket logging, and n8n automation webhooks and is structured for import into Builder.io.

## Getting started
1. Copy `.env.example` to `.env` and fill in credentials (Supabase, Airtable, n8n, Builder).
2. Install dependencies:
   ```bash
   npm install
   npm run dev
   ```
3. Open `http://localhost:3000`.

> Note: This environment may block npm registry access for scoped packages. If installation fails, mirror the dependencies locally or vendor them before running the app.

## Authenticated flow
- Public route: `/` (landing) and `/builder`.
- Auth pages: `/auth/sign-up`, `/auth/sign-in` (password, magic link, Google SSO), `/logout`.
- Protected pages: `/dashboard`, `/dashboard/purchase`, `/purchase/success`, `/account`.
- Middleware redirects unauthenticated visitors to `/` with `auth=required` query.

Sessions are stored in an HTTP-only cookie (`smartink_session`). API routes proxy to Supabase REST endpoints so you can swap in your Supabase project without additional SDKs.

## Integrations
- **Supabase**: Auth flows live under `app/api/auth/*`. Update `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
- **Airtable**: Support tickets and purchase receipts log to the `SupportTickets` table. Configure `AIRTABLE_API_KEY` and `AIRTABLE_BASE_ID`.
- **n8n**: Webhook URL in `N8N_WEBHOOK_URL` receives purchase/support events via `triggerAutomation`.
- **Builder.io**: See `builder/README.md`. The `/builder` route renders Builder content fetched through the REST API and the UI is built from modular sections ready for block replacement.

## Project structure
- `app/` – App router pages, API routes, and UI sections ready for Builder.
- `components/` – Header and footer shared across pages.
- `lib/` – Integration helpers (Supabase REST helpers, Airtable client, n8n webhook, cookie session parsing).
- `builder/` – Import notes for Builder.io consumers.
- `public/` – Shared assets and favicon.

## Testing
Run the default lint check:
```bash
npm run lint
```

## Builder.io handoff tips
- Sections are wrapped in semantic containers for easy conversion to Builder blocks.
- Design tokens are centralized in `app/globals.css` and align with Builder design tokens.
- API routes are decoupled from UI so visual edits in Builder do not break Supabase/Airtable/n8n traffic.
