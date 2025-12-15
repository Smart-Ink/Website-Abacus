const { N8N_WEBHOOK_URL } = process.env;

export async function triggerAutomation(event, payload) {
  if (!N8N_WEBHOOK_URL) {
    throw new Error('N8N_WEBHOOK_URL missing');
  }
  const res = await fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, payload, source: 'smart-ink' }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`n8n webhook failed: ${text}`);
  }
  return res.json().catch(() => ({}));
}
