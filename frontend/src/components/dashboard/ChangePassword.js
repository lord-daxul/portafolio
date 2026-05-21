import React, { useState } from 'react';
import { Lock, Loader2, CheckCircle } from 'lucide-react';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export default function ChangePassword({ token }) {
  const [form, setForm] = useState({ current_password: '', new_password: '', confirm: '' });
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.new_password !== form.confirm) { setError('Las contraseñas nuevas no coinciden'); return; }
    if (form.new_password.length < 6) { setError('La contraseña debe tener al menos 6 caracteres'); return; }
    setStatus('loading');
    try {
      const res = await fetch(`${API}/me/password`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ current_password: form.current_password, new_password: form.new_password }),
      });
      const data = await res.json();
      if (res.ok) { setStatus('success'); setForm({ current_password: '', new_password: '', confirm: '' }); }
      else { setError(data.detail || 'Error al cambiar contraseña'); setStatus('idle'); }
    } catch { setError('Error de conexión'); setStatus('idle'); }
  };

  return (
    <div className="max-w-md">
      <div className="card-dark p-6">
        <h2 className="font-display font-semibold text-white mb-1">Cambiar contraseña</h2>
        <p className="text-sm text-white/40 mb-6">Actualiza tu contraseña de acceso al panel.</p>

        {status === 'success' ? (
          <div className="text-center space-y-3 py-4">
            <CheckCircle size={40} className="text-cyan-400 mx-auto" />
            <p className="text-white font-medium">¡Contraseña actualizada!</p>
            <button onClick={() => setStatus('idle')} className="btn-outline mx-auto">Cambiar de nuevo</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>
            )}
            {[
              { key: 'current_password', label: 'Contraseña actual' },
              { key: 'new_password', label: 'Nueva contraseña' },
              { key: 'confirm', label: 'Confirmar nueva contraseña' },
            ].map(({ key, label }) => (
              <div key={key} className="space-y-1.5">
                <label className="text-xs font-medium text-white/50 uppercase tracking-wider">{label}</label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    type="password" required value={form[key]} onChange={(e) => set(key, e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-cyan-400/60 transition-all"
                  />
                </div>
              </div>
            ))}
            <button type="submit" disabled={status === 'loading'} className="btn-primary w-full justify-center mt-2">
              {status === 'loading' ? <><Loader2 size={14} className="animate-spin" /> Guardando...</> : 'Actualizar contraseña'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
