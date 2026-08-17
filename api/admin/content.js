import { prisma } from '../_cms/prisma.js';
import { noStore, requireAdmin, requireMethod } from '../_cms/helpers.js';
import { validatePortfolioContent } from '../_cms/validation.js';

export default async function handler(request, response) {
  noStore(response);
  if (!requireMethod(request, response, ['GET', 'PUT'])) return;
  if (!requireAdmin(request, response)) return;
  if (!process.env.DATABASE_URL) return response.status(503).json({ error: 'Database unavailable.', database: 'FALLBACK' });
  try {
    if (request.method === 'GET') {
      const record = await prisma.portfolioContent.findUnique({ where: { id: 'portfolio-singleton' } });
      if (!record) return response.status(404).json({ error: 'CMS has not been initialized.', database: 'ONLINE' });
      return response.status(200).json({ database: 'ONLINE', draftContent: record.draftContent, publishedContent: record.publishedContent, updatedAt: record.updatedAt, publishedAt: record.publishedAt });
    }
    const parsed = validatePortfolioContent(request.body?.content);
    if (!parsed.success) return response.status(400).json({ error: 'Content validation failed.', issues: parsed.error.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })) });
    const record = await prisma.portfolioContent.update({ where: { id: 'portfolio-singleton' }, data: { draftContent: parsed.data } });
    return response.status(200).json({ ok: true, updatedAt: record.updatedAt });
  } catch (error) { console.error('Admin content request failed:', error?.name); return response.status(503).json({ error: 'Database unavailable.', database: 'FALLBACK' }); }
}
