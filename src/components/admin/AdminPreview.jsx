import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminRequest } from './adminApi.js';
import { PortfolioContentProvider } from '../../context/PortfolioContentContext.jsx';

export default function AdminPreview({ children }) {
  const [draft, setDraft] = useState(null); const [error, setError] = useState('');
  useEffect(() => { document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex,nofollow'); adminRequest('/api/admin/content').then((data) => setDraft(data.draftContent)).catch(() => setError('Draft preview is unavailable.')); }, []);
  if (error) return <div className="min-h-screen bg-black text-red-400 font-mono grid place-items-center">{error}</div>;
  if (!draft) return <div className="min-h-screen bg-black text-red-400 font-mono grid place-items-center">LOADING_DRAFT_PREVIEW...</div>;
  return <PortfolioContentProvider initialContent={draft} skipFetch><div className="fixed top-0 inset-x-0 z-[10000] bg-amber-400 text-black font-mono text-xs font-bold px-4 py-2 flex justify-between"><span>DRAFT PREVIEW · NOT PUBLISHED · NOINDEX</span><Link to="/admin">RETURN TO ADMIN</Link></div><div className="pt-8">{children}</div></PortfolioContentProvider>;
}
