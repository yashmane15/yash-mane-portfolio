import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminRequest } from './adminApi.js';
import AdminButton from './AdminButton.jsx';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [state, setState] = useState({ busy: false, error: '' });
  useEffect(() => { adminRequest('/api/admin/session').then(() => navigate('/admin', { replace: true })).catch(() => {}); }, [navigate]);
  const submit = async (event) => {
    event.preventDefault(); setState({ busy: true, error: '' });
    try { await adminRequest('/api/admin/login', { method: 'POST', body: JSON.stringify(form) }); navigate('/admin', { replace: true }); }
    catch (error) { setState({ busy: false, error: error.message === 'Invalid credentials' ? 'Invalid credentials' : 'Admin authentication is unavailable.' }); }
  };
  return <main className="min-h-[100dvh] bg-[#090909] text-white font-mono flex items-start sm:items-center justify-center overflow-y-auto p-5">
    <form onSubmit={submit} className="w-full max-w-md my-auto border-2 border-red bg-black p-7 shadow-[8px_8px_0_#ff3333]">
      <p className="text-red text-xs tracking-[0.3em] mb-3">// PRIVATE_ROUTE</p><h1 className="text-3xl font-black mb-2">ADMIN LOGIN</h1><p className="text-zinc-500 text-sm mb-8">Yash Mane Portfolio Control Center</p>
      <label htmlFor="admin-username" className="block text-xs text-zinc-400 mb-2">USERNAME</label><input id="admin-username" autoComplete="username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} className="w-full bg-zinc-950 border border-zinc-700 p-3 mb-5 focus:border-red outline-none" required />
      <label htmlFor="admin-password" className="block text-xs text-zinc-400 mb-2">PASSWORD</label><input id="admin-password" type="password" autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full bg-zinc-950 border border-zinc-700 p-3 mb-5 focus:border-red outline-none" required />
      {state.error && <p role="alert" className="text-red text-sm mb-4">{state.error}</p>}
      <AdminButton type="submit" variant="primary" disabled={state.busy} className="relative z-10 w-full shrink-0">{state.busy ? 'AUTHENTICATING...' : 'LOGIN'}</AdminButton>
    </form>
  </main>;
}
