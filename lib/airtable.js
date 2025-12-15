import Airtable from 'airtable';

const { AIRTABLE_API_KEY, AIRTABLE_BASE_ID } = process.env;

let base;
if (AIRTABLE_API_KEY && AIRTABLE_BASE_ID) {
  base = new Airtable({ apiKey: AIRTABLE_API_KEY }).base(AIRTABLE_BASE_ID);
}

export async function createSupportTicket(payload) {
  if (!base) {
    throw new Error('Airtable credentials missing');
  }
  return base('SupportTickets').create({
    Title: payload.subject,
    Email: payload.email,
    Message: payload.message,
    Status: 'New',
    Source: 'Smart Ink web',
  });
}
