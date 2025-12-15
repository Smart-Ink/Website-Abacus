import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { cookies } from 'next/headers';
import { getSessionFromCookies } from '../lib/session';

export const metadata = {
  title: 'Smart Ink — Builder-ready automation hub',
  description: 'Smart Ink customer journey with Supabase auth, Airtable support, and n8n automations.',
};

export default function RootLayout({ children }) {
  const session = getSessionFromCookies(cookies());

  return (
    <html lang="en">
      <body>
        <Header session={session} />
        <main className="container">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
