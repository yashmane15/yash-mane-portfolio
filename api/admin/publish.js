import { prisma } from '../_cms/prisma.js';
import { noStore, requireAdmin, requireMethod } from '../_cms/helpers.js';
import { validatePortfolioContent } from '../_cms/validation.js';

export default async function handler(request, response) {
  noStore(response); if (!requireMethod(request, response, ['POST'])) return; if (!requireAdmin(request, response)) return;
  if (!process.env.DATABASE_URL) return response.status(503).json({ error: 'Database unavailable.', database: 'FALLBACK' });
  try {
    const existing = await prisma.portfolioContent.findUnique({ where: { id: 'portfolio-singleton' } });
    if (!existing) return response.status(404).json({ error: 'CMS has not been initialized.' });
    const parsed = validatePortfolioContent(existing.draftContent);
    if (!parsed.success) return response.status(400).json({ error: 'Saved draft is invalid.' });
    const now = new Date();
    const record = await prisma.portfolioContent.update({ where: { id: existing.id }, data: { publishedContent: parsed.data, publishedAt: now } });
    return response.status(200).json({ ok: true, publishedAt: record.publishedAt });
  } catch (error) { console.error('Publish request failed:', error?.name); return response.status(503).json({ error: 'Database unavailable.', database: 'FALLBACK' }); }
}
