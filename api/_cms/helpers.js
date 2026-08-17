import { cookieValue, verifySession } from './session.js';

export function noStore(response) { response.setHeader('Cache-Control', 'no-store'); }
export function requireMethod(request, response, methods) { if (!methods.includes(request.method)) { response.setHeader('Allow', methods.join(', ')); response.status(405).json({ error: 'Method not allowed.' }); return false; } return true; }
export function requireAdmin(request, response) { const session = verifySession(cookieValue(request)); if (!session) { response.status(401).json({ error: 'Authentication required.' }); return null; } return session; }
export function safeError(response, status, message) { return response.status(status).json({ error: message }); }
