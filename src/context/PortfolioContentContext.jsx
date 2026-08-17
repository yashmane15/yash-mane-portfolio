import { createContext, useContext, useEffect, useState } from 'react';
import { staticPortfolioContent } from '../data/portfolioContent.js';
import { normalizePortfolioContent } from '../data/normalizePortfolioContent.js';

const PortfolioContentContext = createContext({ content: staticPortfolioContent, source: 'STATIC_FALLBACK' });

export function PortfolioContentProvider({ children, initialContent = null, skipFetch = false }) {
  const [state, setState] = useState({ content: normalizePortfolioContent(initialContent) || staticPortfolioContent, source: initialContent ? 'DRAFT_PREVIEW' : 'STATIC_FALLBACK' });
  useEffect(() => {
    if (skipFetch || initialContent) return;
    let active = true;
    fetch('/api/portfolio-content').then(async (response) => {
      const type = response.headers.get('content-type') || '';
      if (!response.ok || !type.includes('application/json')) throw new Error('Published content unavailable');
      return response.json();
    }).then((data) => { if (active && data?.content) setState({ content: normalizePortfolioContent(data.content), source: data.source || 'DATABASE' }); }).catch(() => {});
    return () => { active = false; };
  }, [initialContent, skipFetch]);
  return <PortfolioContentContext.Provider value={state}>{children}</PortfolioContentContext.Provider>;
}

export const usePortfolioContent = () => useContext(PortfolioContentContext);
