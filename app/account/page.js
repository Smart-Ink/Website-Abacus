'use client';

import { useEffect, useState } from 'react';

async function updateProfile(payload) {
  const res = await fetch('/api/profile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Unable to update profile');
  return data;
}

async function submitTicket(payload) {
  const res = await fetch('/api/support', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Ticket failed');
  return data;
}

export default function AccountPage() {
  const [profile, setProfile] = useState({ email: '', fullName: '', company: '' });
  const [status, setStatus] = useState('');
  const [ticketStatus, setTicketStatus] = useState('');

  useEffect(() => {
    fetch('/api/profile')
      .then((res) => res.json())
      .then((data) => setProfile((p) => ({ ...p, ...data.profile })))
      .catch(() => {});
  }, []);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setStatus('');
    try {
      await updateProfile(profile);
      setStatus('Profile saved.');
    } catch (err) {
      setStatus(err.message);
    }
  };

  const handleTicket = async (e) => {
    e.preventDefault();
    setTicketStatus('');
    try {
      await submitTicket({ subject: 'Support request', email: profile.email, message: ticketStatus || 'Please reach out.' });
      setTicketStatus('Support ticket submitted to Airtable and n8n.');
    } catch (err) {
      setTicketStatus(err.message);
    }
  };

  return (
    <div className="grid" style={{ gap: 16 }}>
      <div className="card">
        <div className="section-title">
          <div>
            <p className="badge info">Account</p>
            <h2>Profile & Settings</h2>
          </div>
          <a className="button secondary" href="/dashboard">Return to dashboard</a>
        </div>
        <form onSubmit={handleProfileSave} className="grid" style={{ gap: 12 }}>
          <label>Full name<input value={profile.fullName} onChange={(e) => setProfile({ ...profile, fullName: e.target.value })} /></label>
          <label>Company<input value={profile.company} onChange={(e) => setProfile({ ...profile, company: e.target.value })} /></label>
          <label>Email<input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} /></label>
          <button className="button">Save settings</button>
        </form>
        {status && <div className="alert">{status}</div>}
      </div>

      <div className="card">
        <div className="section-title">
          <h3>Support ticket</h3>
          <p style={{ color: 'var(--muted)' }}>Creates a record in Airtable and pings n8n.</p>
        </div>
        <form onSubmit={handleTicket} className="grid" style={{ gap: 12 }}>
          <label>Message<textarea rows={3} value={ticketStatus} onChange={(e) => setTicketStatus(e.target.value)}></textarea></label>
          <button className="button secondary">Send</button>
        </form>
        {ticketStatus && <div className="alert">{ticketStatus}</div>}
      </div>
    </div>
  );
}
