'use client';

import { useState } from 'react';

async function submitPurchase(payload) {
  const res = await fetch('/api/purchase', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Purchase failed');
  return data;
}

export default function PurchasePage() {
  const [form, setForm] = useState({ seats: 10, app: 'Contract Copilot', notes: '' });
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await submitPurchase(form);
      window.location.href = '/purchase/success';
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="card">
      <div className="section-title">
        <h2>Purchase seats</h2>
        <p style={{ color: 'var(--muted)' }}>Triggers n8n workflow and logs to Airtable.</p>
      </div>
      <form onSubmit={handleSubmit} className="grid" style={{ gap: 12 }}>
        <label>Seats<select value={form.seats} onChange={(e) => setForm({ ...form, seats: Number(e.target.value) })}>
          {[5, 10, 25, 50].map((num) => <option key={num} value={num}>{num}</option>)}
        </select></label>
        <label>App<select value={form.app} onChange={(e) => setForm({ ...form, app: e.target.value })}>
          <option>Contract Copilot</option>
          <option>Spend Radar</option>
          <option>Supplier Desk</option>
        </select></label>
        <label>Notes<textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}></textarea></label>
        <button className="button">Submit purchase</button>
      </form>
      {message && <div className="alert">{message}</div>}
    </div>
  );
}
