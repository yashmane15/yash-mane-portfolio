import { noStore, requireAdmin, requireMethod } from '../_cms/helpers.js';
export default function handler(request, response) { noStore(response); if (!requireMethod(request, response, ['GET'])) return; const session = requireAdmin(request, response); if (!session) return; return response.status(200).json({ authenticated: true, username: session.username }); }
