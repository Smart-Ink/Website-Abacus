import { NextResponse } from 'next/server';
import { triggerAutomation } from '../../../lib/n8n';
import { createSupportTicket } from '../../../lib/airtable';

export async function POST(request) {
  const body = await request.json();
  if (!body.app || !body.seats) return NextResponse.json({ error: 'App and seats are required' }, { status: 400 });

  try {
    const results = {};
    try {
      results.automation = await triggerAutomation('purchase', body);
    } catch (err) {
      results.automationError = err.message;
    }

    try {
      results.airtable = await createSupportTicket({
        subject: `Purchase: ${body.app}`,
        email: body.email || 'unknown@smartink',
        message: `Seats: ${body.seats}. Notes: ${body.notes || 'n/a'}`,
      });
    } catch (err) {
      results.airtableError = err.message;
    }

    return NextResponse.json({ ok: true, results });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
