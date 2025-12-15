import { NextResponse } from 'next/server';
import { sendMagicLink } from '../../../../lib/supabase';

export async function POST(request) {
  const body = await request.json();
  if (!body.email) return NextResponse.json({ error: 'Email required' }, { status: 400 });
  try {
    await sendMagicLink({ email: body.email, redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || ''}/dashboard` });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
