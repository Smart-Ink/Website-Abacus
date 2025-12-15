import { NextResponse } from 'next/server';
import { oauthAuthorizeUrl } from '../../../../lib/supabase';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const provider = searchParams.get('provider') || 'google';
  try {
    const url = await oauthAuthorizeUrl(provider, `${process.env.NEXT_PUBLIC_SITE_URL || ''}/dashboard`);
    return NextResponse.redirect(url);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
