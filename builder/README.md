# Builder.io handoff

This project is structured so you can import it directly into Builder.io:

1. Connect your Builder.io space to this GitHub repository.
2. Use the `app` directory as your page map. Each section is wrapped in lightweight HTML so it is safe to convert into Builder blocks.
3. The global tokens live in `app/globals.css`. Update them from Builder design tokens for instant theming.
4. API routes are colocated in `app/api/*` and do not rely on Builder; they will keep working after visual edits.
5. If you want to render Builder content inside the Next.js runtime, hit the `/builder` route. It fetches Builder content via REST (no SDK required in this environment) using `BUILDER_PUBLIC_KEY`.

## Environment variables
- `BUILDER_PUBLIC_KEY` — Builder public API key for preview/published content.
- `SUPABASE_URL`, `SUPABASE_ANON_KEY` — Auth flows and profile fetch.
- `AIRTABLE_API_KEY`, `AIRTABLE_BASE_ID` — Support ticket logging.
- `N8N_WEBHOOK_URL` — Receives automation events.
