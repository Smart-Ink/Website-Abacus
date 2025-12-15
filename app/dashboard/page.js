import Link from 'next/link';
import { cookies } from 'next/headers';
import { getSessionFromCookies } from '../../lib/session';

const apps = [
  { name: 'Contract Copilot', status: 'Active', color: 'success', usage: '12 seats' },
  { name: 'Spend Radar', status: 'Trial', color: 'warning', usage: '8 seats' },
  { name: 'Supplier Desk', status: 'Pending', color: 'info', usage: 'Requesting data' },
];

export default function DashboardPage() {
  const session = getSessionFromCookies(cookies()) || { user: {} };
  return (
    <div className="grid" style={{ gap: 18 }}>
      <div className="card">
        <div className="section-title">
          <div>
            <p className="badge info">Main Dashboard</p>
            <h2>Hello {session.user?.email || 'operator'}</h2>
            <p style={{ color: 'var(--muted)' }}>Track onboarding, purchases, and app selection from one secure hub.</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Link className="button" href="/dashboard/purchase">Purchase seats</Link>
            <Link className="button secondary" href="/account">Account</Link>
          </div>
        </div>
        <div className="builder-note">Every block is wrapped for Builder so you can convert this dashboard into editable sections.</div>
      </div>

      <div className="card">
        <div className="section-title">
          <h3>Apps</h3>
          <Link href="/purchase/success" className="button secondary">View success state</Link>
        </div>
        <div className="grid cols-3">
          {apps.map((app) => (
            <div key={app.name} className="card">
              <p className={`badge ${app.color}`}>{app.status}</p>
              <h4>{app.name}</h4>
              <p style={{ color: 'var(--muted)' }}>{app.usage}</p>
              <Link className="button secondary" href="/dashboard/purchase">Manage</Link>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="section-title">
          <h3>Automation feed</h3>
          <p style={{ color: 'var(--muted)' }}>n8n webhooks fire on purchases, app selections, and support tickets.</p>
        </div>
        <table className="table">
          <thead>
            <tr><th>Event</th><th>Status</th><th>Destination</th></tr>
          </thead>
          <tbody>
            <tr><td>Purchase created</td><td><span className="badge success">200 OK</span></td><td>n8n webhook</td></tr>
            <tr><td>Support ticket</td><td><span className="badge info">Queued</span></td><td>Airtable CRM</td></tr>
            <tr><td>SSO link</td><td><span className="badge warning">Awaiting</span></td><td>Supabase OAuth</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
