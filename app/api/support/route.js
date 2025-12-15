import { NextResponse } from 'next/server';
import { createSupportTicket } from '../../../lib/airtable';
import { triggerAutomation } from '../../../lib/n8n';

export async function POST(request) {
  const body = await request.json();
  if (!body.email || !body.message) return NextResponse.json({ error: 'Email and message required' }, { status: 400 });
  try {
    const results = {};
    try {
      results.airtable = await createSupportTicket(body);
    } catch (err) {
      results.airtableError = err.message;
    }

    try {
      results.automation = await triggerAutomation('support-ticket', body);
    } catch (err) {
      results.automationError = err.message;
    }

    return NextResponse.json({ ok: true, results });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
