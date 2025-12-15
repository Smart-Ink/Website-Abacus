import { NextResponse } from 'next/server';
import { clearSessionCookie } from '../../../../lib/session';

export async function POST() {
  const headers = new Headers();
  headers.append('Set-Cookie', clearSessionCookie());
  return new NextResponse(JSON.stringify({ ok: true }), { status: 200, headers });
}
