import crypto from 'node:crypto';

export const COOKIE_NAME = 'yash_admin_session';
const MAX_AGE_SECONDS = 60 * 60 * 8;

function secret() {
  const value = process.env.SESSION_SECRET || '';
  if (value.length < 64) throw new Error('SESSION_SECRET must contain at least 64 characters (32 random bytes in hex).');
  return value;
}

function encode(value) { return Buffer.from(JSON.stringify(value)).toString('base64url'); }
function sign(value) { return crypto.createHmac('sha256', secret()).update(value).digest('base64url'); }
function safeEqual(a, b) { const left = Buffer.from(a); const right = Buffer.from(b); return left.length === right.length && crypto.timingSafeEqual(left, right); }

export function createSession(username) {
  const payload = encode({ username, expiresAt: Date.now() + MAX_AGE_SECONDS * 1000 });
  return `${payload}.${sign(payload)}`;
}

export function verifySession(token) {
  try {
    const [payload, signature] = String(token || '').split('.');
    if (!payload || !signature || !safeEqual(sign(payload), signature)) return null;
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data.expiresAt > Date.now() && data.username === process.env.ADMIN_USERNAME ? data : null;
  } catch { return null; }
}

export function cookieValue(request) {
  const cookie = request.headers?.cookie || '';
  const pair = cookie.split(';').map((item) => item.trim()).find((item) => item.startsWith(`${COOKIE_NAME}=`));
  return pair ? decodeURIComponent(pair.slice(COOKIE_NAME.length + 1)) : '';
}

export function sessionCookie(value, clear = false) {
  const parts = [`${COOKIE_NAME}=${clear ? '' : encodeURIComponent(value)}`, 'Path=/', 'HttpOnly', 'SameSite=Lax', clear ? 'Max-Age=0' : `Max-Age=${MAX_AGE_SECONDS}`];
  if (process.env.NODE_ENV === 'production') parts.push('Secure');
  return parts.join('; ');
}
