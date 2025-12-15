'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Header({ session }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [showAuthBanner, setShowAuthBanner] = useState(false);

  useEffect(() => {
    setShowAuthBanner(searchParams.get('auth') === 'required');
  }, [searchParams]);

  const links = [
    { href: '/', label: 'Landing' },
    { href: '/dashboard', label: 'Dashboard', requiresAuth: true },
    { href: '/dashboard/purchase', label: 'Purchase', requiresAuth: true },
    { href: '/account', label: 'Account', requiresAuth: true },
  ];

  return (
    <header>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <img src="/logo.png" alt="Smart Ink" width={36} height={36} />
            <strong>Smart Ink</strong>
          </Link>
          <div className="builder-note" style={{ padding: '6px 10px' }}>
            Optimized for Builder.io blocks
          </div>
        </div>
        <nav>
          <ul>
            {links.map((link) => {
              if (link.requiresAuth && !session) return null;
              return (
                <li key={link.href}>
                  <Link className={pathname === link.href ? 'active' : ''} href={link.href}>
                    {link.label}
                  </Link>
                </li>
              );
            })}
            {!session && (
              <>
                <li><Link className={pathname?.startsWith('/auth/sign-in') ? 'active' : ''} href="/auth/sign-in">Sign in</Link></li>
                <li><Link className={pathname?.startsWith('/auth/sign-up') ? 'active' : ''} href="/auth/sign-up">Sign up</Link></li>
              </>
            )}
            {session && (
              <li>
                <Link href="/logout">Logout</Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
      {showAuthBanner && (
        <div className="container" style={{ paddingBottom: 12 }}>
          <div className="alert">Authentication required. Please sign in to continue.</div>
        </div>
      )}
    </header>
  );
}
