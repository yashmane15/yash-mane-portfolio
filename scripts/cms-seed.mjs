import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { staticPortfolioContent } from '../src/data/portfolioContent.js';
const prisma = new PrismaClient();
try {
  const existing = await prisma.portfolioContent.findUnique({ where: { id: 'portfolio-singleton' } });
  if (existing) { console.log('CMS already initialized. Existing content was preserved.'); process.exitCode = 0; }
  else { await prisma.portfolioContent.create({ data: { id: 'portfolio-singleton', draftContent: staticPortfolioContent, publishedContent: staticPortfolioContent } }); console.log('CMS initialized from the verified static portfolio content.'); }
} finally { await prisma.$disconnect(); }
