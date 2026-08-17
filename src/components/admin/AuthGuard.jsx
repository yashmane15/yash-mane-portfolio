import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { adminRequest } from './adminApi.js';
export default function AuthGuard({ children }) { const [state, setState] = useState('loading'); useEffect(() => { adminRequest('/api/admin/session').then(() => setState('ok')).catch(() => setState('denied')); }, []); if (state === 'loading') return <div className="min-h-screen bg-black text-red-500 font-mono grid place-items-center">VERIFYING_SESSION...</div>; if (state === 'denied') return <Navigate to="/admin/login" replace />; return children; }
