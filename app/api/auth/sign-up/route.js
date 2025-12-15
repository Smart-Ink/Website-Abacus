import { NextResponse } from 'next/server';
import { signUpWithEmail } from '../../../../lib/supabase';
import { serializeSession } from '../../../../lib/session';

export async function POST(request) {
  const body = await request.json();
  if (!body.email || !body.password) {
    return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
  }

  try {
    const data = await signUpWithEmail({ email: body.email, password: body.password });
    const headers = new Headers();
    if (data?.access_token) {
      headers.append('Set-Cookie', serializeSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        user: data.user,
      }));
    }
    return new NextResponse(JSON.stringify({ ok: true, user: data.user }), { status: 200, headers });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
