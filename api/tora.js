import { generateToraReply, validateConversation } from './_tora-core.js';
import { prisma } from './_cms/prisma.js';

const windows = new Map();
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 12;

function clientAddress(request) {
  const forwarded = request.headers['x-forwarded-for'];
  return (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0])?.trim() || request.socket?.remoteAddress || 'unknown';
}

function isRateLimited(key) {
  const now = Date.now();
  const current = windows.get(key);
  if (!current || now - current.startedAt >= WINDOW_MS) {
    windows.set(key, { startedAt: now, count: 1 });
    return false;
  }
  current.count += 1;
  return current.count > MAX_REQUESTS_PER_WINDOW;
}

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Method not allowed.' });
  }

  if (isRateLimited(clientAddress(request))) {
    return response.status(429).json({ error: 'Too many requests. Please wait a moment and try again.' });
  }

  const validated = validateConversation(request.body);
  if (validated.error) return response.status(validated.status).json({ error: validated.error });

  try {
    let portfolioContext;
    try {
      const record = await prisma.portfolioContent.findUnique({ where: { id: 'portfolio-singleton' } });
      portfolioContext = record?.publishedContent || undefined;
    } catch {
      // TORA retains its verified static grounding if the CMS database is unavailable.
    }
    const reply = await generateToraReply({ ...validated, portfolioContext });
    return response.status(200).json({ reply });
  } catch (error) {
    console.error('TORA API request failed:', error?.code || error?.name || 'UnknownError');
    return response.status(503).json({ error: 'TORA is temporarily unavailable. Please try again.' });
  }
}
