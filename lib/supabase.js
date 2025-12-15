const baseUrl = process.env.SUPABASE_URL;
const anonKey = process.env.SUPABASE_ANON_KEY;

function assertConfig() {
  if (!baseUrl || !anonKey) {
    throw new Error('SUPABASE_URL and SUPABASE_ANON_KEY are required to talk to Supabase.');
  }
}

async function supabaseAuth(path, body, method = 'POST') {
  assertConfig();
  const response = await fetch(`${baseUrl}/auth/v1/${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
    },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error_description || data.message || 'Supabase auth error');
  }
  return data;
}

export async function signUpWithEmail({ email, password, data }) {
  return supabaseAuth('signup', { email, password, data });
}

export async function signInWithPassword({ email, password }) {
  return supabaseAuth('token?grant_type=password', { email, password });
}

export async function sendMagicLink({ email, redirectTo }) {
  return supabaseAuth('magiclink', { email, redirect_to: redirectTo });
}

export async function oauthAuthorizeUrl(provider, redirectTo) {
  assertConfig();
  const url = new URL(`${baseUrl}/auth/v1/authorize`);
  url.searchParams.set('provider', provider);
  if (redirectTo) url.searchParams.set('redirect_to', redirectTo);
  return url.toString();
}

export async function getProfile(accessToken) {
  assertConfig();
  const res = await fetch(`${baseUrl}/auth/v1/user`, {
    headers: {
      apikey: anonKey,
      Authorization: `Bearer ${accessToken}`,
    },
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error_description || data.message || 'Unable to fetch user');
  }
  return data;
}
