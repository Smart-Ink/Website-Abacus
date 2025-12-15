'use client';

import { useEffect, useState } from 'react';

export default function LogoutPage() {
  const [message, setMessage] = useState('Signing you out…');

  useEffect(() => {
    fetch('/api/auth/sign-out', { method: 'POST' })
      .then(() => {
        setMessage('Signed out. Redirecting…');
        setTimeout(() => (window.location.href = '/'), 800);
      })
      .catch(() => setMessage('Could not sign out. Please clear cookies.'));
  }, []);

  return (
    <div className="auth-layout">
      <div className="card">
        <h2>Logout</h2>
        <p>{message}</p>
      </div>
    </div>
  );
}
