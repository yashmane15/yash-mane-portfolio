import { sessionCookie } from '../_cms/session.js';
import { noStore, requireAdmin, requireMethod } from '../_cms/helpers.js';

export default function handler(request, response) {
  noStore(response);
  if (!requireMethod(request, response, ['POST'])) return;
  if (!requireAdmin(request, response)) return;
  response.setHeader('Set-Cookie', sessionCookie('', true));
  return response.status(200).json({ ok: true });
}
