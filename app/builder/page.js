async function fetchBuilderContent() {
  const apiKey = process.env.BUILDER_PUBLIC_KEY;
  if (!apiKey) return null;
  const res = await fetch(`https://cdn.builder.io/api/v3/content/page?apiKey=${apiKey}&url=/builder-demo`);
  if (!res.ok) return null;
  const data = await res.json();
  return data?.results?.[0] || null;
}

export default async function BuilderPreviewPage() {
  const content = await fetchBuilderContent();
  return (
    <div className="card">
      <p className="badge info">Builder preview</p>
      <h2>CMS-ready slot</h2>
      <p style={{ color: 'var(--muted)' }}>Use this route to stitch Builder-rendered content into the authenticated shell.</p>
      {content ? (
        <pre style={{ background: 'rgba(255,255,255,0.03)', padding: 12, borderRadius: 12 }}>
          {JSON.stringify(content.data, null, 2)}
        </pre>
      ) : (
        <div className="alert">Set <code>BUILDER_PUBLIC_KEY</code> to preview Builder content via REST.</div>
      )}
    </div>
  );
}
