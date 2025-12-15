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

export default function SignUpPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await submit('/api/auth/sign-up', form);
      setMessage('Check your email for confirmation. You are signed in if automatic sessions are enabled.');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="card">
        <h2>Create your Smart Ink account</h2>
        <p style={{ color: 'var(--muted)' }}>Supabase email sign-up with optional SSO handoff.</p>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
          <label>Email<input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label>Password<input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
          <button className="button" disabled={loading}>{loading ? 'Working…' : 'Sign up'}</button>
        </form>
        <div className="builder-note">Use a Supabase provider button in Builder by wiring the <code>/api/auth/sign-up</code> endpoint to your custom block.</div>
        {message && <div className="alert">{message}</div>}
        <p style={{ marginTop: 12 }}>Already have an account? <a href="/auth/sign-in">Sign in</a></p>
      </div>
    </div>
  );
}
