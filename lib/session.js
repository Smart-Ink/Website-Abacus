const COOKIE_NAME = 'smartink_session';

function parseCookieValue(raw) {
  if (!raw) return null;
  try {
    const decoded = Buffer.from(raw, 'base64').toString('utf-8');
    return JSON.parse(decoded);
  } catch (err) {
    console.error('Failed to parse session cookie', err);
    return null;
  }
}

export function getSessionFromCookies(cookies) {
  const value = cookies.get?.(COOKIE_NAME)?.value || cookies[COOKIE_NAME];
  return parseCookieValue(value);
}

export function serializeSession(session) {
  const payload = Buffer.from(JSON.stringify(session)).toString('base64');
  return `${COOKIE_NAME}=${payload}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 7};`;
}

export function clearSessionCookie() {
  return `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax;`;
}

export const sessionCookieName = COOKIE_NAME;
