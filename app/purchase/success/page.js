import Link from 'next/link';

export default function PurchaseSuccessPage() {
  return (
    <div className="card">
      <p className="badge success">Payment processed</p>
      <h2>Purchase complete</h2>
      <p style={{ color: 'var(--muted)' }}>Seats provisioned, n8n webhook fired, and Airtable ticket created for success tracking.</p>
      <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
        <Link className="button" href="/dashboard">Back to dashboard</Link>
        <Link className="button secondary" href="/account">Account settings</Link>
      </div>
      <div className="builder-note">Swap this success state with a Builder.io section to personalize your receipt page.</div>
    </div>
  );
}
