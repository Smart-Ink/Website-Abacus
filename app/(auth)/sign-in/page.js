'use client';

import { useState } from 'react';

async function submit(path, payload) {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export default function SignInPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [magicEmail, setMagicEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await submit('/api/auth/sign-in', form);
      setMessage('Signed in! You will be redirected to the dashboard.');
      window.location.href = '/dashboard';
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMagicLink = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await submit('/api/auth/magic-link', { email: magicEmail });
      setMessage('Magic link sent! Check your inbox.');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSSO = () => {
    window.location.href = `/api/auth/oauth?provider=google`;
  };

  return (
    <div className="auth-layout">
      <div className="card">
        <h2>Welcome back</h2>
        <p style={{ color: 'var(--muted)' }}>Password, magic link, or Google SSO via Supabase.</p>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
          <label>Email<input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>Password<input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
          <button className="button" disabled={loading}>{loading ? 'Working…' : 'Sign in'}</button>
        </form>
        <button className="button secondary" style={{ marginTop: 12 }} onClick={handleSSO}>Continue with Google</button>

        <hr style={{ borderColor: 'var(--border)', margin: '18px 0' }} />
        <form onSubmit={handleMagicLink} style={{ display: 'grid', gap: 12 }}>
          <label>Magic link email<input type="email" value={magicEmail} onChange={(e) => setMagicEmail(e.target.value)} /></label>
          <button className="button secondary" disabled={loading}>Send magic link</button>
        </form>

        {message && <div className="alert">{message}</div>}
        <p style={{ marginTop: 12 }}>New? <a href="/auth/sign-up">Create an account</a></p>
      </div>
    </div>
  );
}
