import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getProfile } from '../../../lib/supabase';
import { getSessionFromCookies, serializeSession } from '../../../lib/session';

export async function GET() {
  const session = getSessionFromCookies(cookies());
  if (!session?.access_token) {
    return NextResponse.json({ profile: {} }, { status: 200 });
  }
  try {
    const profile = await getProfile(session.access_token);
    return NextResponse.json({ profile });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}

export async function POST(request) {
  const body = await request.json();
  const session = getSessionFromCookies(cookies());
  if (!session) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });

  // In a real build you would persist profile data in Supabase or Airtable. Here we update the cookie for demo purposes.
  const headers = new Headers();
  headers.append('Set-Cookie', serializeSession({ ...session, user: { ...session.user, ...body } }));
  return new NextResponse(JSON.stringify({ ok: true, profile: body }), { status: 200, headers });
}
