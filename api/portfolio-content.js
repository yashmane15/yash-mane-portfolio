import { prisma } from './_cms/prisma.js';
import { staticPortfolioContent } from '../src/data/portfolioContent.js';
import { validatePortfolioContent } from './_cms/validation.js';

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=300');
  if (request.method !== 'GET') return response.status(405).json({ error: 'Method not allowed.' });
  if (!process.env.DATABASE_URL) return response.status(200).json({ content: staticPortfolioContent, source: 'STATIC_FALLBACK' });
  try {
    const record = await prisma.portfolioContent.findUnique({ where: { id: 'portfolio-singleton' } });
    const parsed = validatePortfolioContent(record?.publishedContent);
    return response.status(200).json({ content: parsed.success ? parsed.data : staticPortfolioContent, source: parsed.success ? 'DATABASE' : 'STATIC_FALLBACK' });
  } catch (error) { console.error('Published content fallback:', error?.name); return response.status(200).json({ content: staticPortfolioContent, source: 'STATIC_FALLBACK' }); }
}
