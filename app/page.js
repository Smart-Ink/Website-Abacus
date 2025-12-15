import Link from 'next/link';

const journey = [
  'Sign up / SSO',
  'Sign in / Magic Link',
  'Access Main Dashboard',
  'Purchase',
  'Select App',
  'Use App & Settings',
  'Account dashboard',
  'Account Settings',
  'Support Ticket',
];

export default function HomePage() {
  return (
    <div>
      <section className="hero">
        <p className="badge info">Smart Ink</p>
        <h1>Composable automation hub for modern procurement.</h1>
        <p>Launch the Smart Ink journey end-to-end: guided onboarding, auth-protected dashboards, purchasing flows, and Builder.io-ready blocks.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24 }}>
          <Link className="button" href="/auth/sign-up">Start with Smart Ink</Link>
          <Link className="button secondary" href="#journey">View customer journey</Link>
        </div>
        <div className="builder-note" style={{ maxWidth: 640, margin: '18px auto 0' }}>
          Built with Builder.io compatibility in mind — clean layer separation, section wrappers, and data attributes ready for drag-and-drop editing.
        </div>
      </section>

      <section className="card" id="journey">
        <div className="section-title">
          <h3>Customer journey</h3>
          <p style={{ color: 'var(--muted)' }}>Each milestone maps to a protected page.</p>
        </div>
        <div className="grid cols-3">
          {journey.map((step, index) => (
            <div key={step} className="card" style={{ borderStyle: 'dashed' }}>
              <p className="badge info">Step {index + 1}</p>
              <h4>{step}</h4>
              <p style={{ color: 'var(--muted)' }}>Connect to your stack with Supabase auth, Airtable CRM handoff, and n8n automations.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="section-title">
          <h3>Builder.io handoff</h3>
          <Link href="/builder" className="button secondary">CMS preview</Link>
        </div>
        <p style={{ color: 'var(--muted)' }}>
          All sections expose semantic wrappers, minimal global CSS, and API-driven content. Import this Next.js repo into Builder.io using the provided
          <code>builder/README.md</code> and swap sections with visual blocks without losing Supabase, Airtable, or n8n connectivity.
        </p>
        <div className="grid cols-3" style={{ marginTop: 16 }}>
          <div className="card"><h4>Authentication</h4><p style={{ color: 'var(--muted)' }}>Server-aware cookie middleware keeps private pages secure; Builder edits stay stateless.</p></div>
          <div className="card"><h4>Data bridges</h4><p style={{ color: 'var(--muted)' }}>API routes proxy to Supabase auth, Airtable ticketing, and n8n automations.</p></div>
          <div className="card"><h4>Design tokens</h4><p style={{ color: 'var(--muted)' }}>Palette stored in <code>globals.css</code> for seamless theming inside Builder.</p></div>
        </div>
      </section>
    </div>
  );
}
