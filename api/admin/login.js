import bcrypt from 'bcryptjs';
import { createSession, sessionCookie } from '../_cms/session.js';
import { noStore, requireMethod } from '../_cms/helpers.js';

const attempts = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 8;
function keyFor(request) { return String(request.headers['x-forwarded-for'] || request.socket?.remoteAddress || 'unknown').split(',')[0].trim(); }

export default async function handler(request, response) {
  noStore(response);
  if (!requireMethod(request, response, ['POST'])) return;
  const key = keyFor(request);
  const now = Date.now();
  let entry = attempts.get(key);
  if (!entry || now - entry.startedAt > WINDOW_MS) entry = { startedAt: now, failures: 0 };
  if (entry.failures >= MAX_FAILURES) return response.status(429).json({ error: 'Too many login attempts. Please try again later.' });

  const username = typeof request.body?.username === 'string' ? request.body.username.trim() : '';
  const password = typeof request.body?.password === 'string' ? request.body.password : '';
  let valid = false;
  try {
    const decoded = Buffer.from(process.env.ADMIN_PASSWORD_HASH_B64 || '', 'base64').toString('utf8');
    valid = username === process.env.ADMIN_USERNAME && /^\$2[aby]\$\d{2}\$/.test(decoded) && decoded.length === 60 && await bcrypt.compare(password, decoded);
  } catch { valid = false; }
  if (!valid) { entry.failures += 1; attempts.set(key, entry); return response.status(401).json({ error: 'Invalid credentials' }); }

  attempts.delete(key);
  try {
    response.setHeader('Set-Cookie', sessionCookie(createSession(username)));
    return response.status(200).json({ ok: true });
  } catch (error) {
    console.error('Admin session configuration error:', error?.message);
    return response.status(503).json({ error: 'Admin authentication is not configured.' });
  }
}
